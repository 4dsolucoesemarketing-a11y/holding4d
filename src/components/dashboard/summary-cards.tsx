
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, TrendingUp, Wallet, ArrowUp, ArrowDown, Percent, Banknote } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { PatrimonioMetrics } from '@/hooks/use-patrimonio';

export default function SummaryCards({ metrics }: { metrics: PatrimonioMetrics }) {

  const formatCurrency = (value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  const isRentabilidadePositive = metrics.rentabilidadeMensal >= 0;
  const isLucroPositive = metrics.lucroMes >= 0;

  const summaryData = [
    {
      title: 'Patrimônio Total',
      value: formatCurrency(metrics.totalPatrimonial),
      icon: Wallet,
      glowColor: 'hsl(var(--primary))'
    },
    {
      title: 'Lucro do Mês',
      value: formatCurrency(metrics.lucroMes),
      icon: isLucroPositive ? TrendingUp: TrendingUp,
      isCurrency: true,
      isPositive: isLucroPositive,
      glowColor: isLucroPositive ? 'hsl(var(--neon-green))' : 'hsl(var(--neon-red))'
    },
    {
      title: 'Entradas',
      value: formatCurrency(metrics.totalEntradas),
      icon: ArrowUp,
      glowColor: 'hsl(var(--neon-green))'
    },
    {
      title: 'Saídas',
      value: formatCurrency(metrics.totalSaidas),
      icon: ArrowDown,
      glowColor: 'hsl(var(--neon-red))'
    },
    {
      title: 'Caixa',
      value: formatCurrency(metrics.caixa),
      icon: Banknote,
      glowColor: 'hsl(var(--chart-4))'
    },
    {
      title: 'Rentabilidade',
      value: `${isRentabilidadePositive ? '+' : ''}${metrics.rentabilidadeMensal.toFixed(1)}%`,
      icon: Percent,
      isPercentage: true,
      isPositive: isRentabilidadePositive,
      glowColor: isRentabilidadePositive ? 'hsl(var(--neon-green))' : 'hsl(var(--neon-red))'
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {summaryData.map((item, index) => (
        <Card
          key={index}
          className="group relative overflow-hidden bg-card/80 backdrop-blur-sm transition-all duration-300 hover:bg-card hover:scale-[1.03] hover:shadow-2xl"
          style={{ '--glow-color': item.glowColor } as React.CSSProperties}
        >
          <div className="absolute -top-1 -left-1 h-2 w-1/3 bg-gradient-to-r from-transparent to-[var(--glow-color)] opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:animate-[glow_2s_ease-in-out_infinite]" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
            <item.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={cn('text-2xl font-bold break-words', (item.isPercentage || item.isCurrency) && (item.isPositive ? 'text-[hsl(var(--neon-green))]' : 'text-[hsl(var(--neon-red))]'))}>
                {item.value}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
