"use client";
import { Button } from "@nextui-org/button";
import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from "@nextui-org/dropdown";
import { EllipsisVertical } from "lucide-react";
import React from "react";

const ResultOutline = ({
  queryTitle,
  children,
}: {
  queryTitle: string;
  children: React.ReactNode;
}) => {
  const [mainContent, possibleActions] = React.Children.toArray(children);

  return (
    <div className="p-8 rounded-xl flex flex-col">
      <div className="text-md font-medium text-[#404040] ml-8 py-1 border-2 border-zinc-400 w-fit px-4 border-b-0 rounded-t-md">
        <span>{queryTitle}</span>
      </div>

      <div className="flex w-full gap-4">
        <div className="flex flex-col w-full">
          <div className="border-2 min-h-[400px] rounded-xl z-10 bg-white border-zinc-400">
            {mainContent}
          </div>
          <div className="border-2 p-4 pt-8 rounded-br-xl rounded-bl-xl -mt-6 bg-[#91989610] border-primary m-4">
            <span className="text-base font-semibold">Possible Actions:</span>
            {possibleActions}
          </div>
        </div>
        <span>
          <Dropdown placement="bottom-start">
            <DropdownTrigger>
              <Button
                variant="bordered"
                size="sm"
                style={{
                  padding: "4px",
                  minWidth: "24px",
                  width: "28px",
                  height: "28px",
                  border: "1px #000 solid",
                  borderRadius: "6px",
                }}
                isIconOnly
              >
                <EllipsisVertical size="16" />
              </Button>
            </DropdownTrigger>
            <DropdownMenu className="text-teal-900" variant="faded">
              <DropdownItem>Compare Region</DropdownItem>
              <DropdownItem>Compare History</DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </span>
      </div>
    </div>
  );
};

export default ResultOutline;
