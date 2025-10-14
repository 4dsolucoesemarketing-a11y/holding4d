"use client";

import { useState, useTransition, useMemo } from "react";
import { Bot, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { generatePortfolioInsights } from "@/ai/flows/generate-portfolio-insights";
import type { GeneratePortfolioInsightsOutput } from '@/ai/flows/generate-portfolio-insights';
import type { PatrimonioMetrics } from "@/hooks/use-patrimonio";

export default function AiInsights({ metrics }: { metrics: PatrimonioMetrics }) {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<GeneratePortfolioInsightsOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAction = () => {
    startTransition(async () => {
      setError(null);
      setResult(null);
      try {
        const insights = await generatePortfolioInsights(metrics);
        setResult(insights);
      } catch (e: any) {
        setError(e.message || "Falha ao gerar insights.");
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
          Receba insights para otimizar sua carteira.
        </CardDescription>
      </CardHeader>
      
      {result && !isPending && (
        <CardContent className="text-sm">
            <ul className="list-disc pl-4 space-y-2 text-muted-foreground">
                {result.insights.map((insight, index) => (
                    <li key={index} className="text-sidebar-foreground/90">{insight}</li>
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
            <>
            <Sparkles className="mr-2 h-4 w-4"/>
            Gerar Insights
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
