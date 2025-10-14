"use client"

import { Pie, PieChart, Cell } from "recharts"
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

type PortfolioCompositionChartProps = {
  data: {
    name: string
    value: number
    percentage: number
  }[],
  totalValue: number;
}

const chartColors = [
    "hsl(var(--chart-1))",
    "hsl(var(--chart-2))",
    "hsl(200, 100%, 50%)",
    "hsl(40, 100%, 50%)",
    "hsl(300, 100%, 50%)",
    "hsl(100, 100%, 50%)"
];


export default function PortfolioCompositionChart({ data, totalValue }: PortfolioCompositionChartProps) {
  const chartConfig = useMemo(() => {
    const config: ChartConfig = {};
    if (!data) return config;
    data.forEach((item, index) => {
        config[item.name] = {
            label: item.name,
            color: chartColors[index % chartColors.length]
        }
    });
    return config;
  }, [data]);

  const chartData = useMemo(() => data?.filter(d => d.value > 0) ?? [], [data]);
  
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
                  formatter={(value, name, props) => {
                    const { payload } = props;
                    return (
                      <div className="flex flex-col gap-1">
                        <span className="font-semibold">{name}</span>
                        <span className="text-muted-foreground">{formatCurrency(value as number)} ({payload.percentage.toFixed(1)}%)</span>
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
            <text
              x="50%"
              y="50%"
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-foreground text-xl font-bold"
            >
              {formatCurrency(totalValue)}
            </text>
            <text
              x="50%"
              y="50%"
              textAnchor="middle"
              dominantBaseline="middle"
              dy="20"
              className="fill-muted-foreground text-sm"
            >
              Total
            </text>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </>
  )
}
