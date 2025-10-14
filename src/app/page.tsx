
"use client";

import {
  LayoutDashboard,
  Settings,
  RefreshCw
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarFooter,
} from '@/components/ui/sidebar';
import DashboardHeader from '@/components/dashboard/header';
import SummaryCards from '@/components/dashboard/summary-cards';
import AssetTable from '@/components/dashboard/asset-table';
import PortfolioCompositionChart from '@/components/dashboard/portfolio-composition-chart';
import PortfolioEvolutionChart from '@/components/dashboard/portfolio-evolution-chart';
import SmartIndicators from '@/components/dashboard/smart-indicators';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import ClientOnly from '@/components/client-only';
import { usePatrimonio } from '@/hooks/use-patrimonio';
import EntradasSaidasChart from '@/components/dashboard/entradas-saidas-chart';
import LiquidezGauge from '@/components/dashboard/liquidez-gauge';
import LancamentoRapido from '@/components/dashboard/lancamento-rapido';
import { useMemo } from 'react';

export default function Home() {
  const { metrics, loading, forceRecalculate } = usePatrimonio();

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
    <ClientOnly>
      <SidebarProvider>
        <Sidebar collapsible="icon" side="left">
          <SidebarHeader className="items-center justify-center text-lg font-semibold tracking-tighter text-primary group-data-[collapsible=icon]:hidden">
            HOLDING 4D
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive tooltip="Dashboard">
                  <Link href="/">
                    <LayoutDashboard />
                    <span>Dashboard</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Configurações">
                  <Link href="/settings">
                    <Settings />
                    <span>Configurações</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter className="p-2 group-data-[collapsible=icon]:hidden">
              <LancamentoRapido />
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
            <DashboardHeader totalValue={metrics.totalPatrimonial} monthlyChange={metrics.rentabilidadeMensal} />
            <main className="flex-1 space-y-4 p-4 pt-6 md:p-8">
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold tracking-tight text-foreground">Dashboard 4D</h2>
                <Button onClick={forceRecalculate} disabled={loading}>
                  <RefreshCw className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                  {loading ? 'Calculando...' : 'Recalcular Patrimônio'}
                </Button>
              </div>
              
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

            </main>
        </SidebarInset>
      </SidebarProvider>
    </ClientOnly>
  );
}
