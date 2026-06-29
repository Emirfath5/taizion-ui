"use client";

import { useEffect, useState } from "react";
import { cn } from "../../utils/cn";

export function LogStream({
  logs = [],
  interval = 600,
  title = "Live logs",
  className,
}) {
  const [visibleLogs, setVisibleLogs] = useState([]);

  useEffect(() => {
    setVisibleLogs([]);

    if (!logs.length) return;

    let index = 0;

    const timer = setInterval(() => {
      setVisibleLogs((prev) => [...prev, logs[index]]);
      index += 1;

      if (index >= logs.length) {
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [logs, interval]);

  return (
    <div
      className={cn(
        "rounded-2xl border border-zinc-800 bg-black p-5 text-white",
        className
      )}
    >
      <div className="mb-4 flex items-center justify-between">
        <p className="font-black">{title}</p>
        <span className="rounded-full border border-green-500/40 bg-green-500/10 px-3 py-1 text-xs font-bold text-green-300">
          streaming
        </span>
      </div>

      <div className="min-h-[160px] space-y-2 font-mono text-sm">
        {visibleLogs.map((log, index) => (
          <div key={index} className="text-zinc-300">
            <span className="text-zinc-600">
              {String(index + 1).padStart(2, "0")} |
            </span>{" "}
            {log}
          </div>
        ))}
      </div>
    </div>
  );
}