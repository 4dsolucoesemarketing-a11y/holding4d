"use client";

import SummaryCards from '@/components/dashboard/summary-cards';
import AssetTable from '@/components/dashboard/asset-table';
import PortfolioCompositionChart from '@/components/dashboard/portfolio-composition-chart';
import PortfolioEvolutionChart from '@/components/dashboard/portfolio-evolution-chart';
import SmartIndicators from '@/components/dashboard/smart-indicators';
import EntradasSaidasChart from '@/components/dashboard/entradas-saidas-chart';
import LiquidezGauge from '@/components/dashboard/liquidez-gauge';
import { useMemo } from 'react';
import { usePatrimonio } from '@/hooks/use-patrimonio';
import ClientOnly from '@/components/client-only';
import { DashboardContext } from './layout';
import DashboardHeader from '@/components/dashboard/header';
import { usePathname } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';

function Dashboard() {
  const { metrics, loading, forceRecalculate } = usePatrimonio();
  const pathname = usePathname();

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

  return (
    <DashboardContext.Provider value={{ metrics, loading, forceRecalculate, entradas: null, saidas: null, ativos: null }}>
        <DashboardHeader totalValue={metrics.totalPatrimonial} monthlyChange={metrics.rentabilidadeMensal} />
        <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold tracking-tight text-foreground">
                    {pathname === '/' ? 'Dashboard 4D' : 'Configurações'}
                </h2>
                {loading && (
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Skeleton className="h-4 w-4 animate-spin rounded-full" />
                        <span>Calculando...</span>
                    </div>
                )}
            </div>

            {loading && metrics.totalPatrimonial === 0 ? (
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
            <>
                <SummaryCards metrics={metrics} />

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                    <div className="col-span-full lg:col-span-4 rounded-xl border bg-card text-card-foreground shadow transition-all hover:scale-[1.01] hover:shadow-lg">
                    <PortfolioEvolutionChart data={metrics.lucroHistory} />
                    </div>
                    <div className="col-span-full lg:col-span-3 rounded-xl border bg-card text-card-foreground shadow transition-all hover:scale-[1.01] hover:shadow-lg">
                    <PortfolioCompositionChart data={metrics.distribution} totalValue={metrics.totalPatrimonial} />
                    </div>
                </div>
                
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-4">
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

                <div className="grid grid-cols-1 gap-4">
                    <AssetTable assets={assetCategoriesForTable} />
                </div>
            </>
            )}
        </div>
    </DashboardContext.Provider>
  );
}


export default function Home() {
  return (
    <ClientOnly>
      <Dashboard />
    </ClientOnly>
  );
}
