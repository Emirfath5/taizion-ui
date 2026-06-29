import { cn } from "../../utils/cn";

const tones = {
  default: "border-zinc-800 bg-zinc-950 text-zinc-300",
  success: "border-green-500/40 bg-green-500/10 text-green-200",
  warning: "border-yellow-500/40 bg-yellow-500/10 text-yellow-200",
  danger: "border-red-500/40 bg-red-500/10 text-red-200",
  info: "border-blue-500/40 bg-blue-500/10 text-blue-200",
};

export function Alert({ title, children, tone = "default", className }) {
  return (
    <div className={cn("rounded-2xl border p-5", tones[tone], className)}>
      {title && <h3 className="font-black">{title}</h3>}
      <div className="mt-2 leading-7">{children}</div>
    </div>
  );
}