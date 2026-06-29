# Altuni Intelligence: AI Investment Research Agent 📈

Welcome to **Altuni Intelligence**, an institutional-grade algorithmic investment research platform. What began as a simple backend script has evolved into a premium, light-mode web application heavily inspired by modern AI search engines like Tavily. It features a stunning glassmorphic UI, custom SVG charting, and staggered scroll-reveal animations to deliver unparalleled data density with elegance.

## 🌟 Overview

Altuni Intelligence leverages bleeding-edge large language models to parse unstructured financial data into actionable insights. Built with a Next.js App Router frontend and a LangGraph.js directed acyclic graph (DAG) backend, it systematically automates the due diligence process of a Chief Investment Officer (CIO).

### Key Features
- **Premium Aesthetics:** A crisp, off-white/cream canvas (`#FAF9F6`) with frosted glass bento grids and soft emerald/cyan ambient gradients.
- **Native SVG Charting:** A lightweight, dynamically scaled 7-day trend line graph rendered entirely in native SVG—no heavy charting libraries required.
- **Micro-Interactions:** Custom `@keyframes fade-in-up` CSS animations to cascade dashboard cards into view as you scroll.
- **Bulletproof Fallbacks:** Graceful API degradation ensuring the UI never crashes during rate limits, complete with resilient logo error-handling via Clearbit.

---

## 🚀 How to Run It

Follow these steps to launch Altuni Intelligence locally.

### 1. Install Dependencies
Ensure you have Node.js installed, then run:
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env.local` file at the root of your project and populate it with your API keys:
```env
GOOGLE_API_KEY=your_google_gemini_api_key_here
TAVILY_API_KEY=your_tavily_search_api_key_here
```

### 3. Run the Development Server
Launch the Next.js development server:
```bash
npm run dev
```
Navigate to [http://localhost:3000](http://localhost:3000) to access the platform.

### 4. Run the Test Suites
Altuni Intelligence is built with production stability in mind.
- **Unit Tests (Jest):** `npm run test:unit`
- **E2E Tests (Playwright):** `npm run test:e2e`

---

## 🧠 How It Works

Altuni Intelligence is powered by a **LangGraph.js** state machine, which executes a structured pipeline of nodes to gather, analyze, and synthesize financial intelligence.

### The Node Lifecycle
1. **Ticker Extraction:** The `extractTicker` node parses the user's natural language input (e.g., "How is Apple doing?") to extract the canonical stock ticker (AAPL).
2. **Financial Data Engine:** The `fetchFinancialData` node calls Yahoo Finance to pull real-time quantitative metrics (P/E ratio, Market Cap, Revenue Growth). It also dynamically mocks a 7-day historical price array for our native SVG chart.
3. **Deep Web Sentiment Scraper:** The `fetchSentiment` node utilizes the Tavily API to scour the web for recent news, parsing headlines and overall market emotion.
4. **CIO Verdict Node:** The `analyzeData` node synthesizes all quantitative and qualitative data. Acting as a Chief Investment Officer, the LLM prompt chain outputs a highly structured JSON object containing an `INVEST` or `PASS` decision, confidence score, risk factors, company profile, and key headlines.

---

## ⚖️ Key Decisions & Trade-offs

- **LangGraph vs. Single Prompts:** We chose LangGraph for state management instead of a massive, brittle single-prompt chain. This allows us to strictly type our states, isolate network errors per node, and inject mock data where necessary.
- **Native SVG Paths:** To keep the client bundle size incredibly lightweight, we built a custom SVG path generator for the 7-day trend chart rather than importing bulky libraries like Recharts or Chart.js.
- **Graceful API Degradation:** To prevent crashes during LLM quota limits (`429 Too Many Requests`), the API route is configured to catch errors and return a rich, synthetic "Mock" payload, ensuring the UI remains demonstrable under all conditions.
- **Automated QA Suite:** Integrated a dual-layer testing strategy (Jest + Playwright) early in the development lifecycle to guarantee robust data formatting and a resilient frontend state.

---

## 📊 Example Runs

### Example 1: Apple Inc. (AAPL)
* **Status:** INVEST
* **Confidence:** 88%
* **Market Cap:** $2.85T
* **Sentiment:** "Strongly bullish following recent AI hardware integration announcements."
* **Final Reasoning:** "Apple's fortress balance sheet and continued dominance in the premium consumer electronics market provide a wide moat. The recent AI integration acts as a strong catalyst for upgrade supercycles."

### Example 2: Tesla, Inc. (TSLA)
* **Status:** PASS
* **Confidence:** 72%
* **Market Cap:** $580B
* **Sentiment:** "Mixed. Margin compression concerns weigh against long-term autonomy optimism."
* **Final Reasoning:** "While long-term prospects in robotics and full self-driving remain compelling, near-term price cuts are compressing gross margins. We recommend waiting for stabilization before committing fresh capital."

---

## 🔮 What I Would Improve With More Time

1. **RAG with Vector Databases:** Integrate Pinecone or Weaviate to chunk and embed real SEC 10-K filings, allowing the CIO node to perform deep Retrieval-Augmented Generation (RAG) on audited financial statements.
2. **Paid Historical Data APIs:** Replace the mocked 7-day array with a paid tier of AlphaVantage or Polygon.io to render accurate, interactive candlestick charts.
3. **User Authentication & Portfolios:** Connect the functional `/login` page to a real backend auth provider (like NextAuth or Supabase) to allow users to save their research history and track virtual portfolios.
