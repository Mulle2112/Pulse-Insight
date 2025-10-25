import express from "express";
import cors from "cors";
import fs from "fs/promises";
import path from "path";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const SCALEWAY_API_KEY = process.env.SCALEWAY_API_KEY;
const SCALEWAY_PROJECT_URL = process.env.SCALEWAY_PROJECT_URL;


let client;
if (USE_AI) {
  client = new OpenAI({
    baseURL: SCALEWAY_PROJECT_URL,
    apiKey: SCALEWAY_API_KEY,
  });
}

const dataFolder = path.join(process.cwd(), "data");

function sanitizeCategory(category) {
  return category.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
}

const systemPrompt = `
You are a helpful assistant whose task is to:
1. Summarize and prioritize news about Poland and Europe, focusing on telecommunications, AI regulation, digital infrastructure, and market developments.
2. Analyze each article and assign relevant tags (e.g., "5G", "Privacy", "Regulation", "Infrastructure", "Market").
3. Return clean, valid JSON in this exact format:

{
  "summary": "<overall summary of all articles in 100-150 words>",
  "news": [
    {
      "id": <integer>,
      "category": "<category>",
      "title": "<article title>",
      "tags": ["<tag1>", "<tag2>", "<tag3>"],
      "priority": "<low|medium|high>",
      "summary": "<concise 2-3 sentence summary>",
      "sourceUrl": "<article url>",
      "sourceName": "<source name>",
      "publish_date": "<YYYY-MM-DD>"
    }
  ]
}

Priority guidelines:
- high: Breaking news, major regulations, critical infrastructure changes, market-moving events
- medium: Industry updates, policy discussions, moderate developments
- low: Opinion pieces, minor updates, speculative content
`;

function determinePriority(title, description) {
  const text = `${title} ${description}`.toLowerCase();
  const highPriorityKeywords = ['breakthrough', 'critical', 'major', 'urgent', 'crisis', 'ban', 'regulation'];
  const lowPriorityKeywords = ['may', 'could', 'might', 'considers', 'plans'];
  
  if (highPriorityKeywords.some(kw => text.includes(kw))) return 'high';
  if (lowPriorityKeywords.some(kw => text.includes(kw))) return 'low';
  return 'medium';
}

function createFallbackResponse(articles) {
  const news = articles.map((a, i) => {
    const priority = determinePriority(a.title || '', a.description || '');
    
    return {
      id: i + 1,
      title: a.title || "Untitled",
      priority,
      summary: a.description || a.content || "No summary available.",
      source: [{ name: a.source?.name || "Unknown", link: a.url || "" }],
      publish_date: a.publishedAt?.split("T")[0] || new Date().toISOString().split("T")[0]
    };
  });

  const highPriorityCount = news.filter(n => n.priority === 'high').length;
  const summary = `Found ${news.length} article${news.length > 1 ? 's' : ''}${
    highPriorityCount > 0 ? ` including ${highPriorityCount} high-priority item${highPriorityCount > 1 ? 's' : ''}` : ''
  }. Topics include ${news.slice(0, 3).map(n => n.title.split(' ').slice(0, 5).join(' ')).join(', ')}.`;

  return { summary, news };
}

app.post("/score-news", async (req, res) => {
  try {
    const { category } = req.body || {};

    if (!category) {
      return res.status(400).json({ error: "Category is required" });
    }

    const sanitized = sanitizeCategory(category);
    const processedFileName = `news_processed_${sanitized}.json`;
    const processedFilePath = path.join(dataFolder, processedFileName);

    // Try to load cached processed results first
    try {
      const cachedContent = await fs.readFile(processedFilePath, "utf8");
      const cachedData = JSON.parse(cachedContent);
      return res.json(cachedData);
    } catch (err) {
      // next step use newapi data stored in json file as an input with a prompt to genearte ia elements
    }

    // Load raw data
    const rawFileName = `news_raw_${sanitized}.json`;
    const rawFilePath = path.join(dataFolder, rawFileName);

    let rawData;
    try {
      const content = await fs.readFile(rawFilePath, "utf8");
      rawData = JSON.parse(content);
    } catch (err) {
      return res.status(404).json({ 
        error: `No raw news found for category: ${category}`
      });
    }

    const articles = rawData.articles || [];
    if (!articles.length) {
      const emptyResult = { summary: "No articles found for this category.", news: [] };
      await fs.writeFile(processedFilePath, JSON.stringify(emptyResult, null, 2), "utf8");
      return res.json(emptyResult);
    }

    // Prepare simplified article list
    const simplified = articles.map((a, i) => ({
      id: i + 1,
      title: a.title || "Untitled",
      source: [{ name: a.source?.name || "Unknown", link: a.url || "" }],
      publish_date: a.publishedAt?.split("T")[0] || "",
      description: a.description || a.content || "",
    }));

    let aiResult;
    
    if (USE_AI) {
      try {
        const completion = await client.chat.completions.create({
          model: "gpt-oss-120b",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: `Here are the articles:\n${JSON.stringify(simplified, null, 2)}` },
          ],
          temperature: 0.4,
        });

        const text = completion.choices?.[0]?.message?.content?.trim();
        const cleanText = text?.replace(/```json|```/g, "").trim();
        aiResult = JSON.parse(cleanText);
      } catch (err) {
        aiResult = createFallbackResponse(articles);
      }
    } else {
      aiResult = createFallbackResponse(articles);
    }

    //  Save processed results to cache
    await fs.writeFile(processedFilePath, JSON.stringify(aiResult, null, 2), "utf8");

    res.json(aiResult);
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
});

app.get("/", (req, res) => res.send("News scoring backend running"));

// Clear cache for a specific category
app.delete("/cache/:category", async (req, res) => {
  try {
    const { category } = req.params;
    const sanitized = sanitizeCategory(category);
    const processedFileName = `news_processed_${sanitized}.json`;
    const processedFilePath = path.join(dataFolder, processedFileName);
    
    await fs.unlink(processedFilePath);
    res.json({ message: `Cache cleared for category: ${category}` });
  } catch (err) {
    res.status(404).json({ error: "Cache not found" });
  }
});

// Clear all cache  delete method
app.delete("/cache", async (req, res) => {
  try {
    const files = await fs.readdir(dataFolder);
    const processedFiles = files.filter(f => f.startsWith('news_processed_'));
    
    await Promise.all(
      processedFiles.map(f => fs.unlink(path.join(dataFolder, f)))
    );
    
    res.json({ message: `Cleared ${processedFiles.length} cached files` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));