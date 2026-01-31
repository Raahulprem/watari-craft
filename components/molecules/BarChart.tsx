// components/BarChart.tsx
"use client";

import React, { useRef } from "react";
import Chart from "@/components/atoms/Chart"; // Import the Chart molecule

interface BarChartProps {
  data: {
    categories: string[]; // Categories for the x-axis
    series: Array<{
      // Multiple series of data for different areas
      name: string;
      data: number[];
    }>; // Data for the series
  };
}

const BarChart: React.FC<BarChartProps> = ({ data }) => {
  const chartRef = useRef<Highcharts.Chart | null>(null);
  // Define chart options for a bar chart
  const chartOptions = {
    chart: {
      type: "column", // Define the chart type as 'bar'
      width: null, // Allow the chart to automatically adjust width
      height: null, // Allow the chart to automatically adjust height
    },
    title: {
      text: "Bar Chart",
    },
    xAxis: {
      categories: data.categories,
      lineColor: "#A9A9A9",
      labels: {
        style: {
          color: "#A9A9A9", // Grey color for x-axis labels
        },
      },
      gridLineColor: "#D3D3D3", // Grey color for x-axis grid lines
    },
    yAxis: {
      title: {
        text: "Values",
        style: {
          color: "#A9A9A9", // Grey color for y-axis title
        },
      },
      labels: {
        style: {
          color: "#A9A9A9", // Grey color for y-axis labels
        },
      },
      gridLineColor: "#D3D3D3", // Grey color for y-axis grid lines
    },
    series: data.series,
    tooltip: {
      shared: true, // Display the tooltip for all series at the same time
      valueSuffix: " units", // Add a suffix for the values
      headerFormat: "<b>{point.key}</b><br>", // Format the header of the tooltip
      pointFormat: "{series.name}: {point.y}<br>", // Format the point data in the tooltip
    },
    plotOptions: {
      series: {
        point: {
          events: {
            mouseOver: function (e: any) {
              console.log("Hovered over:", e.target.category);
            },
          },
        },
        opacity: 0.9,
      },
      column: {
        borderRadius: 5, // Set border radius for smooth corners
      },
    },
    credits: {
      enabled: false, // Disable the watermark/credits
    },
  };

  return <Chart type="bar" options={chartOptions} />; // Pass chartOptions to Chart component
};

export default BarChart;
