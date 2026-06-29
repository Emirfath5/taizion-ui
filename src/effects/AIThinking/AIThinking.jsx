"use client";

import { motion } from "motion/react";
import { BrainCircuit } from "lucide-react";
import { cn } from "../../utils/cn";

export function AIThinking({
  label = "AI is analyzing",
  subtext = "Finding likely cause, fixes, and prevention steps.",
  className,
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-zinc-800 bg-zinc-950 p-5 text-white",
        className
      )}
    >
      <div className="flex items-center gap-3">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="rounded-xl border border-blue-500/30 bg-blue-500/10 p-3 text-blue-300"
        >
          <BrainCircuit size={22} />
        </motion.div>

        <div>
          <p className="font-black">{label}</p>
          <p className="mt-1 text-sm text-zinc-400">{subtext}</p>
        </div>
      </div>

      <div className="mt-5 flex gap-2">
        {[0, 1, 2].map((dot) => (
          <motion.span
            key={dot}
            animate={{ opacity: [0.25, 1, 0.25], y: [0, -4, 0] }}
            transition={{
              repeat: Infinity,
              duration: 1.2,
              delay: dot * 0.15,
            }}
            className="h-2 w-2 rounded-full bg-blue-400"
          />
        ))}
      </div>
    </div>
  );
}