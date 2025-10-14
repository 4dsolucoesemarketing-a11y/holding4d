
"use client";

import SummaryCards from '@/components/dashboard/summary-cards';
import AssetTable from '@/components/dashboard/asset-table';
import PortfolioCompositionChart from '@/components/dashboard/portfolio-composition-chart';
import PortfolioEvolutionChart from '@/components/dashboard/portfolio-evolution-chart';
import SmartIndicators from '@/components/dashboard/smart-indicators';
import EntradasSaidasChart from '@/components/dashboard/entradas-saidas-chart';
import LiquidezGauge from '@/components/dashboard/liquidez-gauge';
import { useCallback, useEffect, useMemo, useState } from 'react';
import ClientOnly from '@/components/client-only';
import { useDashboard } from './layout';
import { Skeleton } from '@/components/ui/skeleton';
import { Carousel, CarouselApi, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

function DashboardPage() {
  const { metrics, loading } = useDashboard();
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!api) return;
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  const assetCategoriesForTable = useMemo(() => {
    if (!metrics.distribution || !metrics.distribution.categories) return [];
    return Object.entries(metrics.distribution.categories).map(([name, value]) => ({
      name,
      value,
      percentage: metrics.totalPatrimonial > 0 ? (value / metrics.totalPatrimonial) * 100 : 0,
      iconName: 'Box',
      variation: 0
    }));
  }, [metrics.distribution, metrics.totalPatrimonial]);

  const handleDotClick = useCallback((index: number) => {
    api?.scrollTo(index);
  }, [api]);

  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">
          Dashboard 4D
        </h2>
      </div>

      {loading ? (
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-[105px] w-full" />)}
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Skeleton className="col-span-full lg:col-span-4 h-[350px]" />
            <Skeleton className="col-span-full lg:col-span-3 h-[350px]" />
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-4">
            <Skeleton className="xl:col-span-2 h-[260px]" />
            <Skeleton className="h-[260px]" />
            <Skeleton className="h-[260px]" />
          </div>
          <Skeleton className="h-[300px] w-full" />
        </div>
      ) : (
        <Carousel setApi={setApi} className="w-full space-y-4">
          <CarouselContent>
            <CarouselItem>
              <SummaryCards metrics={metrics} />
            </CarouselItem>
            <CarouselItem>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 mt-4">
                <div className="col-span-full lg:col-span-4 rounded-xl border bg-card text-card-foreground shadow transition-all hover:scale-[1.01] hover:shadow-lg">
                  <PortfolioEvolutionChart data={metrics.lucroHistory} />
                </div>
                <div className="col-span-full lg:col-span-3 rounded-xl border bg-card text-card-foreground shadow transition-all hover:scale-[1.01] hover:shadow-lg">
                  <PortfolioCompositionChart data={metrics.distribution} totalValue={metrics.totalPatrimonial} />
                </div>
              </div>
            </CarouselItem>
            <CarouselItem>
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-4 mt-4">
                    <div className="xl:col-span-2 rounded-xl border bg-card text-card-foreground shadow transition-all hover:scale-[1.01] hover:shadow-lg">
                    <EntradasSaidasChart data={{entradas: metrics.totalEntradas, saidas: metrics.totalSaidas}} />
                    </div>
                    <div className="rounded-xl border bg-card text-card-foreground shadow transition-all hover:scale-[1.01] hover:shadow-lg">
                    <LiquidezGauge value={metrics.liquidezPatrimonial} />
                    </div>
                    <div className="rounded-xl border bg-card text-card-foreground shadow transition-all hover:scale-[1.01] hover:shadow-lg">
                    <SmartIndicators metrics={metrics} />
                    </div>
                </div>
            </CarouselItem>
            <CarouselItem>
                <div className="grid grid-cols-1 gap-4 mt-4">
                    <AssetTable assets={assetCategoriesForTable} />
                </div>
            </CarouselItem>
          </CarouselContent>
          <CarouselPrevious className="ml-12" />
          <CarouselNext className="mr-12"/>
           <div className="flex justify-center items-center gap-2 pt-2">
            {Array.from({ length: count }).map((_, i) => (
              <button
                key={i}
                onClick={() => handleDotClick(i)}
                className={cn(
                  "h-2 w-2 rounded-full transition-all",
                  i === current - 1 ? "w-4 bg-primary" : "bg-muted"
                )}
                aria-label={`Ir para o slide ${i + 1}`}
              />
            ))}
          </div>
        </Carousel>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <ClientOnly>
      <DashboardPage />
    </ClientOnly>
  );
}
