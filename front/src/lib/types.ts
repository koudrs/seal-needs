export interface Metrics {
  guides: number;
  kilograms: number;
  packages: number;
  trips: number;
  drivers: number;
}

export interface MonthData {
  month: string;
  year: number;
  full_name: string;
  metrics: Metrics;
  provinces: Record<string, number>;
}

export interface Growth {
  month: string;
  growth_pct: number;
  absolute: number;
}

export interface Summary {
  total_packages: number;
  total_kilograms: number;
  total_guides: number;
  total_trips: number;
  total_drivers: number;
  months_count: number;
  date_range: string;
  growth_rate: number;
  avg_packages_per_month: number;
  avg_kg_per_month: number;
}

export interface TimeSeries {
  labels: string[];
  packages: number[];
  kilograms: number[];
  guides: number[];
  drivers: number[];
  trips: number[];
}

export interface AnalyticsData {
  summary: Summary;
  monthly_data: MonthData[];
  province_totals: Record<string, number>;
  time_series: TimeSeries;
  growth: Growth[];
}
