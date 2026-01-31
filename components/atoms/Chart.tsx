// components/Chart.tsx
"use client";

import React from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

// Props for the reusable Chart component
interface ChartProps {
  type: "line" | "bar" | "pie" | "area"; // Chart types: Line, Bar, Pie
  options: any; // Chart options passed from the parent
}

const Chart: React.FC<ChartProps> = ({ type, options }) => {
  // Return the chart component with the passed options
  return (
    <div className="w-full p-4">
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
};

export default Chart;
