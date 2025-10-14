
"use client"

import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"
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
    data: string
    valor: number
  }[]
}

const chartConfig = {
  valor: {
    label: "Patrimônio",
  },
} satisfies ChartConfig

export default function PortfolioEvolutionChart({ data }: PortfolioEvolutionChartProps) {
  const isPositive = useMemo(() => {
    if (!data || data.length < 2) return true;
    const firstValue = data[0].valor;
    const lastValue = data[data.length - 1].valor;
    return lastValue >= firstValue;
  }, [data]);

  return (
    <>
      <CardHeader>
        <CardTitle>Evolução Patrimonial</CardTitle>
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
              dataKey="data"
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
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  indicator="dot"
                  formatter={(value) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value as number)}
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
              dataKey="valor"
              type="natural"
              fill={isPositive ? "url(#fillPositive)" : "url(#fillNegative)"}
              stroke={isPositive ? "hsl(var(--neon-green))" : "hsl(var(--neon-red))"}
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </>
  )
}
