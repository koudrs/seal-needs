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
import type { TimeSeries } from "../../lib/types";

interface PackagesChartTVProps {
  timeSeries: TimeSeries;
}

// Dark theme with blues
const CHART_COLORS = {
  blue: "#3b82f6",
  blueLight: "#60a5fa",
  emerald: "#10b981",
  grid: "#1e293b",
  axis: "#64748b",
  tooltip: "#0f172a",
  tooltipBorder: "#334155",
  white: "#ffffff",
};

export function PackagesChartTV({ timeSeries }: PackagesChartTVProps) {
  const data = timeSeries.labels.map((label, index) => ({
    name: label.replace(" 2025", "").replace(" 2026", " '26"),
    packages: timeSeries.packages[index],
    kilograms: timeSeries.kilograms[index] / 1000,
  }));

  const formatNumber = (num: number) => {
    if (num >= 1000) return `${(num / 1000).toFixed(0)}K`;
    return num.toString();
  };

  return (
    <div className="h-full w-full p-4">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 20, right: 40, left: 20, bottom: 20 }}>
          <defs>
            <linearGradient id="colorPackagesTV" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={CHART_COLORS.blue} stopOpacity={0.4} />
              <stop offset="95%" stopColor={CHART_COLORS.blue} stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="colorKgTV" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={CHART_COLORS.emerald} stopOpacity={0.3} />
              <stop offset="95%" stopColor={CHART_COLORS.emerald} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
          <XAxis
            dataKey="name"
            tick={{ fill: CHART_COLORS.axis, fontSize: 14 }}
            tickLine={false}
            axisLine={{ stroke: CHART_COLORS.grid }}
          />
          <YAxis
            yAxisId="left"
            tickFormatter={formatNumber}
            tick={{ fill: CHART_COLORS.blue, fontSize: 14 }}
            tickLine={false}
            axisLine={{ stroke: CHART_COLORS.grid }}
            label={{ value: "Paquetes", angle: -90, position: "insideLeft", fill: CHART_COLORS.blue }}
          />
          <YAxis
            yAxisId="right"
            orientation="right"
            tickFormatter={(v) => `${v}t`}
            tick={{ fill: CHART_COLORS.emerald, fontSize: 14 }}
            tickLine={false}
            axisLine={{ stroke: CHART_COLORS.grid }}
            label={{ value: "Toneladas", angle: 90, position: "insideRight", fill: CHART_COLORS.emerald }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: CHART_COLORS.tooltip,
              border: `1px solid ${CHART_COLORS.tooltipBorder}`,
              borderRadius: "8px",
              fontSize: "14px",
            }}
            labelStyle={{ color: CHART_COLORS.blue }}
            itemStyle={{ color: CHART_COLORS.white }}
            formatter={(value, name) => {
              const v = value as number;
              if (name === "packages") return [new Intl.NumberFormat("es-PA").format(v), "Paquetes"];
              return [`${v.toFixed(1)} toneladas`, "Peso"];
            }}
          />
          <Legend
            wrapperStyle={{ paddingTop: "20px" }}
            formatter={(value) => <span style={{ color: CHART_COLORS.axis }}>{value}</span>}
          />
          <Area
            yAxisId="left"
            type="monotone"
            dataKey="packages"
            stroke={CHART_COLORS.blue}
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#colorPackagesTV)"
            name="Paquetes"
          />
          <Area
            yAxisId="right"
            type="monotone"
            dataKey="kilograms"
            stroke={CHART_COLORS.emerald}
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorKgTV)"
            name="Peso (ton)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
