export type InvestmentDecision = 'INVEST' | 'PASS';

export interface FinancialMetrics {
  marketCap: string;
  peRatio: number | string;
  currentPrice: number;
  targetPrice: number;
  revenueGrowth: number; // Percentage
  open: number;
  high: number;
  low: number;
  fiftyTwoWeekHigh: number;
  fiftyTwoWeekLow: number;
  dividendYield: number; // Percentage
  historicalPrices: number[]; // 7-day trend
}

export interface AgentOutput {
  companyName: string;
  ticker: string;
  decision: InvestmentDecision;
  confidenceScore: number; // 0-100
  financialMetrics: FinancialMetrics;
  sentimentSummary: string;
  companyProfile: string;
  keyNewsHeadlines: string[];
  riskFactors: string[];
  finalReasoning: string;
}
