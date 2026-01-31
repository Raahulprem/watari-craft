import { ChartType, Layout } from "@/utils/enums";

// Common Chart Data Type
export interface ChartData {
  categories: string[];
  series: {
    name: string;
    data: number[];
  }[];
}

// Key Items Type
export type KeyItem = string[];

// Main Item Type
export interface Item {
  layout: Layout;
  chartType: ChartType;
  chartData: ChartData | any;
  keyItem: KeyItem | string;
  insight: string; // Insight HTML as a string
  actionable: string; // Actionable HTML as a string
  meta: Record<string, unknown>; // Flexible metadata
}
