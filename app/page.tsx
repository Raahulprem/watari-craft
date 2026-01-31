"use client";
import SearchContainer from "@/components/organisms/SearchContainer";
import ResultOutline from "@/components/templates/ResultOutline";
import { Inter } from "next/font/google";
import { useState } from "react";

const DefaultMainContent: React.FC = () => {
  return (
    <div>
      <h2>This is the main content</h2>
      <p>Replace this content with your specific implementation.</p>
    </div>
  );
};

const PossibleActions: React.FC = () => {
  return (
    <div>
      <h2>This is the possible actions</h2>
      <p>Replace this content with your specific implementation.</p>
    </div>
  );
};
const inter = Inter({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export default function Home() {
  const [prompts, setPrompts] = useState<string[]>([]);

  const addPromptsToList = (prompt: string) => {
    setPrompts([...prompts, prompt]);
  };
  return (
    <div className="">
      {/* <div className="relative flex-1 overflow-y-auto container w-[75%] mx-auto no-scrollbar bg-[#fffdfd]">
        {prompts.map((item) => (
          <div className="z-[1]">
            <ResultOutline queryTitle={item}>
              <DefaultMainContent />
              <PossibleActions />
            </ResultOutline>
          </div>
        ))}
      </div> */}
      {/* <div
        className={`${inter.className} no-scrollbar fixed flex w-full flex-col h-fit bottom-0`}
      >
        <footer className="w-full bg-white z-[20] ">
          <div className="flex justify-center mb-4 h-full">
            <SearchContainer />
          </div>
        </footer>
      </div> */}
    </div>
  );
}
