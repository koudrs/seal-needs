"use client";

import { Package, Truck, Users, Scale, TrendingUp, Calendar } from "lucide-react";
import type { Summary } from "@/lib/types";

interface KPICardsTVProps {
  summary: Summary;
}

export function KPICardsTV({ summary }: KPICardsTVProps) {
  const formatNumber = (num: number) => new Intl.NumberFormat("es-PA").format(Math.round(num));

  const cards = [
    {
      title: "Total Paquetes",
      value: formatNumber(summary.total_packages),
      subtitle: `${formatNumber(summary.avg_packages_per_month)} promedio/mes`,
      icon: Package,
      highlight: true,
      color: "blue",
    },
    {
      title: "Total Kilogramos",
      value: formatNumber(summary.total_kilograms),
      subtitle: `${formatNumber(summary.avg_kg_per_month)} kg promedio/mes`,
      icon: Scale,
      highlight: false,
      color: "emerald",
    },
    {
      title: "Total Viajes",
      value: formatNumber(summary.total_trips),
      subtitle: `${summary.total_guides} guías procesadas`,
      icon: Truck,
      highlight: false,
      color: "purple",
    },
    {
      title: "Drivers Activos",
      value: formatNumber(summary.total_drivers),
      subtitle: "Total acumulado",
      icon: Users,
      highlight: false,
      color: "orange",
    },
    {
      title: "Crecimiento",
      value: `+${summary.growth_rate.toFixed(0)}%`,
      subtitle: "Desde inicio del período",
      icon: TrendingUp,
      highlight: true,
      color: "emerald",
    },
    {
      title: "Período",
      value: `${summary.months_count} meses`,
      subtitle: summary.date_range,
      icon: Calendar,
      highlight: false,
      color: "slate",
    },
  ];

  return (
    <div className="h-full grid grid-cols-3 grid-rows-2 gap-6 p-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className={`rounded-xl p-8 flex flex-col justify-between ${
            card.highlight
              ? "bg-linear-to-br from-blue-950/50 to-slate-900 border border-blue-800/30"
              : "bg-slate-900 border border-slate-800"
          }`}
        >
          <div className="flex items-start justify-between">
            <div className={`p-4 rounded-xl ${
              card.highlight
                ? "bg-blue-600"
                : "bg-slate-800 border border-slate-700"
            }`}>
              <card.icon className={`h-10 w-10 ${card.highlight ? "text-white" : "text-blue-400"}`} />
            </div>
          </div>

          <div className="mt-auto">
            <p className={`text-sm font-medium uppercase tracking-wider mb-2 ${
              card.highlight ? "text-blue-400" : "text-slate-500"
            }`}>
              {card.title}
            </p>
            <p className={`text-5xl font-bold tabular-nums tracking-tight ${
              card.highlight ? "text-blue-400" : "text-white"
            }`}>
              {card.value}
            </p>
            <p className="text-slate-500 text-sm mt-2">{card.subtitle}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
