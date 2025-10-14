
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Target, Shield, Percent } from 'lucide-react';
import type { PatrimonioMetrics } from '@/hooks/use-patrimonio';

export default function SmartIndicators({ metrics }: { metrics: PatrimonioMetrics }) {

  const indicators = [
    {
      title: 'Margem de Lucro',
      value: `${metrics.margemLucro.toFixed(1)}%`,
      icon: Percent,
      description: 'Eficiência operacional',
      glowColor: 'hsl(var(--chart-1))',
      meta: '> 50%'
    },
    {
      title: 'Diversificação',
      value: `${metrics.distribution.maxCategoryPercentage.toFixed(1)}%`,
      icon: Target,
      description: `Maior categoria: ${metrics.distribution.maxCategoryName}`,
      glowColor: 'hsl(var(--chart-3))',
      meta: '< 50%'
    },
    {
      title: 'Caixa Livre',
      value: `${(metrics.caixa / metrics.totalPatrimonial * 100).toFixed(1)}%`,
      icon: Shield,
      description: 'Reserva de segurança',
      glowColor: 'hsl(var(--chart-4))',
      meta: '≥ 10%'
    },
  ];

  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <CardTitle>Métricas-Chave 4D</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col justify-around flex-grow gap-4">
        {indicators.map((indicator) => {
          const Icon = indicator.icon;
          return (
            <div key={indicator.title} className="group relative flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 transition-colors">
               <div className="flex items-center gap-3">
                 <Icon className="h-6 w-6 text-primary" />
                 <div>
                   <p className="text-sm font-semibold">{indicator.title}</p>
                   <p className="text-xs text-muted-foreground">{indicator.description}</p>
                 </div>
               </div>
               <div className="text-right">
                  <p className="text-lg font-bold">{indicator.value}</p>
                  <p className="text-xs text-muted-foreground">Meta: {indicator.meta}</p>
               </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
