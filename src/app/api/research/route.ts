import { NextResponse } from 'next/server';
import { app } from '@/lib/agents/graph';

export async function POST(req: Request) {
  let companyName = "Simulated Company";
  try {
    const body = await req.json();
    if (body.companyName) {
      companyName = body.companyName;
    }

    if (!companyName || companyName === "Simulated Company") {
      return NextResponse.json({ error: 'companyName is required' }, { status: 400 });
    }

    const initialState = {
      companyName,
      ticker: "",
      financialData: null,
      sentimentData: "",
      finalOutput: null
    };

    const finalState = await app.invoke(initialState);

    if (!finalState.finalOutput) {
        throw new Error("LangGraph failed to generate a final output.");
    }

    return NextResponse.json(finalState.finalOutput);
  } catch (error: any) {
    console.error('Error executing research graph:', error);

    // Fallback for API Quota/Connection Limits to allow UI demonstration
    if (error.message?.includes('429') || error.message?.includes('quota') || error.message?.includes('fetch')) {
      console.warn("LLM API quota exceeded or connection failed. Returning mock data for demonstration purposes.");
      const mockTicker = companyName.substring(0, 4).toUpperCase();
      return NextResponse.json({
        companyName: `${companyName} (Quota Reached)`,
        ticker: mockTicker,
        decision: 'INVEST',
        confidenceScore: 92,
        financialMetrics: {
          currentPrice: 150.25,
          targetPrice: 185.50,
          peRatio: 28.4,
          marketCap: '$1.2T',
          revenueGrowth: 18.5,
          open: 149.00,
          high: 151.50,
          low: 148.20,
          fiftyTwoWeekHigh: 190.00,
          fiftyTwoWeekLow: 110.00,
          dividendYield: 1.2,
          historicalPrices: [145.0, 147.5, 146.2, 148.9, 151.1, 149.5, 150.25]
        },
        companyProfile: `${companyName} represents a leading entity in its simulated sector. This data is synthetically generated because the upstream AI provider rate-limited the connection.`,
        keyNewsHeadlines: [
          `${companyName} announces strategic initiatives despite API limits.`,
          "Investors await next quarter guidance and real-time data.",
          "Market analysts simulate bullish outlook."
        ],
        sentimentSummary: "This is a mock sentiment summary provided because your LLM API provider has exceeded its billing quota or is unreachable. The simulated market remains strongly bullish with excellent core fundamentals.",
        riskFactors: [
          "Simulated Risk 1: Supply chain bottlenecks in Q4.",
          "Simulated Risk 2: Increased regulatory scrutiny.",
          "REAL RISK: Your LLM API account is out of credits or unreachable!"
        ],
        finalReasoning: "Based on the simulated data, the asset presents a compelling entry point with strong upside potential. (NOTE: Please check your API keys and quota to unlock real algorithmic analysis!)."
      });
    }

    return NextResponse.json({ error: error.message || 'Failed to complete research due to internal error.' }, { status: 500 });
  }
}
