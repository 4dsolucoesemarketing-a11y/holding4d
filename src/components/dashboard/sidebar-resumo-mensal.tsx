"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowDown, ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

type SidebarResumoMensalProps = {
    totalEntradas: number;
    totalSaidas: number;
};

export default function SidebarResumoMensal({ totalEntradas, totalSaidas }: SidebarResumoMensalProps) {

    const formatCurrency = (value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

    return (
        <Card className="bg-sidebar-accent border-sidebar-border text-xs">
            <CardHeader className="p-3">
                <CardTitle className="text-sm">Resumo do Mês</CardTitle>
            </CardHeader>
            <CardContent className="p-3 pt-0 space-y-2">
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <ArrowUp className="h-4 w-4 text-[hsl(var(--neon-green))]" />
                        <span className="text-sidebar-foreground/80">Entradas</span>
                    </div>
                    <span className="font-mono font-semibold text-[hsl(var(--neon-green))]">
                        {formatCurrency(totalEntradas)}
                    </span>
                </div>
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <ArrowDown className="h-4 w-4 text-[hsl(var(--neon-red))]" />
                        <span className="text-sidebar-foreground/80">Saídas</span>
                    </div>
                     <span className="font-mono font-semibold text-[hsl(var(--neon-red))]">
                        {formatCurrency(totalSaidas)}
                    </span>
                </div>
            </CardContent>
        </Card>
    );
}
