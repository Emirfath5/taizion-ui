import { cn } from "../../utils/cn";

export function Textarea({ className, error = false, ...props }) {
  return (
    <textarea
      className={cn(
        "min-h-[180px] w-full resize-y rounded-xl border bg-zinc-950 px-4 py-3 font-mono text-sm text-white outline-none placeholder:text-zinc-600",
        error ? "border-red-500" : "border-zinc-800 focus:border-blue-500",
        className
      )}
      {...props}
    />
  );
}