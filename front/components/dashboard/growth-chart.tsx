"use client";

import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { Growth } from "@/lib/types";

interface GrowthChartProps {
  growth: Growth[];
}

export function GrowthChart({ growth }: GrowthChartProps) {
  const data = growth.slice(1).map((g) => ({
    name: g.month.replace(" 2025", "").replace(" 2026", " '26"),
    growth_pct: g.growth_pct,
    absolute: g.absolute,
  }));

  return (
    <Card className="col-span-4 bg-white">
      <CardHeader>
        <CardTitle>Crecimiento Mensual</CardTitle>
        <CardDescription>
          Tasa de crecimiento mes a mes (% y absoluto)
        </CardDescription>
      </CardHeader>
      <CardContent className="h-75">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 12 }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              yAxisId="left"
              tickFormatter={(v) => `${v}%`}
              tick={{ fontSize: 12 }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              tickFormatter={(v) => {
                if (Math.abs(v) >= 1000) {
                  return `${(v / 1000).toFixed(0)}K`;
                }
                return v.toString();
              }}
              tick={{ fontSize: 12 }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
              }}
              formatter={(value: number, name: string) => {
                if (name === "growth_pct") {
                  return [`${value.toFixed(1)}%`, "Crecimiento %"];
                }
                const sign = value >= 0 ? "+" : "";
                return [
                  `${sign}${new Intl.NumberFormat("es-PA").format(value)}`,
                  "Diferencia",
                ];
              }}
            />
            <ReferenceLine yAxisId="left" y={0} stroke="hsl(var(--muted-foreground))" strokeDasharray="3 3" />
            <Bar yAxisId="right" dataKey="absolute" radius={[4, 4, 0, 0]}>
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.absolute >= 0 ? "#10b981" : "#ef4444"}
                  fillOpacity={0.7}
                />
              ))}
            </Bar>
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="growth_pct"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ fill: "#3b82f6", strokeWidth: 2 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
