import { LucideIcon } from "lucide-react";

/**
 * Dashboard Component Props
 */

export interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: LucideIcon;
  trend?: "up" | "down" | "neutral";
  suffix?: string;
  color?: "primary" | "secondary" | "accent" | "destructive";
}

export interface ChartDataPoint {
  name: string;
  value: number;
  label?: string;
}

export interface LineChartProps {
  data: ChartDataPoint[];
  xAxisKey: string;
  yAxisKey: string;
  color?: string;
  height?: number;
  showGrid?: boolean;
  showTooltip?: boolean;
}

export interface BarChartProps {
  data: ChartDataPoint[];
  xAxisKey: string;
  yAxisKey: string;
  color?: string;
  height?: number;
  showGrid?: boolean;
}

export interface RadialChartProps {
  value: number;
  maxValue: number;
  color?: string;
  size?: number;
  thickness?: number;
  label?: string;
}

export interface MapMarker {
  id: string;
  position: [number, number]; // [lat, lng]
  title: string;
  description?: string;
  color?: string;
  intensity?: number;
}

export interface MapProps {
  markers: MapMarker[];
  center?: [number, number];
  zoom?: number;
  height?: string;
}

/**
 * Filter and Sort Types
 */

export interface FilterOption {
  label: string;
  value: string;
  icon?: LucideIcon;
}

export interface SortOption {
  label: string;
  value: string;
  direction: "asc" | "desc";
}

/**
 * Card Component Types
 */

export interface CardHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  icon?: LucideIcon;
}

export interface DataCardProps {
  title: string;
  isLoading?: boolean;
  error?: string;
  isMockData?: boolean;
  children: React.ReactNode;
  className?: string;
}

/**
 * Loading and Error States
 */

export interface LoadingState {
  isLoading: boolean;
  message?: string;
}

export interface ErrorState {
  hasError: boolean;
  message?: string;
  retry?: () => void;
}
