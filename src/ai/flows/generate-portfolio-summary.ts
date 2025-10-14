'use server';

/**
 * @fileOverview Generates a summary of the user's portfolio performance for the month.
 *
 * - generatePortfolioSummary - A function that generates the portfolio summary.
 * - GeneratePortfolioSummaryInput - The input type for the generatePortfolioSummary function.
 * - GeneratePortfolioSummaryOutput - The return type for the generatePortfolioSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePortfolioSummaryInputSchema = z.object({
  portfolioData: z.object({
    totalValue: z.number().describe('The total value of the portfolio.'),
    monthlyChangePercentage: z.number().describe('The percentage change in the portfolio value this month.'),
    categories: z.record(z.string(), z.number()).describe('The value of each asset category in the portfolio.'),
  }).describe('The portfolio data.'),
});
export type GeneratePortfolioSummaryInput = z.infer<typeof GeneratePortfolioSummaryInputSchema>;

const GeneratePortfolioSummaryOutputSchema = z.object({
  summary: z.string().describe('A summary of the portfolio performance this month.'),
});
export type GeneratePortfolioSummaryOutput = z.infer<typeof GeneratePortfolioSummaryOutputSchema>;

export async function generatePortfolioSummary(input: GeneratePortfolioSummaryInput): Promise<GeneratePortfolioSummaryOutput> {
  return generatePortfolioSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePortfolioSummaryPrompt',
  input: {schema: GeneratePortfolioSummaryInputSchema},
  output: {schema: GeneratePortfolioSummaryOutputSchema},
  prompt: `You are a financial analyst providing a summary of a user's portfolio performance this month.

  Based on the following portfolio data, provide a brief summary of the portfolio's performance, highlighting key changes and overall trends.

  Portfolio Data:
  Total Value: {{portfolioData.totalValue}}
  Monthly Change: {{portfolioData.monthlyChangePercentage}}%
  Categories: {{portfolioData.categories}}

  Summary:`, 
});

const generatePortfolioSummaryFlow = ai.defineFlow(
  {
    name: 'generatePortfolioSummaryFlow',
    inputSchema: GeneratePortfolioSummaryInputSchema,
    outputSchema: GeneratePortfolioSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
