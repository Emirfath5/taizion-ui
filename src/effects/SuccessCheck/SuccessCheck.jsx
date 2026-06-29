"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";
import { cn } from "../../utils/cn";

export function SuccessCheck({
  label = "Success",
  message = "The action completed successfully.",
  className,
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-green-500/30 bg-green-500/10 p-5 text-green-100",
        className
      )}
    >
      <div className="flex items-center gap-3">
        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 18 }}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-green-500 text-black"
        >
          <Check size={24} strokeWidth={4} />
        </motion.div>

        <div>
          <p className="font-black">{label}</p>
          <p className="mt-1 text-sm text-green-200/80">{message}</p>
        </div>
      </div>
    </div>
  );
}