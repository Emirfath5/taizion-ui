import { cn } from "../../utils/cn";

export function Card({ children, className, glass = false, hover = false }) {
  return (
    <div
      className={cn(
        "rounded-2xl border p-6 transition-all",
        glass
          ? "border-white/10 bg-white/5 backdrop-blur-xl"
          : "border-zinc-800 bg-zinc-950",
        hover && "hover:-translate-y-1 hover:border-blue-500/60",
        className
      )}
    >
      {children}
    </div>
  );
}