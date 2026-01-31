"use client";
import { suggestionPrompts } from "@/data/data";
import { scrollDown } from "@/utils/helpers";
import { Button } from "@nextui-org/button";
import { Input } from "@nextui-org/input";
import { Tab, Tabs } from "@nextui-org/tabs";
import clsx from "clsx";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronUp } from "lucide-react";
import React, { ChangeEvent, useEffect, useRef, useState } from "react";

const SearchContainer: React.FC<{
  addPromptsToList: (prompt: string) => void;
  onPromptExecute?: (prompt: string) => void; // New prop for callback
}> = ({ addPromptsToList, onPromptExecute }) => {
  if (typeof addPromptsToList !== "function") {
    throw new Error("addPromptsToList must be a function.");
  }

  const [prompt, setPrompt] = useState("");
  const [showTabs, setShowTabs] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleInput = (e: ChangeEvent<HTMLInputElement>) => {
    setPrompt(e.target.value);
  };

  const promptExecute = () => {
    setShowTabs(false);
    addPromptsToList(prompt);
    setTimeout(() => {
      scrollDown();
    }, 400);

    // Trigger the parent callback if provided
    if (onPromptExecute) {
      onPromptExecute(prompt);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setShowTabs(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const allowedSuggestions = [
    "Which groups and categories are underperforming?",
    "What products are driving higher footfall?",
    "Which products should I promote to boost underperforming categories?",
  ];

  return (
    <div
      className="relative flex flex-col justify-center w-full max-w-screen-md h-full"
      ref={containerRef}
    >
      <motion.div
        className="absolute mb-80 left-0 w-full bg-white px-3 pt-3 rounded-xl z-[10] overflow-hidden border-1"
        initial={{ height: 0, opacity: 0 }}
        animate={
          showTabs ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }
        }
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <Tabs variant="underlined">
          {suggestionPrompts.map((item, index) => (
            <Tab title={item.category} key={index}>
              <div>
                {item.suggestions.map((suggestion, index) => (
                  <div
                    key={index}
                    className={clsx({
                      "p-2 hover:bg-primary/20 hover:rounded-lg": true,
                      "border-b-1": !(index === item.suggestions.length - 1),
                    })}
                  >
                    <div
                      className="flex justify-between items-center cursor-pointer"
                      style={{
                        opacity: allowedSuggestions.includes(suggestion)
                          ? 1
                          : 0.4,
                      }}
                      onClick={() =>
                        allowedSuggestions.includes(suggestion) &&
                        setPrompt(suggestion)
                      }
                    >
                      <span className="text-sm">{suggestion}</span>
                      <Button
                        isIconOnly
                        color="primary"
                        variant={
                          allowedSuggestions.includes(suggestion)
                            ? "ghost"
                            : "faded"
                        }
                        size="sm"
                        disabled={!allowedSuggestions.includes(suggestion)}
                        style={{
                          padding: "4px",
                          minWidth: "24px",
                          width: "28px",
                          height: "28px",
                        }}
                        onClick={() => setPrompt(suggestion)}
                      >
                        <ArrowUpRight size="16" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Tab>
          ))}
        </Tabs>
      </motion.div>

      <div className="flex items-center gap-3 mt-4">
        <Input
          placeholder="Enter Prompt"
          size="md"
          variant="faded"
          color="primary"
          value={prompt}
          onFocus={() => setShowTabs(true)}
          onChange={handleInput}
          isClearable
          onClear={() => setPrompt("")}
        />
        <Button
          isIconOnly
          size="sm"
          color="primary"
          isDisabled={!prompt.length}
          onClick={promptExecute}
        >
          <ChevronUp color="#ffffff" />
        </Button>
      </div>
    </div>
  );
};

export default SearchContainer;
