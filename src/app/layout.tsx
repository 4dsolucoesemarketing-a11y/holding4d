"use client";

import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { FirebaseClientProvider } from '@/firebase/client-provider';
import {
  LayoutDashboard,
  Settings,
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarFooter,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { FirestoreAtivo, FirestoreEntrada, FirestoreSaida } from '@/lib/data';
import { createContext, useContext } from 'react';
import type { PatrimonioMetrics } from '@/hooks/use-patrimonio';
import DashboardHeader from '@/components/dashboard/header';
import { usePatrimonio } from '@/hooks/use-patrimonio';
import SidebarResumoMensal from '@/components/dashboard/sidebar-resumo-mensal';

type DashboardContextType = {
    metrics: PatrimonioMetrics;
    loading: boolean;
    forceRecalculate: () => void;
    entradas: FirestoreEntrada[] | null;
    saidas: FirestoreSaida[] | null;
    ativos: FirestoreAtivo[] | null;
}

export const DashboardContext = createContext<DashboardContextType | null>(null);

export function useDashboard() {
    const context = useContext(DashboardContext);
    if (!context) {
        throw new Error("useDashboard must be used within a DashboardProvider");
    }
    return context;
}

function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { metrics, loading, forceRecalculate, entradas, saidas, ativos } = usePatrimonio();
  
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" side="left">
        <SidebarHeader className="items-center justify-center text-lg font-semibold tracking-tighter text-primary group-data-[collapsible=icon]:hidden">
          HOLDING 4D
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname === '/'} tooltip="Dashboard">
                <Link href="/">
                  <LayoutDashboard />
                  <span>Dashboard</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname === '/settings'} tooltip="Configurações">
                <Link href="/settings">
                  <Settings />
                  <span>Configurações</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="p-2 group-data-[collapsible=icon]:hidden">
            <SidebarResumoMensal totalEntradas={metrics.totalEntradas} totalSaidas={metrics.totalSaidas} />
        </SidebarFooter>
      </Sidebar>
      <main className="flex-1 flex flex-col">
        <DashboardContext.Provider value={{ metrics, loading, forceRecalculate, entradas, saidas, ativos }}>
           <DashboardHeader totalValue={metrics.totalPatrimonial} monthlyChange={metrics.rentabilidadeMensal} loading={loading} />
           {children}
        </DashboardContext.Provider>
      </main>
    </SidebarProvider>
  );
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <title>HOLDING 4D</title>
        <meta name="description" content="Seu terminal financeiro pessoal." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <FirebaseClientProvider>
            <DashboardLayout>{children}</DashboardLayout>
        </FirebaseClientProvider>
        <Toaster />
      </body>
    </html>
  );
}
