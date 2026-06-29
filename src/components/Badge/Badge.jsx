import { cva } from "class-variance-authority";
import { cn } from "../../utils/cn";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wide",
  {
    variants: {
      tone: {
        default: "border-zinc-700 bg-black text-zinc-300",
        primary: "border-blue-500/50 bg-blue-500/10 text-blue-300",
        success: "border-green-500/50 bg-green-500/10 text-green-300",
        warning: "border-yellow-500/50 bg-yellow-500/10 text-yellow-300",
        danger: "border-red-500/50 bg-red-500/10 text-red-300",
      },
    },
    defaultVariants: {
      tone: "default",
    },
  }
);

export function Badge({ children, tone, className }) {
  return <span className={cn(badgeVariants({ tone }), className)}>{children}</span>;
}