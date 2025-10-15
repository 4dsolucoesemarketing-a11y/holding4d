"use client";

import { useState, useEffect } from "react";
import { DollarSign, Bitcoin, Loader2, Globe } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { getFinancialData } from "@/ai/flows/get-financial-data";
import { Skeleton } from "../ui/skeleton";
import ClientOnly from "../client-only";

type Quote = {
  name: string;
  ticker: string;
  price: number | null;
  icon: React.ElementType;
};

function RealTimeQuotesContent() {
  const [quotes, setQuotes] = useState<Quote[]>([
    { name: "Bitcoin (USD)", ticker: "BTC/USD", price: null, icon: Bitcoin },
    { name: "Dólar (BRL)", ticker: "USD/BRL", price: null, icon: DollarSign },
  ]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPrices = async () => {
      setLoading(true);
      const updatedQuotes = await Promise.all(
        quotes.map(async (quote) => {
          try {
            const result = await getFinancialData({ ticker: quote.ticker });
            return { ...quote, price: result.price };
          } catch (error) {
            console.error(`Failed to fetch price for ${quote.ticker}`, error);
            return { ...quote, price: null };
          }
        })
      );
      setQuotes(updatedQuotes);
      setLoading(false);
    };

    fetchPrices();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const formatCurrency = (value: number | null, currency = "USD") => {
    if (value === null) return <Skeleton className="h-6 w-24" />;
    return new Intl.NumberFormat(currency === 'BRL' ? 'pt-BR' : 'en-US', {
      style: "currency",
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  return (
    <>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-primary" />
            Cotações em Tempo Real
        </CardTitle>
        <CardDescription>Mercado Global</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col justify-around flex-grow gap-4">
        {quotes.map((quote) => {
          const Icon = quote.icon;
          return (
            <div key={quote.name} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-3">
                <Icon className="h-6 w-6 text-primary" />
                <div>
                  <p className="text-sm font-semibold">{quote.name}</p>
                </div>
              </div>
              <div className="text-right">
                {loading ? (
                    <Skeleton className="h-6 w-24" />
                ) : (
                    <p className="text-lg font-bold font-mono">
                        {formatCurrency(quote.price, quote.ticker === 'USD/BRL' ? 'BRL' : 'USD')}
                    </p>
                )}
              </div>
            </div>
          );
        })}
      </CardContent>
    </>
  );
}

export default function RealTimeQuotes() {
    return (
        <Card className="flex flex-col h-full">
            <ClientOnly>
                <RealTimeQuotesContent />
            </ClientOnly>
        </Card>
    )
}
