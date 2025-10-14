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
} from "@/components/ui/chart"
import { useMemo } from "react";

type LiquidezGaugeProps = {
  value: number; // 0 to 100
}

const chartConfig = {
  liquidez: {
    label: "Liquidez",
  },
} satisfies ChartConfig

const GAUGE_COLORS = {
    low: "hsl(var(--neon-red))",
    medium: "hsl(var(--chart-4))",
    high: "hsl(var(--neon-green))"
}

export default function LiquidezGauge({ value }: LiquidezGaugeProps) {
  const chartData = useMemo(() => [
      { name: 'liquidez', value: value, fill: 'url(#fillLiquidez)' },
      { name: 'restante', value: 100 - value, fill: 'hsl(var(--muted))' }
  ], [value]);

  const color = value < 15 ? GAUGE_COLORS.low : value < 30 ? GAUGE_COLORS.medium : GAUGE_COLORS.high;

  return (
    <>
      <CardHeader>
        <CardTitle>Liquidez Patrimonial</CardTitle>
        <CardDescription>Meta Ideal: &gt; 30%</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0 flex items-center justify-center">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[200px]"
        >
          <PieChart startAngle={180} endAngle={0} innerRadius="70%" outerRadius="100%">
            <defs>
                 <linearGradient id="fillLiquidez" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={color} stopOpacity={0.8} />
                    <stop offset="95%" stopColor={color} stopOpacity={0.2} />
                </linearGradient>
            </defs>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              stroke="none"
            >
            </Pie>
             <text
              x="50%"
              y="70%"
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-foreground text-3xl font-bold"
              style={{fill: color}}
            >
              {value.toFixed(1)}%
            </text>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </>
  )
}
