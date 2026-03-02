import { KPICards } from "../components/dashboard/kpi-cards";
import { PackagesChart } from "../components/dashboard/packages-chart";
import { ProvinceChart } from "../components/dashboard/province-chart";
import { GrowthChart } from "../components/dashboard/growth-chart";
import { DriversChart } from "../components/dashboard/drivers-chart";
import { MonthlyTable } from "../components/dashboard/monthly-table";
import type { AnalyticsData } from "../lib/types";
import analyticsData from "../data/analytics.json";
import { Package } from "lucide-react";

export default function DashboardPage() {
  const data = analyticsData as AnalyticsData;

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100">
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Package className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Seal Analytics</h1>
                <p className="text-sm text-slate-500">Dashboard de Logística</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-slate-700">{data.summary.date_range}</p>
              <p className="text-xs text-slate-500">Datos consolidados</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          <section>
            <h2 className="text-lg font-semibold text-slate-700 mb-4">Resumen General</h2>
            <KPICards summary={data.summary} />
          </section>

          <section>
            <h2 className="text-lg font-semibold text-slate-700 mb-4">Tendencias</h2>
            <div className="grid gap-4 md:grid-cols-7">
              <PackagesChart timeSeries={data.time_series} />
              <ProvinceChart provinceTotals={data.province_totals} />
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-slate-700 mb-4">Análisis de Crecimiento</h2>
            <div className="grid gap-4 md:grid-cols-7">
              <GrowthChart growth={data.growth} />
              <DriversChart timeSeries={data.time_series} />
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-slate-700 mb-4">Datos Detallados</h2>
            <MonthlyTable monthlyData={data.monthly_data} growth={data.growth} />
          </section>
        </div>
      </main>

      <footer className="border-t bg-white/50 py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-sm text-slate-500">
          <p>Seal Analytics Dashboard - Datos consolidados {data.summary.date_range}</p>
          <p className="mt-1">Total: {new Intl.NumberFormat("es-PA").format(data.summary.total_packages)} paquetes procesados</p>
        </div>
      </footer>
    </div>
  );
}
