"use client";

import type { MonthData, Growth } from "@/lib/types";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface MonthlyTableTVProps {
  monthlyData: MonthData[];
  growth: Growth[];
}

export function MonthlyTableTV({ monthlyData, growth }: MonthlyTableTVProps) {
  const formatNumber = (num: number) => new Intl.NumberFormat("es-PA").format(Math.round(num));

  const getGrowthForMonth = (monthName: string) => growth.find((g) => g.month === monthName);

  const GrowthIndicator = ({ value }: { value: number | undefined }) => {
    if (value === undefined) {
      return (
        <div className="flex items-center justify-center gap-1 text-slate-600">
          <Minus className="h-4 w-4" />
          <span>--</span>
        </div>
      );
    }

    if (value > 0) {
      return (
        <div className="flex items-center justify-center gap-1 text-emerald-400">
          <TrendingUp className="h-4 w-4" />
          <span className="font-bold tabular-nums">+{value.toFixed(1)}%</span>
        </div>
      );
    }
    if (value < 0) {
      return (
        <div className="flex items-center justify-center gap-1 text-red-400">
          <TrendingDown className="h-4 w-4" />
          <span className="font-bold tabular-nums">{value.toFixed(1)}%</span>
        </div>
      );
    }
    return (
      <div className="flex items-center justify-center gap-1 text-slate-500">
        <Minus className="h-4 w-4" />
        <span>0%</span>
      </div>
    );
  };

  return (
    <div className="h-full w-full p-4 overflow-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-800">
            <th className="text-left py-4 px-4 text-blue-400 text-sm font-medium uppercase tracking-wider">
              Mes
            </th>
            <th className="text-right py-4 px-4 text-blue-400 text-sm font-medium uppercase tracking-wider">
              Paquetes
            </th>
            <th className="text-right py-4 px-4 text-blue-400 text-sm font-medium uppercase tracking-wider">
              Kilogramos
            </th>
            <th className="text-right py-4 px-4 text-blue-400 text-sm font-medium uppercase tracking-wider">
              Guías
            </th>
            <th className="text-right py-4 px-4 text-blue-400 text-sm font-medium uppercase tracking-wider">
              Viajes
            </th>
            <th className="text-right py-4 px-4 text-blue-400 text-sm font-medium uppercase tracking-wider">
              Drivers
            </th>
            <th className="text-center py-4 px-4 text-blue-400 text-sm font-medium uppercase tracking-wider">
              Crecimiento
            </th>
          </tr>
        </thead>
        <tbody>
          {monthlyData.map((month, index) => {
            const monthGrowth = getGrowthForMonth(month.full_name);
            const isLast = index === monthlyData.length - 1;
            return (
              <tr
                key={month.full_name}
                className={`border-b border-slate-800/50 transition-colors hover:bg-slate-800/30 ${
                  isLast ? "bg-slate-800/20" : ""
                }`}
              >
                <td className="py-4 px-4">
                  <span className={`font-medium ${isLast ? "text-blue-400" : "text-slate-300"}`}>
                    {month.full_name}
                  </span>
                  {isLast && (
                    <span className="ml-2 text-xs bg-blue-950/50 text-blue-400 px-2 py-0.5 rounded-md border border-blue-800/50">
                      Último
                    </span>
                  )}
                </td>
                <td className="text-right py-4 px-4">
                  <span className="text-2xl font-bold tabular-nums text-white">
                    {formatNumber(month.metrics.packages)}
                  </span>
                </td>
                <td className="text-right py-4 px-4 text-slate-400 tabular-nums font-medium">
                  {formatNumber(month.metrics.kilograms)}
                </td>
                <td className="text-right py-4 px-4 text-slate-400 tabular-nums font-medium">
                  {formatNumber(month.metrics.guides)}
                </td>
                <td className="text-right py-4 px-4 text-slate-400 tabular-nums font-medium">
                  {formatNumber(month.metrics.trips)}
                </td>
                <td className="text-right py-4 px-4 text-slate-400 tabular-nums font-medium">
                  {formatNumber(month.metrics.drivers)}
                </td>
                <td className="py-4 px-4">
                  <GrowthIndicator value={monthGrowth?.growth_pct} />
                </td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr className="bg-slate-800/50">
            <td className="py-4 px-4 font-bold text-white">TOTAL</td>
            <td className="text-right py-4 px-4">
              <span className="text-2xl font-bold tabular-nums text-blue-400">
                {formatNumber(monthlyData.reduce((s, m) => s + m.metrics.packages, 0))}
              </span>
            </td>
            <td className="text-right py-4 px-4 font-bold text-slate-300 tabular-nums">
              {formatNumber(monthlyData.reduce((s, m) => s + m.metrics.kilograms, 0))}
            </td>
            <td className="text-right py-4 px-4 font-bold text-slate-300 tabular-nums">
              {formatNumber(monthlyData.reduce((s, m) => s + m.metrics.guides, 0))}
            </td>
            <td className="text-right py-4 px-4 font-bold text-slate-300 tabular-nums">
              {formatNumber(monthlyData.reduce((s, m) => s + m.metrics.trips, 0))}
            </td>
            <td className="text-right py-4 px-4 font-bold text-slate-300 tabular-nums">
              {formatNumber(monthlyData.reduce((s, m) => s + m.metrics.drivers, 0))}
            </td>
            <td className="text-center py-4 px-4">
              <span className="text-emerald-400 font-bold tabular-nums">
                {growth.length > 0 && (
                  <>+{(growth.reduce((s, g) => s + g.growth_pct, 0) / growth.length).toFixed(1)}% avg</>
                )}
              </span>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
