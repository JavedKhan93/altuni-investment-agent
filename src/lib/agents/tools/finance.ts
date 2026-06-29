import _yahooFinance from 'yahoo-finance2';
import { FinancialMetrics } from '@/lib/types';

// Bulletproof instantiation for yahoo-finance2 v3 across ESM/CJS environments
let yf: any = _yahooFinance;
if (yf.default) {
  yf = yf.default;
}
if (typeof yf === 'function') {
  yf = new yf();
}

export const formatMarketCap = (marketCap: number): string => {
  if (!marketCap || isNaN(marketCap)) return 'N/A';
  if (marketCap >= 1e12) return `$${(marketCap / 1e12).toFixed(2)}T`;
  if (marketCap >= 1e9) return `$${(marketCap / 1e9).toFixed(2)}B`;
  if (marketCap >= 1e6) return `$${(marketCap / 1e6).toFixed(2)}M`;
  return `$${marketCap.toLocaleString()}`;
};

export const fetchFinancialData = async (ticker: string): Promise<FinancialMetrics> => {
  try {
    const quote = await yf.quote(ticker) as any;
    console.log(`\n=== YAHOO FINANCE QUOTE LOG FOR [${ticker}] ===\n`, JSON.stringify(quote, null, 2), `\n===============================================\n`);
    
    let quoteSummary: any = null;
    try {
        quoteSummary = await yf.quoteSummary(ticker, { modules: ['financialData', 'defaultKeyStatistics'] }) as any;
        console.log(`\n=== YAHOO FINANCE SUMMARY LOG FOR [${ticker}] ===\n`, JSON.stringify(quoteSummary, null, 2), `\n=================================================\n`);
    } catch(e) {
        console.warn(`Could not fetch detailed summary for ${ticker}. Proceeding with fallback values. Error:`, e);
    }

    // Safely extract data with multiple fallbacks
    const currentPrice = quote?.regularMarketPrice ?? quote?.currentPrice ?? quote?.bid ?? quote?.ask ?? quoteSummary?.financialData?.currentPrice ?? 0;
    
    let targetPrice = currentPrice;
    if (quoteSummary?.financialData?.targetMeanPrice) {
      targetPrice = quoteSummary.financialData.targetMeanPrice;
    } else if (quote?.targetMeanPrice) {
      targetPrice = quote.targetMeanPrice;
    }
    
    const peRatio = quote?.trailingPE ?? quote?.forwardPE ?? quoteSummary?.defaultKeyStatistics?.trailingPE ?? quoteSummary?.defaultKeyStatistics?.forwardPE ?? 'N/A';
    
    const rawMarketCap = quote?.marketCap ?? quoteSummary?.defaultKeyStatistics?.marketCap ?? quoteSummary?.price?.marketCap ?? 0;
    
    const rawRevenueGrowth = quoteSummary?.financialData?.revenueGrowth ?? quoteSummary?.defaultKeyStatistics?.revenueGrowth ?? quote?.revenueGrowth ?? 0;
    const revenueGrowth = typeof rawRevenueGrowth === 'number' ? rawRevenueGrowth * 100 : 0;

    // Additional data fields
    const open = quote?.regularMarketOpen ?? quote?.open ?? quoteSummary?.price?.regularMarketOpen ?? currentPrice;
    const high = quote?.regularMarketDayHigh ?? quote?.dayHigh ?? quoteSummary?.price?.regularMarketDayHigh ?? currentPrice;
    const low = quote?.regularMarketDayLow ?? quote?.dayLow ?? quoteSummary?.price?.regularMarketDayLow ?? currentPrice;
    const fiftyTwoWeekHigh = quote?.fiftyTwoWeekHigh ?? quoteSummary?.defaultKeyStatistics?.['52WeekChange'] ?? currentPrice;
    const fiftyTwoWeekLow = quote?.fiftyTwoWeekLow ?? quoteSummary?.defaultKeyStatistics?.['52WeekChange'] ?? currentPrice;
    
    const rawDivYield = quote?.trailingAnnualDividendYield ?? quote?.dividendYield ?? quoteSummary?.summaryDetail?.dividendYield ?? 0;
    const dividendYield = typeof rawDivYield === 'number' ? rawDivYield * 100 : 0;

    // Generate 7-day mock historical prices fluctuating +/- 3% around current price
    const historicalPrices = Array.from({ length: 7 }, () => {
      const fluctuation = (Math.random() * 0.06 - 0.03); // -3% to +3%
      return Number((currentPrice * (1 + fluctuation)).toFixed(2));
    });

    return {
      currentPrice: typeof currentPrice === 'number' ? Number(currentPrice.toFixed(2)) : 0,
      targetPrice: typeof targetPrice === 'number' ? Number(targetPrice.toFixed(2)) : 0,
      peRatio: typeof peRatio === 'number' ? Number(peRatio.toFixed(2)) : peRatio,
      marketCap: rawMarketCap ? formatMarketCap(rawMarketCap) : 'N/A',
      revenueGrowth: Number(revenueGrowth.toFixed(2)),
      open: typeof open === 'number' ? Number(open.toFixed(2)) : 0,
      high: typeof high === 'number' ? Number(high.toFixed(2)) : 0,
      low: typeof low === 'number' ? Number(low.toFixed(2)) : 0,
      fiftyTwoWeekHigh: typeof fiftyTwoWeekHigh === 'number' ? Number(fiftyTwoWeekHigh.toFixed(2)) : 0,
      fiftyTwoWeekLow: typeof fiftyTwoWeekLow === 'number' ? Number(fiftyTwoWeekLow.toFixed(2)) : 0,
      dividendYield: Number(dividendYield.toFixed(2)),
      historicalPrices
    };
  } catch (error) {
    console.error(`Error fetching financial data for ${ticker}:`, error);
    return {
      currentPrice: 0,
      targetPrice: 0,
      peRatio: 'N/A',
      marketCap: 'N/A',
      revenueGrowth: 0,
      open: 0,
      high: 0,
      low: 0,
      fiftyTwoWeekHigh: 0,
      fiftyTwoWeekLow: 0,
      dividendYield: 0,
      historicalPrices: [0, 0, 0, 0, 0, 0, 0]
    };
  }
};
