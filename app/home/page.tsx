"use client";
import AreaChart from "@/components/molecules/AreaChart";
import BarChart from "@/components/molecules/BarChart";
import LineChart from "@/components/molecules/Linechart";
import PieChart from "@/components/molecules/PieChart";
import {
  areaChartData,
  barChartData,
  lineChartData,
  pieChartData,
} from "@/data/data";

const HomePage = () => {
  return (
    <div className="mx-auto w-[50%]">
      <h1>My Highcharts Line Chart</h1>
      <LineChart data={lineChartData} />
      <BarChart data={barChartData} />
      <PieChart data={pieChartData} />
      <AreaChart data={areaChartData} />
    </div>
  );
};

export default HomePage;
