"use server";

import { suggestPortfolioRebalancing } from "@/ai/flows/suggest-portfolio-rebalancing";
import { usePortfolioStore } from "@/hooks/use-portfolio-store";

type PortfolioData = {
  total: number;
  categorias: Record<string, number>;
}

export async function getPortfolioSuggestions(portfolio: PortfolioData) {
  try {
    const assetAllocation = Object.entries(portfolio.categorias).reduce(
      (acc, [key, value]) => {
        acc[key] = (value / portfolio.total) * 100;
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
