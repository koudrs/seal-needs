"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { MonthData, Growth } from "@/lib/types";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface MonthlyTableProps {
  monthlyData: MonthData[];
  growth: Growth[];
}

export function MonthlyTable({ monthlyData, growth }: MonthlyTableProps) {
  const formatNumber = (num: number) => {
    return new Intl.NumberFormat("es-PA").format(Math.round(num));
  };

  const getGrowthForMonth = (monthName: string) => {
    return growth.find((g) => g.month === monthName);
  };

  const GrowthBadge = ({ value }: { value: number | undefined }) => {
    if (value === undefined) return <Badge variant="outline">--</Badge>;

    if (value > 0) {
      return (
        <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
          <TrendingUp className="h-3 w-3 mr-1" />
          +{value.toFixed(1)}%
        </Badge>
      );
    }
    if (value < 0) {
      return (
        <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
          <TrendingDown className="h-3 w-3 mr-1" />
          {value.toFixed(1)}%
        </Badge>
      );
    }
    return (
      <Badge variant="outline">
        <Minus className="h-3 w-3 mr-1" />
        0%
      </Badge>
    );
  };

  return (
    <Card className="col-span-full bg-white">
      <CardHeader>
        <CardTitle>Detalle Mensual</CardTitle>
        <CardDescription>
          Métricas detalladas por mes con indicadores de crecimiento
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Mes</TableHead>
              <TableHead className="text-right">Paquetes</TableHead>
              <TableHead className="text-right">Kilogramos</TableHead>
              <TableHead className="text-right">Guías</TableHead>
              <TableHead className="text-right">Viajes</TableHead>
              <TableHead className="text-right">Drivers</TableHead>
              <TableHead className="text-center">Crecimiento</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {monthlyData.map((month) => {
              const monthGrowth = getGrowthForMonth(month.full_name);
              return (
                <TableRow key={month.full_name}>
                  <TableCell className="font-medium">{month.full_name}</TableCell>
                  <TableCell className="text-right font-semibold text-blue-600">
                    {formatNumber(month.metrics.packages)}
                  </TableCell>
                  <TableCell className="text-right">
                    {formatNumber(month.metrics.kilograms)}
                  </TableCell>
                  <TableCell className="text-right">{formatNumber(month.metrics.guides)}</TableCell>
                  <TableCell className="text-right">{formatNumber(month.metrics.trips)}</TableCell>
                  <TableCell className="text-right">{formatNumber(month.metrics.drivers)}</TableCell>
                  <TableCell className="text-center">
                    <GrowthBadge value={monthGrowth?.growth_pct} />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
