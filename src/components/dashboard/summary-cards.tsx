
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, TrendingUp, Wallet } from 'lucide-react';
import { cn } from '@/lib/utils';
import { usePortfolioStore } from '@/hooks/use-portfolio-store';

type SummaryCardsProps = {
  totalValue: number;
  monthlyChange: number;
  accumulatedProfit: number;
};

export default function SummaryCards({ totalValue, monthlyChange, accumulatedProfit }: SummaryCardsProps) {
  const { monthlySalary } = usePortfolioStore();
  const formatCurrency = (value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  const isPositive = monthlyChange >= 0;

  return (
    <div className="grid gap-4 md:grid-cols-4">
      <Card className="transition-all hover:scale-105 hover:shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Patrimônio Total</CardTitle>
          <Wallet className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold break-words">{formatCurrency(totalValue)}</div>
          <p className="text-xs text-muted-foreground break-words">Lucro acumulado: {formatCurrency(accumulatedProfit)}</p>
        </CardContent>
      </Card>
      <Card className="transition-all hover:scale-105 hover:shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Renda Mensal</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold break-words">{formatCurrency(monthlySalary)}</div>
          <p className="text-xs text-muted-foreground break-words">Sua renda principal declarada</p>
        </CardContent>
      </Card>
      <Card className="transition-all hover:scale-105 hover:shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Variação Mensal</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div
            className={cn(
              'text-2xl font-bold break-words',
              isPositive ? 'text-[hsl(var(--neon-green))]' : 'text-[hsl(var(--neon-red))]'
            )}
            style={{ textShadow: `0 0 8px ${isPositive ? 'hsl(var(--neon-green))' : 'hsl(var(--neon-red))'}` }}
          >
            {isPositive ? '+' : ''}
            {monthlyChange.toFixed(2)}%
          </div>
          <p className="text-xs text-muted-foreground">Em relação ao mês anterior</p>
        </CardContent>
      </Card>
      <Card className="transition-all hover:scale-105 hover:shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Lucro do Mês</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div
            className={cn(
              'text-2xl font-bold break-words',
              isPositive ? 'text-[hsl(var(--neon-green))]' : 'text-[hsl(var(--neon-red))]'
            )}
            style={{ textShadow: `0 0 8px ${isPositive ? 'hsl(var(--neon-green))' : 'hsl(var(--neon-red))'}` }}
          >
            {formatCurrency(totalValue * (monthlyChange/100))}
          </div>
          <p className="text-xs text-muted-foreground">Estimativa baseada na variação</p>
        </CardContent>
      </Card>
    </div>
  );
}
