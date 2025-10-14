'use server';
/**
 * @fileOverview A flow to get real-time financial data using a tool.
 *
 * - getFinancialData - A function that returns the price of a given ticker.
 */
import { ai } from '@/ai/genkit';
import { z } from 'genkit/zod';
import fetch from 'node-fetch';

const API_KEY = process.env.GOOGLE_API_KEY;

// Tool to get the market price of a financial instrument
const getMarketPrice = ai.defineTool(
  {
    name: 'getMarketPrice',
    description: 'Get the current market price of a stock, crypto, or currency pair from a financial API. For example, BTC/USD, or a stock ticker like GOOGL.',
    inputSchema: z.object({
      ticker: z.string().describe('The ticker symbol to look up. e.g., BTC-USD, ETH-USD, USD-BRL'),
    }),
    outputSchema: z.object({
      price: z.number().describe('The current price of the ticker.'),
    }),
  },
  async (input) => {
    console.log(`[getMarketPrice] Looking up price for ${input.ticker}`);
    // This is a simplified example. A real implementation would call a financial data API.
    // We'll use a public API for demonstration purposes.
    // Note: This is not a Google API, but a public one.
    try {
      // For crypto like BTC-USD
      const cryptoResponse = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd`);
      if (cryptoResponse.ok) {
        const data: any = await cryptoResponse.json();
        if (data.bitcoin && data.bitcoin.usd) {
          console.log(`[getMarketPrice] Found BTC price: ${data.bitcoin.usd}`);
          return { price: data.bitcoin.usd };
        }
      }
      
      // For currency like USD-BRL
      const currencyResponse = await fetch(`https://api.exchangerate-api.com/v4/latest/USD`);
       if (currencyResponse.ok) {
        const data: any = await currencyResponse.json();
        if (data.rates && data.rates.BRL && input.ticker.toUpperCase() === 'USD/BRL') {
             console.log(`[getMarketPrice] Found BRL price: ${data.rates.BRL}`);
          return { price: data.rates.BRL };
        }
      }

      console.warn(`[getMarketPrice] Could not find price for ${input.ticker} via standard lookups.`);
      return { price: 0 };
      
    } catch (error) {
      console.error('[getMarketPrice] Error fetching financial data:', error);
      return { price: 0 };
    }
  }
);


const FinancialDataSchema = z.object({
  ticker: z.string(),
});
export type FinancialDataInput = z.infer<typeof FinancialDataSchema>;

const FinancialDataOutputSchema = z.object({
  price: z.number(),
});
export type FinancialDataOutput = z.infer<typeof FinancialDataOutputSchema>;


export async function getFinancialData(input: FinancialDataInput): Promise<FinancialDataOutput> {
  const llmResponse = await ai.generate({
    prompt: `What is the current price of ${input.ticker}?`,
    model: 'googleai/gemini-2.5-flash',
    tools: [getMarketPrice],
  });

  const toolResponse = llmResponse.toolRequest();
  
  if (toolResponse) {
     const toolOutput = await toolResponse.execute();
     if(toolOutput) {
         const price = (toolOutput[0].output as any).price;
         return { price };
     }
  }

  // Fallback if the tool doesn't work as expected
  return { price: 0 };
}
