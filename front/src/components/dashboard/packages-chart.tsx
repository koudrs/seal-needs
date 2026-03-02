;

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import type { TimeSeries } from "../../lib/types";

interface PackagesChartProps {
  timeSeries: TimeSeries;
}

export function PackagesChart({ timeSeries }: PackagesChartProps) {
  const data = timeSeries.labels.map((label, index) => ({
    name: label.replace(" 2025", "").replace(" 2026", " '26"),
    packages: timeSeries.packages[index],
    kilograms: timeSeries.kilograms[index] / 1000,
  }));

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(0)}K`;
    }
    return num.toString();
  };

  return (
    <Card className="col-span-4 bg-white">
      <CardHeader>
        <CardTitle>Paquetes y Peso por Mes</CardTitle>
        <CardDescription>
          Evolución mensual de entregas (paquetes) y peso (toneladas)
        </CardDescription>
      </CardHeader>
      <CardContent className="h-87.5">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorPackages" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorKg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 12 }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              yAxisId="left"
              tickFormatter={formatNumber}
              tick={{ fontSize: 12 }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              tickFormatter={(v) => `${v}t`}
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
              formatter={(value, name) => {
                const v = value as number;
                if (name === "packages") {
                  return [new Intl.NumberFormat("es-PA").format(v), "Paquetes"];
                }
                return [`${v.toFixed(1)} toneladas`, "Peso"];
              }}
            />
            <Legend />
            <Area
              yAxisId="left"
              type="monotone"
              dataKey="packages"
              stroke="#3b82f6"
              fillOpacity={1}
              fill="url(#colorPackages)"
              name="Paquetes"
            />
            <Area
              yAxisId="right"
              type="monotone"
              dataKey="kilograms"
              stroke="#10b981"
              fillOpacity={1}
              fill="url(#colorKg)"
              name="Peso (ton)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
