'use server';

/**
 * @fileOverview A flow that analyzes the user's current asset allocation and suggests adjustments to better align with their target risk profile and investment goals.
 *
 * - suggestPortfolioRebalancing - A function that handles the portfolio rebalancing suggestion process.
 * - SuggestPortfolioRebalancingInput - The input type for the suggestPortfolioRebalancing function.
 * - SuggestPortfolioRebalancingOutput - The return type for the suggestPortfolioRebalancing function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestPortfolioRebalancingInputSchema = z.object({
  assetAllocation: z
    .record(z.number())
    .describe(
      'A record of the current asset allocation, where keys are asset names and values are percentages.'
    ),
  riskProfile: z.string().describe('The user’s risk profile (e.g., conservative, moderate, aggressive).'),
  investmentGoals: z.string().describe('The user’s investment goals (e.g., retirement, growth, income).'),
});
export type SuggestPortfolioRebalancingInput = z.infer<typeof SuggestPortfolioRebalancingInputSchema>;

const SuggestPortfolioRebalancingOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('An array of suggestions for rebalancing the portfolio.'),
  reasoning: z.string().describe('The reasoning behind the suggestions.'),
});
export type SuggestPortfolioRebalancingOutput = z.infer<typeof SuggestPortfolioRebalancingOutputSchema>;

export async function suggestPortfolioRebalancing(
  input: SuggestPortfolioRebalancingInput
): Promise<SuggestPortfolioRebalancingOutput> {
  return suggestPortfolioRebalancingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestPortfolioRebalancingPrompt',
  input: {schema: SuggestPortfolioRebalancingInputSchema},
  output: {schema: SuggestPortfolioRebalancingOutputSchema},
  prompt: `You are a financial advisor. Analyze the current asset allocation, risk profile, and investment goals of the user and suggest adjustments to better align with their target risk profile and investment goals.

Current Asset Allocation: {{{assetAllocation}}}
Risk Profile: {{{riskProfile}}}
Investment Goals: {{{investmentGoals}}}

Provide specific suggestions for rebalancing the portfolio and explain the reasoning behind the suggestions.
`,
});

const suggestPortfolioRebalancingFlow = ai.defineFlow(
  {
    name: 'suggestPortfolioRebalancingFlow',
    inputSchema: SuggestPortfolioRebalancingInputSchema,
    outputSchema: SuggestPortfolioRebalancingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
