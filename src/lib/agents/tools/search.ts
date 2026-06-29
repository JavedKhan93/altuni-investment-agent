import { tavily } from '@tavily/core';

export const fetchSentimentAndNews = async (companyName: string): Promise<string> => {
  try {
    if (!process.env.TAVILY_API_KEY || process.env.TAVILY_API_KEY === 'your_tavily_api_key_here') {
       console.warn("Tavily API key is missing. Using mock sentiment data.");
       return `Recent news for ${companyName} suggests strong market positioning but some volatility expected in the near term. Analysts remain cautiously optimistic.`;
    }

    const tvly = tavily({ apiKey: process.env.TAVILY_API_KEY });
    const query = `${companyName} stock recent news market sentiment financial performance`;
    
    const response = await tvly.search(query, {
      searchDepth: "basic",
      includeAnswer: false,
      maxResults: 3,
    });

    if (!response.results || response.results.length === 0) {
      return `No significant recent news found for ${companyName}.`;
    }

    const consolidatedNews = response.results
      .map(result => `Title: ${result.title}\nContent: ${result.content}`)
      .join('\n\n');

    return consolidatedNews;
  } catch (error) {
    console.error(`Error fetching sentiment data for ${companyName}:`, error);
    return `Error retrieving real-time sentiment data for ${companyName}. Please rely on core financial metrics.`;
  }
};
