"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Settings,
} from "lucide-react";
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
} from "@/components/ui/sidebar";
import AiInsights from "@/components/dashboard/ai-insights";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" side="left">
        <SidebarHeader className="items-center justify-center text-lg font-semibold tracking-tighter text-primary group-data-[collapsible=icon]:hidden">
          4D:PULSE
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Dashboard">
                  <Link href="/">
                    <LayoutDashboard />
                    <span>Dashboard</span>
                  </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive tooltip="Configurações">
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
        <main className="flex-1 space-y-4 p-4 pt-6 md:p-8">
          <Card>
            <CardHeader>
              <CardTitle>Configurações</CardTitle>
              <CardDescription>
                Gerencie as configurações da sua conta e do aplicativo.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>Página de configurações em construção.</p>
              <Link href="/">
                <Button variant="link" className="px-0">Voltar para o Dashboard</Button>
              </Link>
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
