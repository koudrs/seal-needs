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
import type { Growth } from "@/lib/types";
import { TrendingUp, TrendingDown } from "lucide-react";

interface GrowthChartTVProps {
  growth: Growth[];
}

const CHART_COLORS = {
  grid: "#1e293b",
  axis: "#64748b",
  blue: "#3b82f6",
  blueLight: "#60a5fa",
  text: "#ffffff",
  tooltip: "#0f172a",
  tooltipBorder: "#334155",
  positive: "#10b981",
  negative: "#ef4444",
};

export function GrowthChartTV({ growth }: GrowthChartTVProps) {
  const data = growth.slice(1).map((g) => ({
    name: g.month.replace(" 2025", "").replace(" 2026", " '26"),
    fullName: g.month,
    growth_pct: g.growth_pct,
    absolute: g.absolute,
  }));

  const avgGrowth = data.reduce((sum, d) => sum + d.growth_pct, 0) / data.length;
  const positiveMonths = data.filter((d) => d.growth_pct > 0).length;

  return (
    <div className="h-full w-full flex gap-6 p-4">
      <div className="flex-1 h-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 30, right: 40, left: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
            <XAxis
              dataKey="name"
              tick={{ fill: CHART_COLORS.axis, fontSize: 14 }}
              tickLine={false}
              axisLine={{ stroke: CHART_COLORS.grid }}
            />
            <YAxis
              yAxisId="left"
              tickFormatter={(v) => `${v}%`}
              tick={{ fill: CHART_COLORS.blue, fontSize: 14 }}
              tickLine={false}
              axisLine={{ stroke: CHART_COLORS.grid }}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              tickFormatter={(v) => (Math.abs(v) >= 1000 ? `${(v / 1000).toFixed(0)}K` : v.toString())}
              tick={{ fill: CHART_COLORS.axis, fontSize: 14 }}
              tickLine={false}
              axisLine={{ stroke: CHART_COLORS.grid }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: CHART_COLORS.tooltip,
                border: `1px solid ${CHART_COLORS.tooltipBorder}`,
                borderRadius: "8px",
                fontSize: "14px",
              }}
              labelStyle={{ color: CHART_COLORS.blue }}
            />
            <ReferenceLine yAxisId="left" y={0} stroke={CHART_COLORS.axis} strokeDasharray="3 3" />
            <Bar yAxisId="right" dataKey="absolute" radius={[6, 6, 0, 0]}>
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.absolute >= 0 ? CHART_COLORS.positive : CHART_COLORS.negative}
                  fillOpacity={0.8}
                />
              ))}
            </Bar>
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="growth_pct"
              stroke={CHART_COLORS.blueLight}
              strokeWidth={3}
              dot={{ fill: CHART_COLORS.blueLight, strokeWidth: 2, r: 5 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="w-72 flex flex-col justify-center gap-4">
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-5">
          <p className="text-blue-400 text-sm uppercase tracking-wider mb-2">Promedio</p>
          <p className="text-4xl font-bold tabular-nums text-blue-400">
            {avgGrowth >= 0 ? "+" : ""}{avgGrowth.toFixed(1)}%
          </p>
          <p className="text-slate-500 text-sm mt-1">crecimiento mensual</p>
        </div>

        <div className="rounded-xl bg-slate-900 border border-slate-800 p-5">
          <p className="text-blue-400 text-sm uppercase tracking-wider mb-3">Tendencia</p>
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="h-6 w-6 text-emerald-500" />
            <span className="text-emerald-400 font-bold text-2xl tabular-nums">{positiveMonths}</span>
            <span className="text-slate-500 text-sm">meses positivos</span>
          </div>
          <div className="flex items-center gap-3">
            <TrendingDown className="h-6 w-6 text-red-500" />
            <span className="text-red-400 font-bold text-2xl tabular-nums">{data.length - positiveMonths}</span>
            <span className="text-slate-500 text-sm">meses negativos</span>
          </div>
        </div>

        <div className="rounded-xl bg-linear-to-r from-blue-950/30 to-slate-900 border border-blue-800/30 p-5">
          <p className="text-blue-400 text-sm uppercase tracking-wider mb-2">Mejor Mes</p>
          {(() => {
            const best = [...data].sort((a, b) => b.growth_pct - a.growth_pct)[0];
            return (
              <div>
                <p className="text-slate-300 font-medium">{best?.fullName}</p>
                <p className="text-emerald-400 text-3xl font-bold tabular-nums">+{best?.growth_pct.toFixed(1)}%</p>
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
}
