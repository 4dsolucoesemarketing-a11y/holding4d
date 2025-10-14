
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, TrendingUp, Wallet, ArrowUp, ArrowDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { usePortfolioStore } from '@/hooks/use-portfolio-store';
import { useMemo } from 'react';

type SummaryCardsProps = {
  accumulatedProfit: number;
};

export default function SummaryCards({ accumulatedProfit }: SummaryCardsProps) {
  const { assets, monthlySalary, initialHistory } = usePortfolioStore();

  const { totalValue, monthlyChange, monthlyProfit } = useMemo(() => {
    const total = assets.reduce((sum, asset) => sum + asset.value, 0);

    // Calculate monthly change and profit from history
    const lastMonthValue = initialHistory[initialHistory.length - 1]?.value || 0;
    const secondLastMonthValue = initialHistory[initialHistory.length - 2]?.value || 0;

    const profit = lastMonthValue - secondLastMonthValue;
    const change = secondLastMonthValue > 0 ? (profit / secondLastMonthValue) * 100 : 0;
    
    return {
      totalValue: total,
      monthlyChange: change,
      monthlyProfit: profit,
    };
  }, [assets, initialHistory]);

  const formatCurrency = (value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  const isPositive = monthlyChange >= 0;

  const summaryData = [
    {
      title: 'Patrimônio Total',
      value: formatCurrency(totalValue),
      icon: Wallet,
      description: `Lucro acumulado: ${formatCurrency(accumulatedProfit)}`,
      glowColor: 'hsl(var(--primary))'
    },
    {
      title: 'Renda Mensal',
      value: formatCurrency(monthlySalary),
      icon: DollarSign,
      description: 'Sua renda principal declarada',
      glowColor: 'hsl(var(--chart-4))'
    },
    {
      title: 'Variação Mensal',
      value: `${isPositive ? '+' : ''}${monthlyChange.toFixed(2)}%`,
      icon: isPositive ? ArrowUp : ArrowDown,
      description: 'Em relação ao mês anterior',
      isPercentage: true,
      isPositive: isPositive,
      glowColor: isPositive ? 'hsl(var(--neon-green))' : 'hsl(var(--neon-red))'
    },
    {
      title: 'Lucro do Mês',
      value: formatCurrency(monthlyProfit),
      icon: TrendingUp,
      description: 'Baseado na variação patrimonial',
      isCurrency: true,
      isPositive: isPositive,
      glowColor: isPositive ? 'hsl(var(--neon-green))' : 'hsl(var(--neon-red))'
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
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
            <p className="text-xs text-muted-foreground break-words">{item.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
