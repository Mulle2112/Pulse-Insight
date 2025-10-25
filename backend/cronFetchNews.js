import fs from "fs/promises";
import path from "path";
import axios from "axios";
import dotenv from "dotenv";
import cron from "node-cron";

dotenv.config();

const NEWS_API_URL = process.env.NEWS_API_URL;
const NEWS_API_KEY = process.env.NEWS_API_KEY;

// (match frontend exactly)
const categories = [
  "5g network fiber broadband poland",
  "ai regulation data privacy poland eu",
  "digital infrastructure 5g trends",
  "play allegro scaleway or p4 poland"
];

// helper
function sanitizeCategory(category) {
  return category.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
}

// Function to fetch and save news for a category
async function fetchAndSaveNews(category) {
  try {
    const response = await axios.get(NEWS_API_URL, {
      params: {
        q: category,
        language: "en",
        sortBy: "publishedAt",
        pageSize: 10,
        apiKey: NEWS_API_KEY,
      },
    });

    const articles = response.data.articles || [];

    const folderPath = path.join(process.cwd(), "data");
    await fs.mkdir(folderPath, { recursive: true });

    // remove date from filename for easier access 
    const sanitized = sanitizeCategory(category);
    const fileName = `news_raw_${sanitized}.json`;  // how it's stored in json format
    const filePath = path.join(folderPath, fileName);

    const dataToSave = {
      category,
      fetched_at: new Date().toISOString(),
      total_results: articles.length,
      articles,
    };

    await fs.writeFile(filePath, JSON.stringify(dataToSave, null, 2), "utf8");
    console.log(`alters saved: ${fileName} (${articles.length} articles)`);
  } catch (err) {
    console.error(`Ouups ! Failed to fetch/save news for category "${category}":`, err.message);
  }
}

// Schedule  run every hour //////////////////////
cron.schedule("0 * * * *", async () => {
  console.log("🕒 Cron job started: fetching news...");
  for (const category of categories) {
    await fetchAndSaveNews(category);
  }
});

// Run immediately on script start
(async () => {
  for (const category of categories) {
    await fetchAndSaveNews(category);
  }
  console.log("Initial fetch complete. Cron job scheduled.");
})();