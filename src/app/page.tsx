"use client";

import {
  Activity,
  Banknote,
  BookOpen,
  Box,
  Landmark,
  LayoutDashboard,
  Settings,
  Wallet,
} from 'lucide-react';
import { portfolioData } from '@/lib/data';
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
import AiInsights from '@/components/dashboard/ai-insights';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import Link from 'next/link';

export default function Home() {
  const { total, variacaoMensal, lucroAcumulado, categorias, historico } = portfolioData;

  const assetCategories = [
    { name: 'Ações (Nomad)', icon: Activity, value: categorias.acoes, percentage: (categorias.acoes / total) * 100, variation: 8.1 },
    { name: 'Criptomoedas', icon: Wallet, value: categorias.cripto, percentage: (categorias.cripto / total) * 100, variation: 3.5 },
    { name: 'Imóveis', icon: Landmark, value: categorias.imoveis, percentage: (categorias.imoveis / total) * 100, variation: 0.2 },
    { name: 'Caixa / Reserva', icon: Banknote, value: categorias.caixa, percentage: (categorias.caixa / total) * 100, variation: 0.0 },
    { name: 'Estoque (Touchik)', icon: Box, value: categorias.produtos, percentage: (categorias.produtos / total) * 100, variation: -2.0 },
    { name: 'Infoprodutos 4D', icon: BookOpen, value: categorias.infoprodutos, percentage: (categorias.infoprodutos / total) * 100, variation: 12.0 },
  ];

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" side="left">
        <SidebarHeader className="items-center justify-center text-lg font-semibold tracking-tighter text-primary group-data-[collapsible=icon]:hidden">
          4D:PULSE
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
            <AiInsights />
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <DashboardHeader totalValue={total} monthlyChange={variacaoMensal} />
        <main className="flex-1 space-y-4 p-4 pt-6 md:p-8">
          <SummaryCards totalValue={total} monthlyChange={variacaoMensal} accumulatedProfit={lucroAcumulado} />

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <div className="col-span-full lg:col-span-4 rounded-xl border bg-card text-card-foreground shadow transition-all hover:scale-105 hover:shadow-lg">
              <PortfolioEvolutionChart data={historico} />
            </div>
            <div className="col-span-full lg:col-span-3 rounded-xl border bg-card text-card-foreground shadow transition-all hover:scale-105 hover:shadow-lg">
              <PortfolioCompositionChart data={assetCategories} />
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
             <SmartIndicators portfolio={portfolioData} />
          </div>

          <div className="grid grid-cols-1 gap-4">
            <AssetTable assets={assetCategories} />
          </div>

          <div className="flex justify-end">
            <Button>Gerar Relatório (PDF/CSV)</Button>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
