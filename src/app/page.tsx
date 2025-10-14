
"use client";

import {
  LayoutDashboard,
  Settings,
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
import { useMemo } from 'react';
import { usePortfolioStore } from '@/hooks/use-portfolio-store';
import ClientOnly from '@/components/client-only';

export default function Home() {
  const { assets, initialHistory } = usePortfolioStore();

  const portfolioData = useMemo(() => {
    const total = assets.reduce((sum, asset) => sum + asset.value, 0);
    const categorias = assets.reduce((acc, asset) => {
      const key = asset.category; // Using the original category name
      if (!acc[key]) {
        acc[key] = 0;
      }
      acc[key] += asset.value;
      return acc;
    }, {} as Record<string, number>);

    // Find the latest history entry to determine monthly change
    const startOfMonthValue = initialHistory.length > 0 ? initialHistory[initialHistory.length - 1].value : total;
    const monthlyProfit = total - startOfMonthValue;
    const monthlyChange = startOfMonthValue > 0 ? (monthlyProfit / startOfMonthValue) * 100 : 0;
  
    return {
      assets,
      total,
      monthlyChange: monthlyChange,
      monthlyProfit: monthlyProfit,
      lucroAcumulado: 52100, // This will need to be calculated dynamically later
      categorias,
      historico: initialHistory.map(h => ({ date: h.date, value: h.value }))
    };
  }, [assets, initialHistory]);

  const { total, monthlyChange, monthlyProfit, lucroAcumulado, historico } = portfolioData;

  const assetCategories = useMemo(() => {
    if (!total) return [];
    return [
      { name: 'Ações', iconName: 'Activity', value: portfolioData.categorias['Ações'] || 0, variation: 8.1 },
      { name: 'Cripto', iconName: 'Wallet', value: portfolioData.categorias['Cripto'] || 0, variation: 3.5 },
      { name: 'Imóveis', iconName: 'Landmark', value: portfolioData.categorias['Imóveis'] || 0, variation: 0.2 },
      { name: 'Caixa', iconName: 'Banknote', value: portfolioData.categorias['Caixa'] || 0, variation: 0.0 },
      { name: 'Produtos', iconName: 'Box', value: portfolioData.categorias['Produtos'] || 0, variation: -2.0 },
      { name: 'Infoprodutos', iconName: 'BookOpen', value: portfolioData.categorias['Infoprodutos'] || 0, variation: 12.0 },
    ].map(cat => ({...cat, name: cat.name, value: cat.value, percentage: total > 0 ? (cat.value / total) * 100 : 0}));
  }, [total, portfolioData.categorias]);


  return (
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
        <SidebarFooter className="p-2">
            {/* AI Insights Removed */}
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <ClientOnly>
          <DashboardHeader totalValue={total} monthlyChange={monthlyChange} />
          <main className="flex-1 space-y-4 p-4 pt-6 md:p-8">
            <SummaryCards 
              totalValue={total} 
              monthlyChange={monthlyChange} 
              monthlyProfit={monthlyProfit} 
              accumulatedProfit={lucroAcumulado} 
            />

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
              <div className="col-span-full lg:col-span-4 rounded-xl border bg-card text-card-foreground shadow transition-all hover:scale-[1.01] hover:shadow-lg">
                <PortfolioEvolutionChart data={historico} />
              </div>
              <div className="col-span-full lg:col-span-3 rounded-xl border bg-card text-card-foreground shadow transition-all hover:scale-[1.01] hover:shadow-lg">
                <PortfolioCompositionChart data={assetCategories} totalValue={total} />
              </div>
            </div>
            
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
              <SmartIndicators portfolio={portfolioData} />
            </div>

            <div className="grid grid-cols-1 gap-4">
              <AssetTable assets={assetCategories} />
            </div>

            <div className="flex justify-end">
              <Button>Gerar Relatório (PDF/CSV)</Button>
            </div>
          </main>
        </ClientOnly>
      </SidebarInset>
    </SidebarProvider>
  );
}
