// components/LineChart.tsx
"use client";

import React from "react";
import Chart from "@/components/atoms/Chart"; // Import the Chart molecule
import { color } from "highcharts";

interface LineChartProps {
  data: {
    categories: string[]; // Categories for the x-axis
    series: Array<{
      // Multiple series of data for different areas
      name: string;
      data: number[];
    }>; // Data for the series
  };
}

const LineChart: React.FC<LineChartProps> = ({ data }) => {
  // Define chart options using the passed data
  const chartOptions = {
    chart: {
      type: "spline", // Define the chart type as 'line'
    },
    title: {
      text: "",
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
      series: {
        point: {
          events: {
            mouseOver: function (e: any) {
              console.log("Hovered over:", e.target.category);
            },
          },
        },
        opacity: 0.7,
      },
    },
    credits: {
      enabled: false, // Disable the watermark/credits
    },
  };

  return <Chart type="line" options={chartOptions} />; // Pass chartOptions to Chart component
};

export default LineChart;
