import { cn } from "../../utils/cn";

export function TerminalWindow({
  title = "terminal",
  lines = [],
  className,
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-zinc-800 bg-black text-white shadow-2xl",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-950 px-4 py-3">
        <div className="flex gap-2">
          <span className="h-3 w-3 rounded-full bg-red-500" />
          <span className="h-3 w-3 rounded-full bg-yellow-500" />
          <span className="h-3 w-3 rounded-full bg-green-500" />
        </div>

        <p className="font-mono text-xs font-bold text-zinc-500">{title}</p>

        <div className="w-12" />
      </div>

      <pre className="overflow-x-auto p-5 font-mono text-sm leading-7 text-zinc-300">
        {lines.map((line, index) => (
          <div key={index}>
            <span className="text-blue-400">$ </span>
            {line}
          </div>
        ))}
      </pre>
    </div>
  );
}