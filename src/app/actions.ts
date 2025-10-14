"use server";

import { suggestPortfolioRebalancing } from "@/ai/flows/suggest-portfolio-rebalancing";
import { portfolioData } from "@/lib/data";

export async function getPortfolioSuggestions() {
  try {
    const assetAllocation = Object.entries(portfolioData.categorias).reduce(
      (acc, [key, value]) => {
        acc[key] = (value / portfolioData.total) * 100;
        return acc;
      },
      {} as Record<string, number>
    );

    const result = await suggestPortfolioRebalancing({
      assetAllocation,
      riskProfile: "moderate",
      investmentGoals: "growth and retirement",
    });

    return { data: result };
  } catch (error) {
    console.error(error);
    return { error: "Failed to get AI suggestions. Please try again." };
  }
}
