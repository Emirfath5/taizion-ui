import { cn } from "../../utils/cn";

export function Input({ className, error = false, ...props }) {
  return (
    <input
      className={cn(
        "w-full rounded-xl border bg-zinc-950 px-4 py-3 text-white outline-none placeholder:text-zinc-600",
        error ? "border-red-500" : "border-zinc-800 focus:border-blue-500",
        className
      )}
      {...props}
    />
  );
}