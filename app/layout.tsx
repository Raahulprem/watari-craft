"use client";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SearchContainer from "@/components/organisms/SearchContainer";
import { useState } from "react";
import ResultOutline from "@/components/templates/ResultOutline";
import LineChart from "@/components/molecules/Linechart";
import { AllowedPrompts, lineChartData, pageItem } from "@/data/data";
import HtmlRenderer from "@/components/atoms/htmlRenderer";
import { Item } from "@/types/chart";
import { ChartType, Layout } from "@/utils/enums";
import BarChart from "@/components/molecules/BarChart";
import PieChart from "@/components/molecules/PieChart";
import AreaChart from "@/components/molecules/AreaChart";
import Image from "next/image";
import { Button } from "@nextui-org/button";

// export const metadata: Metadata = {
//   title: "Craft",
//   description: "Frontend for watari",
// };
const DefaultMainContent: React.FC<{ data: Item }> = ({ data }) => {
  console.log(data.keyItem);
  return data.layout === Layout.Alpha ? (
    <div>
      <div className="flex ">
        <div className="border border-t-0 border-x-0  border-b-2 w-full  border-zinc-300">
          <div className="mt-4 w-full">
            {data.chartType === ChartType.Bar ? (
              <BarChart data={data.chartData} />
            ) : data.chartType === ChartType.Pie ? (
              <PieChart data={data.chartData} />
            ) : data.chartType === ChartType.Area ? (
              <AreaChart data={data.chartData} />
            ) : (
              <LineChart data={data.chartData} />
            )}
          </div>
        </div>
      </div>

      <div className="flex">
        <div className="border border-t-0 border-y-0 w-2/3 border-r-2  border-zinc-300">
          <div className="text-sm p-4 leading-snug" key={"insight"}>
            <HtmlRenderer htmlContent={data.insight} />
          </div>
        </div>
        <div className="text-sm p-4 w-1/3 leading-relaxed">
          {typeof data.keyItem === "string" && (
            <HtmlRenderer htmlContent={data.keyItem} />
          )}
        </div>
      </div>
    </div>
  ) : (
    <div>
      <div className="flex border border-t-0 border-x-0  border-b-2 ">
        <div className="border border-t-0 border-y-0  border-r-2  border-zinc-300">
          <div className="mt-4">
            {data.chartType === ChartType.Bar ? (
              <BarChart data={data.chartData} />
            ) : data.chartType === ChartType.Pie ? (
              <PieChart data={data.chartData} />
            ) : data.chartType === ChartType.Area ? (
              <AreaChart data={data.chartData} />
            ) : (
              <LineChart data={data.chartData} />
            )}
          </div>
        </div>
        {typeof data.keyItem === "string" ? (
          <div className="text-sm p-4 leading-snug list-disc">
            <HtmlRenderer htmlContent={data.keyItem as string} />
          </div>
        ) : (
          <div className="text-sm p-4 leading-snug">
            <HtmlRenderer htmlContent={data.insight} />
          </div>
        )}
      </div>
      {typeof data.keyItem === "string" && !!data.keyItem && (
        <div className="text-sm p-4 leading-snug">
          <HtmlRenderer htmlContent={data.insight} />
        </div>
      )}
    </div>
  );
};

const PossibleActions: React.FC<{ data: Item }> = ({ data }) => {
  return (
    <div className="text-sm p-4 leading-snug">
      <HtmlRenderer htmlContent={data.actionable} />
    </div>
  );
};

const inter = Inter({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [prompts, setPrompts] = useState<string[]>([]);

  const addPromptsToList = (prompt: string) => {
    setPrompts((prevPrompts) => [...prevPrompts, prompt]);
    console.log("Received addPromptsToList prop: ", addPromptsToList);
  };

  console.log(prompts);
  return (
    <html lang="en">
      <body
        className={`${inter.className} no-scrollbar relative min-h-screen flex flex-col h-screen `}
      >
        <div className="absolute z-[-1] h-screen w-screen">
          <svg
            className="absolute -top-10 opacity-10 "
            width="100%"
            height="100%"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="a"
                patternUnits="userSpaceOnUse"
                width="20"
                height="20"
                patternTransform="scale(2) rotate(0)"
              >
                <rect
                  x="0"
                  y="0"
                  width="100%"
                  height="100%"
                  fill="hsla(0,0%,100%,1)"
                />
                <path
                  d="M3.25 10h13.5M10 3.25v13.5"
                  strokeLinecap="square"
                  strokeWidth="0.5"
                  stroke="hsla(258.5,59.4%,59.4%,1)"
                  fill="none"
                />
              </pattern>
            </defs>
            <rect
              width="800%"
              height="800%"
              transform="translate(0,0)"
              fill="url(#a)"
            />
          </svg>
        </div>

        <main
          id="main-body"
          className="flex-1 z-[0] overflow-y-auto container mx-auto no-scrollbar bg-[#f3f2f200]"
        >
          <div className="relative flex-1 overflow-y-auto container w-[90%] mx-auto no-scrollbar bg-[#fffdfd]">
            {prompts.length > 0 ? (
              prompts.map((item, index) => (
                <div className="z-[1]" key={`${item} - ${index}`}>
                  <ResultOutline queryTitle={item}>
                    <DefaultMainContent
                      data={pageItem(item as AllowedPrompts)}
                    />
                    <PossibleActions data={pageItem(item as AllowedPrompts)} />
                  </ResultOutline>
                </div>
              ))
            ) : (
              <div className="h-screen flex items-center justify-center">
                <div className="flex flex-col items-center justify-center w-3/4 bg-gray-50 text-center p-6">
                  <div className="mb-6">
                    <Image
                      src="/croma-logo.png"
                      alt="logo"
                      height={180}
                      width={360}
                      className="opacity-90"
                    />
                  </div>
                  <h1 className="text-2xl font-semibold text-gray-800 mb-2">
                    Welcome to Your Personal Assistant!
                  </h1>
                  <p className="text-gray-600 mb-6">
                    Start interacting with the chat to get insights tailored
                    just for you.
                  </p>
                  <Button size="md" color="primary" onClick={() => {}}>
                    Start Now
                  </Button>
                </div>
              </div>
            )}
          </div>
          {children}
        </main>

        <footer className="w-full bg-white z-20">
          <div className="flex justify-center mb-4">
            <SearchContainer addPromptsToList={addPromptsToList} />
          </div>
        </footer>
      </body>
    </html>
  );
}
