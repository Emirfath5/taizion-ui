"use client";

import * as RadixTabs from "@radix-ui/react-tabs";
import { cn } from "../../utils/cn";

export function Tabs({ tabs = [], defaultValue, className }) {
  return (
    <RadixTabs.Root
      defaultValue={defaultValue || tabs[0]?.value}
      className={cn("w-full", className)}
    >
      <RadixTabs.List className="flex gap-2 border-b border-zinc-800">
        {tabs.map((tab) => (
          <RadixTabs.Trigger
            key={tab.value}
            value={tab.value}
            className="border-b-2 border-transparent px-4 py-3 text-sm font-bold text-zinc-400 data-[state=active]:border-blue-500 data-[state=active]:text-white"
          >
            {tab.label}
          </RadixTabs.Trigger>
        ))}
      </RadixTabs.List>

      {tabs.map((tab) => (
        <RadixTabs.Content key={tab.value} value={tab.value} className="pt-5">
          {tab.content}
        </RadixTabs.Content>
      ))}
    </RadixTabs.Root>
  );
}