import { StateGraph, START, END, Annotation } from '@langchain/langgraph';
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { fetchFinancialData } from './tools/finance';
import { fetchSentimentAndNews } from './tools/search';
import { AgentOutput, FinancialMetrics } from '../types';
import { z } from 'zod';

// Define the State Interface
export const GraphState = Annotation.Root({
  companyName: Annotation<string>({
    reducer: (x, y) => y ?? x,
    default: () => ""
  }),
  ticker: Annotation<string>({
    reducer: (x, y) => y ?? x,
    default: () => ""
  }),
  financialData: Annotation<FinancialMetrics | null>({
    reducer: (x, y) => y ?? x,
    default: () => null
  }),
  sentimentData: Annotation<string>({
    reducer: (x, y) => y ?? x,
    default: () => ""
  }),
  finalOutput: Annotation<AgentOutput | null>({
    reducer: (x, y) => y ?? x,
    default: () => null
  })
});

// 1. Extract Ticker Node
const extractTickerNode = async (state: typeof GraphState.State) => {
  const llm = new ChatGoogleGenerativeAI({ model: "gemini-2.5-flash", temperature: 0 });
  const prompt = `You are a financial assistant. Extract the official stock ticker symbol for the company: "${state.companyName}".
Return ONLY the ticker symbol in uppercase. Do not include any other text, punctuation, or exchange prefixes. For example, for Apple, return AAPL.`;
  
  const response = await llm.invoke(prompt);
  const ticker = response.content.toString().trim().toUpperCase();
  
  return { ticker };
};

// 2. Financial Data Node
const financialNode = async (state: typeof GraphState.State) => {
  const financialData = await fetchFinancialData(state.ticker);
  return { financialData };
};

// 3. Sentiment Data Node
const sentimentNode = async (state: typeof GraphState.State) => {
  const sentimentData = await fetchSentimentAndNews(state.companyName);
  return { sentimentData };
};

// 4. CIO Node
const cioNode = async (state: typeof GraphState.State) => {
  const llm = new ChatGoogleGenerativeAI({ model: "gemini-2.5-flash", temperature: 0.2 });
  
  const schema = z.object({
    decision: z.enum(["INVEST", "PASS"]),
    confidenceScore: z.number().min(0).max(100),
    sentimentSummary: z.string(),
    riskFactors: z.array(z.string()),
    finalReasoning: z.string(),
  });

  const structuredLlm = llm.withStructuredOutput(schema);
  
  const prompt = `You are the Chief Investment Officer (CIO) of an elite hedge fund.
Analyze the following data for ${state.companyName} (Ticker: ${state.ticker}) and make a final investment decision.
Factor in macroeconomic and microeconomic data points (such as 52-week highs/lows, dividend yields, and short-term price trends) into your reasoning.
Also, explicitly generate a 2-3 sentence 'companyProfile' summarizing what the company does, and extract exactly 3 'keyNewsHeadlines' from the web search context.

FINANCIAL DATA:
${JSON.stringify(state.financialData, null, 2)}

MARKET SENTIMENT & NEWS:
${state.sentimentData}

Respond exactly with the required structure. Provide a thorough final reasoning.`;

  const output = await structuredLlm.invoke(prompt);

  return {
    finalOutput: {
      companyName: state.companyName,
      ticker: state.ticker,
      financialMetrics: state.financialData!,
      ...output
    } as AgentOutput
  };
};

// Build Graph
const workflow = new StateGraph(GraphState)
  .addNode("extractTickerNode", extractTickerNode)
  .addNode("financialNode", financialNode)
  .addNode("sentimentNode", sentimentNode)
  .addNode("cioNode", cioNode)
  .addEdge(START, "extractTickerNode")
  .addEdge("extractTickerNode", "financialNode")
  .addEdge("financialNode", "sentimentNode")
  .addEdge("sentimentNode", "cioNode")
  .addEdge("cioNode", END);

export const app = workflow.compile();
