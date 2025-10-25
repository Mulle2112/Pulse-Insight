# ⚡️ AI-Powered News Intelligence Platform

> **Turning raw news into actionable intelligence.**  
> An AI-driven MVP that tracks, summarizes, and scores news about telecom, 5G, and digital infrastructure — giving businesses real-time insights and alerts.

---

## 🌍 Overview

The **AI-Powered News Intelligence Platform** is an end-to-end MVP that automatically:
- Fetches the latest news from trusted global sources,
- Analyzes and summarizes them using **Scaleway’s GPT-OSS-120B** model,
- Ranks stories by urgency or business impact,
- And delivers structured intelligence ready for dashboards, alerts, or CRM integrations.

This solution helps **telecom operators, investors, analysts, and digital infrastructure providers** stay ahead of market signals — without drowning in information.

---

## 🚀 MVP Vision

This project is the **foundation for a commercial SaaS platform** that delivers **real-time market intelligence** for European telecom and technology sectors.  
The current version demonstrates:
- Automated AI content summarization,
- Scoring logic for prioritization,
- JSON-based backend suitable for integration into enterprise systems.

Future versions will add:
- ✉️ **Email & Slack notifications** for urgent alerts  
- 💼 **Salesforce & HubSpot integration** for automatic lead enrichment  
- 📊 **Interactive dashboards** (React + Recharts)  
- 🧠 **Custom fine-tuned LLMs** for domain-specific insights  
- 🕵️ **Entity extraction** (companies, regions, policy names) for deeper trend tracking  

---

## 💡 Core Features

| Feature | Description |
|----------|-------------|
| 📰 **Automated News Fetching** | Fetches news hourly from [NewsAPI.org](https://newsapi.org) for pre-set categories. |
| 🤖 **AI-Powered Summarization** | Uses **Scaleway GPT-OSS-120B** to cleanly summarize and prioritize relevant stories. |
| ⚙️ **Auto-Scoring & Prioritization** | Assigns `high`, `medium`, or `low` priority levels based on language signals and market importance. |
| 🧠 **Thematic Categorization** | Monitors areas like **5G**, **AI regulation**, **digital infrastructure**, and **major Polish telecom players**. |
| 📬 **Notifications & Alerts** | Can trigger real-time **email** or **Slack** notifications for urgent updates (in roadmap). |
| 💼 **Enterprise Integrations** | Future-ready API for connecting with **Salesforce**, **HubSpot**, or internal BI tools. |
| 🕒 **Automated Scheduling** | Uses cron jobs (`node-cron`) to fetch and analyze data hourly — no manual refresh required. |
| 🔐 **Secure Configuration** | All keys and tokens stored in environment variables for safe deployment. |

---

## 🧱 Architecture Diagram

```plaintext
 ┌───────────────────────────────┐
 │  NewsAPI Fetcher (cron job)   │
 │  → Fetches category news      │
 └──────────────┬────────────────┘
                │
                ▼
       ┌───────────────────────┐
       │ Local JSON Storage     │
       │ /data/news_raw_*.json  │
       └──────────┬─────────────┘
                  │
                  ▼
     ┌────────────────────────────┐
     │       GPT-OSS-120B     │
     │  Summarizes & Scores News  │
     └────────────┬───────────────┘
                  │
                  ▼
   ┌─────────────────────────────────┐
   │ Frontend / API Client / CRM     │
   │  - Dashboard visualizations     │
   │  - Salesforce integration       │
   │  -  Email alerts                │
   └─────────────────────────────────┘
```
---

## Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/yourusername/news-intelligence-platform.git
cd news-intelligence-platform/backend

2️⃣ Install dependencies
npm install

3️⃣ Create your .env file
```
# AI Model (Scaleway)
SCALEWAY_API_KEY=your-scaleway-api-key
# News API
NEWS_API_URL=https://newsapi.org/v2/everything
NEWS_API_KEY=your-newsapi-key
```

# Server Port
PORT=3000

#### 1 - Run the cron job to fetch news
```
node cronFetchNews.js

```
- This script automatically fetches the latest articles for predefined categories and saves them into /data.

#### 2 - Start the backend summarization API
```
node server.js
```

- Access your backend here:
👉 http://localhost:3000

### API Usage
- POST /score-news
```
Request:

{
  "category": "AI regulation data privacy Poland EU"
}


Response:

{
  "summary": "EU regulators advance new data-sharing laws impacting AI compliance in Poland...",
  "news": [
    {
      "id": 1,
      "title": "Poland aligns with new EU AI standards",
      "priority": "high",
      "summary": "Poland adopts stricter AI data-sharing laws to align with EU frameworks.",
      "source": [{ "name": "Reuters", "link": "https://reuters.com/..."}],
      "publish_date": "2025-10-24"
    }
  ]
}
```
🧩 Categories Monitored

The current MVP tracks these focus areas:

Category	Description
🇵🇱 5G Network & Fiber Broadband in Poland	Market developments, infrastructure investments.
🇪🇺 AI Regulation & Data Privacy (Poland + EU)	Legislative updates and compliance trends.
🌐 Digital Infrastructure & 5G Trends	Global and regional tech infrastructure changes.
🏢 Play / Allegro / Scaleway / P4 Poland	Corporate activities, mergers, and strategic shifts.

🧩 New categories can be easily added in cronFetchNews.js.

💼 Business Applications
Use Case	Description
📡 Telecom Operators	Track infrastructure projects, competition, and regulatory risks.
💰 Investors & Analysts	Identify early signals of policy change and market disruption.
🧠 Corporate Intelligence Teams	Summarize emerging EU regulations in real time.
🤝 Sales & Partnerships	Connect with Salesforce to receive account-based insights.
🧾 Public Affairs / Policy Teams	Automate daily briefings and monitor critical legislation.
🔔 Crisis Monitoring	Receive high-priority alerts for impactful news events.
🛠️ Tech Stack
Layer	Technology
🧠 AI Model	Scaleway GPT-OSS-120B
🌐 Backend API	Node.js + Express
📰 News Fetcher	Axios + NewsAPI
🕒 Scheduling	Node-Cron
💾 Storage	Local JSON (/data)
📤 Integrations	Salesforce, Slack, Email, Webhooks
🔮 Roadmap

✅ MVP – Core AI summarization & category tracking
🟨 Phase 2 – Email & Slack alert automation
🟩 Phase 3 – Salesforce CRM & BI dashboard integration
🟦 Phase 4 – Frontend dashboard (Next.js + Recharts)
🟥 Phase 5 – Multi-language EU coverage (EN, PL, DE, FR)

🧩 Example Output (High-Level Summary)
{
  "summary": "Telecom operators in Poland are expanding fiber and 5G infrastructure. EU regulators advance AI compliance laws with potential impacts on data governance.",
  "news": [
    {
      "id": 1,
      "title": "Play and Scaleway collaborate on 5G backbone",
      "priority": "high",
      "summary": "Play and Scaleway announce a joint initiative to enhance Poland’s 5G infrastructure through shared data centers.",
      "source": [{ "name": "Reuters", "link": "https://reuters.com/..." }],
      "publish_date": "2025-10-24"
    }
  ]
}

# Vision

- Pulse Insight aims to become a leading AI-driven market intelligence platform for digital infrastructure and regulatory monitoring in Europe.

### This MVP demonstrates:

-Automated data ingestion

-AI summarization at scale

-Extensible integration capability

-The long-term goal is to deliver a fully autonomous competitive and regulatory intelligence solution integrated across business workflows.

