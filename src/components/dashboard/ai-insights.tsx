"use client";

import { useState, useTransition, useMemo } from "react";
import { Bot, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { getPortfolioSuggestions } from "@/app/actions";
import type { SuggestPortfolioRebalancingOutput } from '@/ai/flows/suggest-portfolio-rebalancing';
import { usePortfolioStore } from "@/hooks/use-portfolio-store";

export default function AiInsights() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<SuggestPortfolioRebalancingOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { assets } = usePortfolioStore();

  const portfolioData = useMemo(() => {
    const total = assets.reduce((sum, asset) => sum + asset.value, 0);
    const categorias = assets.reduce((acc, asset) => {
      const key = asset.category.toLowerCase();
      if (!acc[key]) {
        acc[key] = 0;
      }
      acc[key] += asset.value;
      return acc;
    }, {} as Record<string, number>);

    return {
      total,
      categorias,
    };
  }, [assets]);


  const handleAction = () => {
    startTransition(async () => {
      setError(null);
      const response = await getPortfolioSuggestions(portfolioData);
      if(response.error) {
        setError(response.error);
        setResult(null);
      } else {
        setResult(response.data);
      }
    });
  };

  return (
    <Card className="bg-sidebar-accent border-sidebar-border group-data-[collapsible=icon]:hidden">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-base">
          <Bot className="h-5 w-5 text-primary"/>
          <span>Análise com IA</span>
        </CardTitle>
        <CardDescription>
          Receba sugestões para otimizar sua carteira.
        </CardDescription>
      </CardHeader>
      
      {result && !isPending && (
        <CardContent className="text-sm">
            <p className="font-semibold mb-2">{result.reasoning}</p>
            <ul className="list-disc pl-4 space-y-1 text-muted-foreground">
                {result.suggestions.map((suggestion, index) => (
                    <li key={index}>{suggestion}</li>
                ))}
            </ul>
        </CardContent>
      )}

      {error && !isPending && (
          <CardContent>
              <p className="text-sm text-destructive">{error}</p>
          </CardContent>
      )}

      <CardFooter>
        <Button onClick={handleAction} disabled={isPending} className="w-full">
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analisando...
            </>
          ) : (
            "Sugerir Rebalanceamento"
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
