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
  }[]
}

const chartColors = [
    "hsl(var(--chart-1))",
    "hsl(var(--chart-2))",
    "hsl(200, 100%, 50%)",
    "hsl(40, 100%, 50%)",
    "hsl(300, 100%, 50%)",
    "hsl(100, 100%, 50%)"
];


export default function PortfolioCompositionChart({ data }: PortfolioCompositionChartProps) {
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
              content={<ChartTooltipContent nameKey="name" hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius="60%"
              strokeWidth={5}
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={chartColors[index % chartColors.length]}
                />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </>
  )
}
