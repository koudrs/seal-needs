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
import type { TimeSeries } from "@/lib/types";
import { Users, Truck, FileText } from "lucide-react";

interface DriversChartTVProps {
  timeSeries: TimeSeries;
}

const CHART_COLORS = {
  grid: "#1e293b",
  axis: "#64748b",
  orange: "#f59e0b",
  purple: "#8b5cf6",
  cyan: "#06b6d4",
  text: "#ffffff",
  tooltip: "#0f172a",
  tooltipBorder: "#334155",
};

export function DriversChartTV({ timeSeries }: DriversChartTVProps) {
  const data = timeSeries.labels.map((label, index) => ({
    name: label.replace(" 2025", "").replace(" 2026", " '26"),
    drivers: timeSeries.drivers[index],
    trips: timeSeries.trips[index],
    guides: timeSeries.guides[index],
  }));

  const totals = {
    drivers: timeSeries.drivers.reduce((a, b) => a + b, 0),
    trips: timeSeries.trips.reduce((a, b) => a + b, 0),
    guides: timeSeries.guides.reduce((a, b) => a + b, 0),
  };

  const latest = data[data.length - 1];

  return (
    <div className="h-full w-full flex gap-6 p-4">
      <div className="flex-1 h-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 20, right: 40, left: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
            <XAxis
              dataKey="name"
              tick={{ fill: CHART_COLORS.axis, fontSize: 14 }}
              tickLine={false}
              axisLine={{ stroke: CHART_COLORS.grid }}
            />
            <YAxis
              yAxisId="left"
              tick={{ fill: CHART_COLORS.orange, fontSize: 14 }}
              tickLine={false}
              axisLine={{ stroke: CHART_COLORS.grid }}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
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
              labelStyle={{ color: CHART_COLORS.orange }}
              formatter={(value: number, name: string) => {
                const labels: Record<string, string> = {
                  drivers: "Drivers",
                  trips: "Viajes",
                  guides: "Guías",
                };
                return [new Intl.NumberFormat("es-PA").format(value), labels[name] || name];
              }}
            />
            <Legend
              wrapperStyle={{ paddingTop: "20px" }}
              formatter={(value) => <span style={{ color: CHART_COLORS.axis }}>{value}</span>}
            />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="drivers"
              stroke={CHART_COLORS.orange}
              strokeWidth={3}
              dot={{ fill: CHART_COLORS.orange, r: 4 }}
              name="Drivers"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="trips"
              stroke={CHART_COLORS.purple}
              strokeWidth={2}
              dot={{ fill: CHART_COLORS.purple, r: 4 }}
              name="Viajes"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="guides"
              stroke={CHART_COLORS.cyan}
              strokeWidth={2}
              dot={{ fill: CHART_COLORS.cyan, r: 4 }}
              name="Guías"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="w-72 flex flex-col justify-center gap-4">
        <div className="rounded-xl bg-linear-to-r from-orange-950/30 to-slate-900 border border-orange-800/30 p-5">
          <div className="flex items-center gap-3 mb-2">
            <Users className="h-6 w-6 text-orange-400" />
            <p className="text-orange-400 text-sm uppercase tracking-wider">Drivers</p>
          </div>
          <p className="text-4xl font-bold tabular-nums text-orange-400">
            {new Intl.NumberFormat("es-PA").format(totals.drivers)}
          </p>
          <p className="text-slate-500 text-sm mt-1">
            {new Intl.NumberFormat("es-PA").format(latest?.drivers || 0)} último mes
          </p>
        </div>

        <div className="rounded-xl bg-slate-900 border border-slate-800 p-5">
          <div className="flex items-center gap-3 mb-2">
            <Truck className="h-6 w-6 text-purple-400" />
            <p className="text-purple-400 text-sm uppercase tracking-wider">Viajes</p>
          </div>
          <p className="text-4xl font-bold tabular-nums text-purple-400">
            {new Intl.NumberFormat("es-PA").format(totals.trips)}
          </p>
          <p className="text-slate-500 text-sm mt-1">
            {new Intl.NumberFormat("es-PA").format(latest?.trips || 0)} último mes
          </p>
        </div>

        <div className="rounded-xl bg-slate-900 border border-slate-800 p-5">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="h-6 w-6 text-cyan-400" />
            <p className="text-cyan-400 text-sm uppercase tracking-wider">Guías</p>
          </div>
          <p className="text-4xl font-bold tabular-nums text-cyan-400">
            {new Intl.NumberFormat("es-PA").format(totals.guides)}
          </p>
          <p className="text-slate-500 text-sm mt-1">
            {new Intl.NumberFormat("es-PA").format(latest?.guides || 0)} último mes
          </p>
        </div>
      </div>
    </div>
  );
}
