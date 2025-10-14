"use client"

import { Pie, PieChart, Cell, Legend } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { useMemo } from "react";
import { PatrimonioMetrics } from "@/hooks/use-patrimonio";

type PortfolioCompositionChartProps = {
  data: PatrimonioMetrics['distribution'];
  totalValue: number;
}

const chartColors = [
    "hsl(var(--chart-1))",
    "hsl(var(--chart-2))",
    "hsl(var(--chart-3))",
    "hsl(var(--chart-4))",
    "hsl(var(--chart-5))",
    "hsl(200, 100%, 50%)",
];

export default function PortfolioCompositionChart({ data, totalValue }: PortfolioCompositionChartProps) {
  const chartData = useMemo(() => {
    return Object.entries(data.categories)
      .map(([name, value]) => ({ name, value }))
      .filter(item => item.value > 0);
  }, [data]);
  
  const chartConfig = useMemo(() => {
    const config: ChartConfig = {};
    if (!chartData) return config;
    chartData.forEach((item, index) => {
        config[item.name] = {
            label: item.name,
            color: chartColors[index % chartColors.length]
        }
    });
    return config;
  }, [chartData]);
  
  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  return (
    <>
      <CardHeader>
        <CardTitle>Composição Patrimonial</CardTitle>
        <CardDescription>Distribuição de ativos por categoria</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[300px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent 
                  formatter={(value, name) => {
                    const percentage = totalValue > 0 ? ((value as number) / totalValue) * 100 : 0;
                    return (
                      <div className="flex flex-col gap-1">
                        <span className="font-semibold">{name}</span>
                        <span className="text-muted-foreground">{formatCurrency(value as number)} ({percentage.toFixed(1)}%)</span>
                      </div>
                    )
                  }}
                  hideLabel 
                />
              }
            />
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius="65%"
              strokeWidth={5}
              labelLine={false}
              label={false}
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={chartColors[index % chartColors.length]}
                  className="transition-opacity duration-300 hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                />
              ))}
            </Pie>
             <Legend
              content={({ payload }) => {
                return (
                  <ul className="flex flex-wrap gap-x-4 gap-y-1 justify-center text-xs text-muted-foreground">
                    {payload?.map((entry, index) => (
                      <li key={`item-${index}`} className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
                        {entry.value}
                      </li>
                    ))}
                  </ul>
                )
              }}
              verticalAlign="bottom"
              wrapperStyle={{paddingBottom: "1rem"}}
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </>
  )
}
