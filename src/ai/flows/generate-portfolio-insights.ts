'use server';
/**
 * @fileOverview Generates insights on the user's financial portfolio.
 *
 * - generatePortfolioInsights - A function that generates financial insights.
 */

import {ai} from '@/ai/genkit';
import { GeneratePortfolioInsightsInputSchema, GeneratePortfolioInsightsOutputSchema, type GeneratePortfolioInsightsInput, type GeneratePortfolioInsightsOutput } from '@/ai/schemas/portfolio-insights';

export async function generatePortfolioInsights(input: GeneratePortfolioInsightsInput): Promise<GeneratePortfolioInsightsOutput> {
  return generatePortfolioInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePortfolioInsightsPrompt',
  input: {schema: GeneratePortfolioInsightsInputSchema},
  output: {schema: GeneratePortfolioInsightsOutputSchema},
  prompt: `
    Você é um analista financeiro especialista em gestão de patrimônio, conhecido como "4D Analyst".
    Seu tom é direto, informativo e futurista.
    Analise as seguintes métricas de um portfólio e gere 3 a 4 insights curtos e acionáveis em português do Brasil.

    Métricas Atuais:
    - Patrimônio Total: R$ {{totalPatrimonial}}
    - Rentabilidade Mensal: {{rentabilidadeMensal}}%
    - Categoria Dominante: {{distribution.maxCategoryName}} ({{distribution.maxCategoryPercentage}}%)
    - Margem de Lucro: {{margemLucro}}%
    - Liquidez Patrimonial: {{liquidezPatrimonial}}%

    Metas Ideais:
    - Rentabilidade Mensal: > 3%
    - Diversificação: Nenhuma categoria acima de 50%
    - Margem de Lucro: > 50%
    - Liquidez Patrimonial: > 30%

    Com base na comparação das métricas atuais com as metas, forneça os insights.
    Exemplos de insights:
    - "Seu patrimônio cresceu +4,2% este mês, superando a meta de 3%."
    - "A categoria Cripto representa 56% do total. Considere diversificar para reduzir o risco."
    - "Sua margem de lucro é de 60,2%, um sinal de excelente eficiência operacional."
    - "A liquidez está em 22,5%. Aumentar a reserva de caixa para acima de 30% pode oferecer mais segurança."
  `,
});

const generatePortfolioInsightsFlow = ai.defineFlow(
  {
    name: 'generatePortfolioInsightsFlow',
    inputSchema: GeneratePortfolioInsightsInputSchema,
    outputSchema: GeneratePortfolioInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
