import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test('renders landing page correctly', async ({ page }) => {
    await page.goto('/');
    
    // Verify the landing page loads successfully
    await expect(page.getByRole('heading', { name: /Secure Your Future/i })).toBeVisible();
    
    // Verify search input is present (assuming placeholder or type)
    const searchInput = page.locator('input[placeholder*="company"]');
    await expect(searchInput).toBeVisible();
  });

  test('simulates query interaction and mounts dashboard', async ({ page }) => {
    // Intercept POST request to /api/research
    await page.route('/api/research', async route => {
      const json = {
        companyName: 'NVIDIA Corporation',
        ticker: 'NVDA',
        decision: 'INVEST',
        confidenceScore: 85,
        financialMetrics: {
          currentPrice: 130.50,
          targetPrice: 150.00,
          peRatio: 75.5,
          marketCap: '$3.2T',
          revenueGrowth: 265,
          open: 129.50,
          high: 132.00,
          low: 128.00,
          fiftyTwoWeekHigh: 140.00,
          fiftyTwoWeekLow: 40.00,
          dividendYield: 0.05,
          historicalPrices: [120, 122, 121, 125, 128, 129, 130.50]
        },
        companyProfile: "Simulated Corp is a market leader in synthetic data.",
        keyNewsHeadlines: [
          "Simulated Corp announces new API",
          "Stocks rally on Simulated Corp earnings",
          "Simulated Corp partners with OpenAI"
        ],
        sentimentSummary: 'Extremely bullish sentiment based on AI demand.',
        riskFactors: ['High valuation premium', 'Export restriction risks'],
        finalReasoning: 'Unprecedented demand for Hopper GPUs and upcoming Blackwell architecture provides clear visibility for future revenue growth.'
      };
      // Add a small delay so the loading screen is visible
      setTimeout(() => route.fulfill({ json }), 500);
    });

    await page.goto('/');

    const searchInput = page.locator('input[placeholder*="company"]');
    await searchInput.fill('NVIDIA');
    await searchInput.press('Enter');

    // Wait for and verify terminal loading screen (SYSTEM EXECUTION LOG)
    await expect(page.locator('text=SYSTEM EXECUTION LOG')).toBeVisible();
    
    // Eventually the dashboard should mount showing mocked data
    await expect(page.locator('text=NVIDIA Corporation')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('text=INVEST')).toBeVisible();
    await expect(page.locator('text=$3.2T')).toBeVisible();
  });
});

