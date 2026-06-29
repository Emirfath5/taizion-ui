"use client";

import { motion } from "motion";
import { cn } from "../../utils/cn";

export function GlassCard({
  children,
  className,
  blur = "20px",
  opacity = 0.05,
}) {
  return (
    <motion.div
      whileHover={{
        y: -5,
        scale: 1.01,
    }}
      transition={{
        duration: .25
      }}
      className={cn(
        "relative overflow-hidden rounded-3xl border border-white/10",
        className
      )}
      style={{
        backdropFilter: `blur(${blur})`,
        background: `rgba(255,255,255,${opacity})`
      }}
    >
      {children}
    </motion.div>
  );
}