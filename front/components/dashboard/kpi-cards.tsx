"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Truck, Users, Scale, TrendingUp, Calendar } from "lucide-react";
import type { Summary } from "@/lib/types";

interface KPICardsProps {
  summary: Summary;
}

export function KPICards({ summary }: KPICardsProps) {
  const formatNumber = (num: number) => {
    return new Intl.NumberFormat("es-PA").format(Math.round(num));
  };

  const cards = [
    {
      title: "Total Paquetes",
      value: formatNumber(summary.total_packages),
      icon: Package,
      description: `${formatNumber(summary.avg_packages_per_month)} promedio/mes`,
      color: "text-blue-600",
    },
    {
      title: "Total Kilogramos",
      value: formatNumber(summary.total_kilograms),
      icon: Scale,
      description: `${formatNumber(summary.avg_kg_per_month)} kg promedio/mes`,
      color: "text-green-600",
    },
    {
      title: "Total Viajes",
      value: formatNumber(summary.total_trips),
      icon: Truck,
      description: `${summary.total_guides} guías procesadas`,
      color: "text-purple-600",
    },
    {
      title: "Drivers Activos",
      value: formatNumber(summary.total_drivers),
      icon: Users,
      description: "Total acumulado",
      color: "text-orange-600",
    },
    {
      title: "Crecimiento",
      value: `${summary.growth_rate > 0 ? "+" : ""}${summary.growth_rate.toFixed(1)}%`,
      icon: TrendingUp,
      description: "Desde inicio del período",
      color: summary.growth_rate > 0 ? "text-emerald-600" : "text-red-600",
    },
    {
      title: "Período",
      value: `${summary.months_count} meses`,
      icon: Calendar,
      description: summary.date_range,
      color: "text-slate-600",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {cards.map((card) => (
        <Card key={card.title} className="hover:shadow-md transition-shadow bg-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {card.title}
            </CardTitle>
            <card.icon className={`h-4 w-4 ${card.color}`} />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${card.color}`}>{card.value}</div>
            <p className="text-xs text-muted-foreground mt-1">{card.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
