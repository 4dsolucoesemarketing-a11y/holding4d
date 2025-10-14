import {z} from 'genkit';

/**
 * @fileOverview Schemas and types for portfolio insights generation.
 * - GeneratePortfolioInsightsInputSchema - Zod schema for the input.
 * - GeneratePortfolioInsightsInput - The TypeScript type for the input.
 * - GeneratePortfolioInsightsOutputSchema - Zod schema for the output.
 * - GeneratePortfolioInsightsOutput - The TypeScript type for the output.
 */

export const GeneratePortfolioInsightsInputSchema = z.object({
  totalPatrimonial: z.number().describe("Valor total do patrimônio."),
  rentabilidadeMensal: z.number().describe("Crescimento percentual do patrimônio no mês."),
  distribution: z.object({
    maxCategoryName: z.string().describe("Categoria com maior percentual no patrimônio."),
    maxCategoryPercentage: z.number().describe("Percentual da maior categoria."),
  }).describe("Distribuição do patrimônio por categoria."),
  margemLucro: z.number().describe("Eficiência operacional do mês (lucro/entradas)."),
  liquidezPatrimonial: z.number().describe("Proporção de ativos líquidos sobre o total."),
});
export type GeneratePortfolioInsightsInput = z.infer<typeof GeneratePortfolioInsightsInputSchema>;

export const GeneratePortfolioInsightsOutputSchema = z.object({
  insights: z.array(z.string()).describe('Uma lista de 3 a 4 insights financeiros acionáveis.'),
});
export type GeneratePortfolioInsightsOutput = z.infer<typeof GeneratePortfolioInsightsOutputSchema>;
