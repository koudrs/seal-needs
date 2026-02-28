"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
} from "recharts";

interface ProvinceChartTVProps {
  provinceTotals: Record<string, number>;
}

// Blue gradient
const BLUES = [
  "#3b82f6", // blue-500
  "#2563eb", // blue-600
  "#1d4ed8", // blue-700
  "#1e40af", // blue-800
  "#1e3a8a", // blue-900
  "#6366f1", // indigo-500
  "#4f46e5", // indigo-600
  "#4338ca", // indigo-700
  "#3730a3", // indigo-800
  "#312e81", // indigo-900
];

const CHART_COLORS = {
  grid: "#1e293b",
  axis: "#64748b",
  blue: "#3b82f6",
  text: "#ffffff",
  tooltip: "#0f172a",
  tooltipBorder: "#334155",
};

export function ProvinceChartTV({ provinceTotals }: ProvinceChartTVProps) {
  const data = Object.entries(provinceTotals)
    .map(([name, value]) => ({
      name: name.replace("Panamá Oeste", "Panamá O."),
      fullName: name,
      value,
      percentage: 0,
    }))
    .sort((a, b) => b.value - a.value);

  const total = data.reduce((sum, d) => sum + d.value, 0);
  data.forEach((d) => {
    d.percentage = (d.value / total) * 100;
  });

  const formatNumber = (num: number) => {
    if (num >= 1000) return `${(num / 1000).toFixed(0)}K`;
    return num.toString();
  };

  return (
    <div className="h-full w-full flex gap-6 p-4">
      <div className="flex-1 h-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 20, right: 100, left: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} horizontal={false} />
            <XAxis
              type="number"
              tickFormatter={formatNumber}
              tick={{ fill: CHART_COLORS.axis, fontSize: 14 }}
              tickLine={false}
              axisLine={{ stroke: CHART_COLORS.grid }}
            />
            <YAxis
              type="category"
              dataKey="name"
              tick={{ fill: CHART_COLORS.text, fontSize: 14 }}
              tickLine={false}
              axisLine={false}
              width={100}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: CHART_COLORS.tooltip,
                border: `1px solid ${CHART_COLORS.tooltipBorder}`,
                borderRadius: "8px",
                fontSize: "14px",
              }}
              labelStyle={{ color: CHART_COLORS.blue }}
              formatter={(value: number) => [new Intl.NumberFormat("es-PA").format(value), "Paquetes"]}
              labelFormatter={(_, payload) => payload[0]?.payload?.fullName || ""}
            />
            <Bar dataKey="value" radius={[0, 6, 6, 0]}>
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={BLUES[index % BLUES.length]} />
              ))}
              <LabelList
                dataKey="value"
                position="right"
                formatter={(v: number) => formatNumber(v)}
                style={{ fill: CHART_COLORS.blue, fontSize: 12, fontWeight: "bold" }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="w-72 flex flex-col justify-center gap-4">
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-5">
          <p className="text-blue-400 text-sm uppercase tracking-wider mb-2">Total</p>
          <p className="text-4xl font-bold tabular-nums text-blue-400">
            {new Intl.NumberFormat("es-PA").format(total)}
          </p>
          <p className="text-slate-500 text-sm mt-1">paquetes en {data.length} provincias</p>
        </div>

        <div className="rounded-xl bg-slate-900 border border-slate-800 p-5">
          <p className="text-blue-400 text-sm uppercase tracking-wider mb-3">Top 3</p>
          {data.slice(0, 3).map((item, index) => (
            <div key={item.fullName} className="flex items-center gap-3 mb-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: BLUES[index] }} />
              <span className="text-slate-300 text-sm flex-1">{item.fullName}</span>
              <span className="text-blue-400 font-bold tabular-nums">{item.percentage.toFixed(1)}%</span>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-linear-to-r from-blue-950/30 to-slate-900 border border-blue-800/30 p-5">
          <p className="text-slate-400 text-sm">
            <span className="text-blue-400 font-medium">Panamá</span> concentra el{" "}
            <span className="text-blue-300 font-bold">{data[0]?.percentage.toFixed(0)}%</span> de las entregas
          </p>
        </div>
      </div>
    </div>
  );
}
