
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Droplets, Target, Shield, Gauge } from 'lucide-react';
import { usePortfolioStore } from '@/hooks/use-portfolio-store';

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

  const roiMensal = portfolio.total > 0 ? (portfolio.total * (portfolio.variacaoMensal / 100)) / portfolio.total * 100 : 0;
  const liquidez = totalValue > 0 ? (cashValue / totalValue) * 100 : 0;
  // Dummy volatility for risk calculation
  const volatilidadeMedia = 0.8; 
  const riscoFinanceiro = Math.abs(portfolio.variacaoMensal) * volatilidadeMedia;


  const indicators = [
    {
      title: 'ROI Mensal',
      value: `${roiMensal.toFixed(2)}%`,
      icon: Gauge,
      description: 'Rentabilidade geral',
    },
    {
      title: 'Liquidez Patrimonial',
      value: `${liquidez.toFixed(2)}%`,
      icon: Droplets,
      description: 'Acesso rápido a capital',
    },
    {
      title: 'Alocação Ideal 4D',
      value: '40/30/20/10',
      icon: Target,
      description: 'Invest/Cresc/Liq/Risco',
    },
    {
      title: 'Risco Financeiro',
      value: `${riscoFinanceiro.toFixed(2)}`,
      icon: Shield,
      description: 'Exposição à volatilidade',
    },
  ];

  return (
    <>
      {indicators.map((indicator) => {
        const Icon = indicator.icon;
        return (
          <Card key={indicator.title} className="transition-all hover:scale-105 hover:shadow-lg">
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
