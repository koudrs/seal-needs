"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { TimeSeries } from "@/lib/types";

interface DriversChartProps {
  timeSeries: TimeSeries;
}

export function DriversChart({ timeSeries }: DriversChartProps) {
  const data = timeSeries.labels.map((label, index) => ({
    name: label.replace(" 2025", "").replace(" 2026", " '26"),
    drivers: timeSeries.drivers[index],
    trips: timeSeries.trips[index],
    guides: timeSeries.guides[index],
  }));

  return (
    <Card className="col-span-3 bg-white">
      <CardHeader>
        <CardTitle>Operaciones y Personal</CardTitle>
        <CardDescription>
          Drivers, viajes y guías procesadas por mes
        </CardDescription>
      </CardHeader>
      <CardContent className="h-75">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 12 }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              yAxisId="left"
              tick={{ fontSize: 12 }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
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
                const labels: Record<string, string> = {
                  drivers: "Drivers",
                  trips: "Viajes",
                  guides: "Guías",
                };
                return [new Intl.NumberFormat("es-PA").format(value), labels[name] || name];
              }}
            />
            <Legend />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="drivers"
              stroke="#f59e0b"
              strokeWidth={2}
              dot={{ fill: "#f59e0b" }}
              name="Drivers"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="trips"
              stroke="#8b5cf6"
              strokeWidth={2}
              dot={{ fill: "#8b5cf6" }}
              name="Viajes"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="guides"
              stroke="#06b6d4"
              strokeWidth={2}
              dot={{ fill: "#06b6d4" }}
              name="Guías"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
