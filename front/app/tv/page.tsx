"use client";

import { useState, useEffect } from "react";
import { KPICardsTV } from "@/components/tv/kpi-cards-tv";
import { PackagesChartTV } from "@/components/tv/packages-chart-tv";
import { ProvinceChartTV } from "@/components/tv/province-chart-tv";
import { GrowthChartTV } from "@/components/tv/growth-chart-tv";
import { DriversChartTV } from "@/components/tv/drivers-chart-tv";
import { MonthlyTableTV } from "@/components/tv/monthly-table-tv";
import type { AnalyticsData } from "@/lib/types";
import analyticsData from "../data/analytics.json";
import { Package, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const SLIDES = [
  { id: "kpis", title: "Resumen General", component: "kpis" },
  { id: "packages", title: "Paquetes y Peso", component: "packages" },
  { id: "provinces", title: "Distribución por Provincia", component: "provinces" },
  { id: "growth", title: "Crecimiento Mensual", component: "growth" },
  { id: "operations", title: "Operaciones", component: "operations" },
  { id: "table", title: "Detalle Mensual", component: "table" },
];

const AUTO_ROTATE_INTERVAL = 15000;

export default function TVDashboard() {
  const data = analyticsData as AnalyticsData;
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState<Date | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, AUTO_ROTATE_INTERVAL);
    return () => clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    setMounted(true);
    setCurrentTime(new Date());
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index: number) => setCurrentSlide(index);
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  const renderSlide = () => {
    switch (SLIDES[currentSlide].component) {
      case "kpis":
        return <KPICardsTV summary={data.summary} />;
      case "packages":
        return <PackagesChartTV timeSeries={data.time_series} />;
      case "provinces":
        return <ProvinceChartTV provinceTotals={data.province_totals} />;
      case "growth":
        return <GrowthChartTV growth={data.growth} />;
      case "operations":
        return <DriversChartTV timeSeries={data.time_series} />;
      case "table":
        return <MonthlyTableTV monthlyData={data.monthly_data} growth={data.growth} />;
      default:
        return null;
    }
  };

  const formatNumber = (num: number) => new Intl.NumberFormat("es-PA").format(Math.round(num));

  return (
    <div className="h-screen w-screen bg-slate-950 text-white overflow-hidden flex flex-col">
      {/* Header */}
      <header className="h-20 shrink-0 border-b border-slate-800 bg-slate-900 px-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="bg-blue-600 p-3 rounded-xl">
            <Package className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Seal Analytics</h1>
            <p className="text-sm text-slate-400">{data.summary.date_range}</p>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <div className="text-right">
            <p className="text-4xl font-bold tabular-nums text-blue-400">{formatNumber(data.summary.total_packages)}</p>
            <p className="text-xs text-slate-500 uppercase tracking-wider">Paquetes</p>
          </div>
          <div className="h-12 w-px bg-slate-800" />
          <div className="text-right">
            <p className="text-4xl font-bold tabular-nums text-emerald-400">+{data.summary.growth_rate.toFixed(0)}%</p>
            <p className="text-xs text-slate-500 uppercase tracking-wider">Crecimiento</p>
          </div>
          <div className="h-12 w-px bg-slate-800" />
          <div className="text-right min-w-35">
            {mounted && currentTime ? (
              <>
                <p className="text-4xl font-bold tabular-nums font-mono text-white">
                  {currentTime.toLocaleTimeString("es-PA", { hour: "2-digit", minute: "2-digit" })}
                </p>
                <p className="text-xs text-slate-500 uppercase tracking-wider">
                  {currentTime.toLocaleDateString("es-PA", { weekday: "short", day: "numeric", month: "short" })}
                </p>
              </>
            ) : (
              <>
                <p className="text-4xl font-bold tabular-nums font-mono text-white">--:--</p>
                <p className="text-xs text-slate-500 uppercase tracking-wider">---</p>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 p-6 overflow-hidden">
        <div className="h-full bg-slate-900 rounded-xl border border-slate-800 p-6 relative">
          <div className="absolute top-4 left-6 z-10">
            <h2 className="text-lg font-medium text-slate-400">{SLIDES[currentSlide].title}</h2>
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-slate-800 hover:bg-blue-600/20 border border-slate-700 p-3 rounded-full transition-colors"
          >
            <ChevronLeft className="h-5 w-5 text-blue-400" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-slate-800 hover:bg-blue-600/20 border border-slate-700 p-3 rounded-full transition-colors"
          >
            <ChevronRight className="h-5 w-5 text-blue-400" />
          </button>

          <div className="h-full pt-8">{renderSlide()}</div>
        </div>
      </main>

      {/* Footer */}
      <footer className="h-14 shrink-0 border-t border-slate-800 bg-slate-900 px-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide ? "w-8 bg-blue-500" : "w-2 bg-slate-700 hover:bg-blue-600/50"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-6">
          {SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => goToSlide(index)}
              className={`text-sm transition-colors ${
                index === currentSlide ? "text-blue-400 font-medium" : "text-slate-500 hover:text-blue-300"
              }`}
            >
              {slide.title}
            </button>
          ))}
        </div>

        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="flex items-center gap-2 bg-slate-800 hover:bg-blue-600/20 border border-slate-700 px-4 py-2 rounded-lg transition-colors text-sm text-blue-400"
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          <span>{isPlaying ? "Auto" : "Manual"}</span>
        </button>
      </footer>
    </div>
  );
}
