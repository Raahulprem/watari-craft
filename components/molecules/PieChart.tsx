// components/PieChart.tsx
"use client";

import React from "react";
import Chart from "@/components/atoms/Chart"; // Import the Chart molecule

interface PieChartProps {
  data: {
    categories: string[]; // Categories for the slices
    series: number[]; // Data for the pie slices
  };
}

const PieChart: React.FC<PieChartProps> = ({ data }) => {
  // Define chart options for a pie chart
  const chartOptions = {
    chart: {
      type: "pie",
      height: "90%",
    },
    title: {
      text: null,
    },
    legend: {
      enabled: false,
    },
    credits: {
      enabled: false,
    },
    series: [
      {
        name: "Pie Series",
        data: data.categories.map((category, index) => ({
          name: category, // Set the category name
          y: data.series[index], // Set the corresponding data for the slice
        })),
      },
    ],
    plotOptions: {
      pie: {
        innerSize: "0%", // This creates the donut effect
        dataLabels: {
          enabled: false,
          format: "<b>{point.name}</b>: {point.percentage:.1f} %", // Show percentages
        },
        borderWidth: 2, // Width of the border
        borderColor: "#FFFFFF",
        borderRadius: 4,
      },
    },
  };

  return <Chart type="pie" options={chartOptions} />;
};

export default PieChart;
