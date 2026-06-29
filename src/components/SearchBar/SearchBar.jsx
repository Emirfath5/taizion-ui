"use client";

import { Search } from "lucide-react";
import { cn } from "../../utils/cn";

export function SearchBar({ value, onChange, onSubmit, placeholder, className }) {
  return (
    <form onSubmit={onSubmit} className={cn("relative w-full", className)}>
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />

      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder || "Search..."}
        className="w-full rounded-2xl border border-zinc-800 bg-zinc-950 py-4 pl-12 pr-4 text-white outline-none placeholder:text-zinc-600 focus:border-blue-500"
      />
    </form>
  );
}