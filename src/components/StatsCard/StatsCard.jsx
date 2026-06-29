import { cn } from "../../utils/cn";

export function StatsCard({ label, value, change, icon, className }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-zinc-800 bg-zinc-950 p-5 text-white",
        className
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-bold text-zinc-400">{label}</p>
        {icon && <div className="text-blue-400">{icon}</div>}
      </div>

      <div className="mt-3 text-3xl font-black">{value}</div>

      {change && (
        <p className="mt-2 text-sm font-bold text-zinc-400">{change}</p>
      )}
    </div>
  );
}