"use client";

import { motion } from "motion";

export function HoverLift({ children }) {
  return (
    <motion.div
      whileHover={{
        y: -6,
        scale: 1.015,
    }}
      transition={{
        duration:.2
      }}
    >
      {children}
    </motion.div>
  );
}