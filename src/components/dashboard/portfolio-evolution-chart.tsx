
"use client"

import { Area, AreaChart, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts"
import { useMemo } from "react"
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

type PortfolioEvolutionChartProps = {
  data: {
    date: string
    value: number
  }[]
}

const chartConfig = {
  value: {
    label: "Lucro",
  },
} satisfies ChartConfig

export default function PortfolioEvolutionChart({ data }: PortfolioEvolutionChartProps) {
  const isPositive = useMemo(() => {
    if (!data || data.length < 2) return true;
    const firstValue = data[0].value;
    const lastValue = data[data.length - 1].value;
    return lastValue >= firstValue;
  }, [data]);

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  return (
    <>
      <CardHeader>
        <CardTitle>Evolução do Lucro Mensal</CardTitle>
        <CardDescription>Últimos 12 meses</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <AreaChart
            accessibilityLayer
            data={data}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => {
                const date = new Date(value);
                return date.toLocaleDateString("pt-BR", {
                  month: "short",
                }).slice(0, 3);
              }}
            />
             <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => formatCurrency(value as number).replace('R$', '')}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  indicator="dot"
                  formatter={(value) => formatCurrency(value as number)}
                />
              }
            />
            <defs>
                <linearGradient id="fillPositive" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="hsl(var(--neon-green))" stopOpacity={0.1} />
                </linearGradient>
                 <linearGradient id="fillNegative" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="hsl(var(--neon-red))" stopOpacity={0.1} />
                </linearGradient>
            </defs>
            <Area
              dataKey="value"
              type="natural"
              fill={isPositive ? "url(#fillPositive)" : "url(#fillNegative)"}
              stroke={isPositive ? "hsl(var(--neon-green))" : "hsl(var(--neon-red))"}
              stackId="a"
              name="Lucro"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </>
  )
}
