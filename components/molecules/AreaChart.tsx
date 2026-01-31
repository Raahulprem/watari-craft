// components/AreaChart.tsx
"use client";

import React from "react";
import Chart from "@/components/atoms/Chart"; // Import the Chart molecule

interface AreaChartProps {
  data: {
    categories: string[]; // Categories for the x-axis
    series: Array<{
      // Multiple series of data for different areas
      name: string;
      data: number[];
    }>; // Data for the series
  };
}

const AreaChart: React.FC<AreaChartProps> = ({ data }) => {
  // Define chart options for an area chart
  const chartOptions = {
    chart: {
      type: "areaspline", // Define the chart type as 'area'
    },
    title: {
      text: "Area Chart",
    },
    xAxis: {
      categories: data.categories, // Use categories from the data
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
      area: {
        stacking: "normal", // If you want stacked areas, change it to 'normal'
        lineColor: "#666666", // Color of the line on the area chart
        lineWidth: 1, // Line width
        marker: {
          enabled: false, // Disables markers on the area chart line
        },
        opacity: 0.9,
      },
    },
    credits: {
      enabled: false, // Disable the watermark/credits
    },
  };

  return <Chart type="area" options={chartOptions} />;
};

export default AreaChart;
