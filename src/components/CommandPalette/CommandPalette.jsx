"use client";

import { useState } from "react";
import { Search } from "lucide-react";

export function CommandPalette({ commands = [] }) {
  const [query, setQuery] = useState("");

  const filtered = commands.filter((cmd) =>
    `${cmd.label} ${cmd.description || ""}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4">
      <div className="relative">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
        />

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search commands..."
          className="w-full rounded-xl border border-zinc-800 bg-black py-3 pl-11 pr-4 text-white outline-none focus:border-blue-500"
        />
      </div>

      <div className="mt-4 grid gap-2">
        {filtered.map((cmd) => (
          <button
            key={cmd.label}
            onClick={cmd.onSelect}
            className="rounded-xl border border-zinc-800 bg-black p-4 text-left hover:border-blue-500"
          >
            <div className="font-black text-white">{cmd.label}</div>
            {cmd.description && (
              <div className="mt-1 text-sm text-zinc-400">
                {cmd.description}
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}