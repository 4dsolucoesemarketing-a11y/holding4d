
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Droplets, Target, Shield, Gauge } from 'lucide-react';
import { usePortfolioStore } from '@/hooks/use-portfolio-store';
import { cn } from '@/lib/utils';

type SmartIndicatorsProps = {
  portfolio: {
    total: number;
    variacaoMensal: number;
    lucroAcumulado: number;
    categorias: {
      [key: string]: number;
    };
  };
};

export default function SmartIndicators({ portfolio }: SmartIndicatorsProps) {
  const { assets } = usePortfolioStore();

  const totalValue = assets.reduce((sum, asset) => sum + asset.value, 0);
  const cashValue = assets.find(asset => asset.category === 'Caixa')?.value || 0;

  // More realistic ROI calculation: (current profit / total investment). Here, we use total value as a proxy for investment.
  const monthlyProfit = totalValue * (portfolio.variacaoMensal / 100);
  const roiMensal = totalValue > 0 ? (monthlyProfit / (totalValue - monthlyProfit)) * 100 : 0;
  
  const liquidez = totalValue > 0 ? (cashValue / totalValue) * 100 : 0;

  // Dummy volatility for risk calculation - using absolute monthly change
  const volatilidadeMedia = 0.8;
  const riscoFinanceiro = Math.abs(portfolio.variacaoMensal) * volatilidadeMedia;


  const indicators = [
    {
      title: 'ROI Mensal',
      value: `${roiMensal.toFixed(2)}%`,
      icon: Gauge,
      description: 'Rentabilidade geral',
      glowColor: 'hsl(var(--chart-1))'
    },
    {
      title: 'Liquidez Patrimonial',
      value: `${liquidez.toFixed(2)}%`,
      icon: Droplets,
      description: 'Acesso rápido a capital',
      glowColor: 'hsl(var(--chart-2))'
    },
    {
      title: 'Alocação Ideal 4D',
      value: '40/30/20/10',
      icon: Target,
      description: 'Invest/Cresc/Liq/Risco',
      glowColor: 'hsl(var(--chart-3))'
    },
    {
      title: 'Risco Financeiro',
      value: `${riscoFinanceiro.toFixed(2)}`,
      icon: Shield,
      description: 'Exposição à volatilidade',
      glowColor: 'hsl(var(--chart-4))'
    },
  ];

  return (
    <>
      {indicators.map((indicator) => {
        const Icon = indicator.icon;
        return (
          <Card
            key={indicator.title}
            className="group relative overflow-hidden bg-card/80 backdrop-blur-sm transition-all duration-300 hover:bg-card hover:scale-[1.03] hover:shadow-2xl"
            style={{ '--glow-color': indicator.glowColor } as React.CSSProperties}
          >
            <div className="absolute -top-1 -left-1 h-2 w-1/3 bg-gradient-to-r from-transparent to-[var(--glow-color)] opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:animate-[glow_2s_ease-in-out_infinite]" />
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{indicator.title}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold break-words">{indicator.value}</div>
              <p className="text-xs text-muted-foreground">{indicator.description}</p>
            </CardContent>
          </Card>
        );
      })}
    </>
  );
}
