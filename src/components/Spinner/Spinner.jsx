import { Loader2 } from "lucide-react";
import { cn } from "../../utils/cn";

export function Spinner({ className, size = 18 }) {
  return <Loader2 size={size} className={cn("animate-spin text-blue-500", className)} />;
}