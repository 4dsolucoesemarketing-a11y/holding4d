"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend } from "recharts"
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
  ChartTooltipContent,
} from "@/components/ui/chart"

type ChartData = {
  entradas: number;
  saidas: number;
};

const chartConfig = {
  entradas: {
    label: "Entradas",
    color: "hsl(var(--neon-green))",
  },
  saidas: {
    label: "Saídas",
    color: "hsl(var(--neon-red))",
  },
} satisfies ChartConfig

export default function EntradasSaidasChart({ data }: { data: ChartData }) {
    const chartData = [{ name: 'Mês Atual', ...data }];
    const formatCurrency = (value: number) =>
        new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  return (
    <>
      <CardHeader>
        <CardTitle>Entradas vs. Saídas</CardTitle>
        <CardDescription>Comparativo do fluxo de caixa do mês</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[200px] w-full">
          <BarChart accessibilityLayer data={chartData} layout="vertical">
            <CartesianGrid horizontal={false} />
            <YAxis
              dataKey="name"
              type="category"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
            />
            <XAxis dataKey="value" type="number" hide />
            <Tooltip cursor={false} content={<ChartTooltipContent formatter={(value) => formatCurrency(value as number)} indicator="line" />} />
            <Legend />
            <Bar dataKey="entradas" fill="var(--color-entradas)" radius={5} />
            <Bar dataKey="saidas" fill="var(--color-saidas)" radius={5} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </>
  )
}
