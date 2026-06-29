import { ArrowRight } from "lucide-react";
import { Badge } from "../Badge/Badge";

export function SearchResult({ title, description, category, severity, href }) {
  return (
    <a
      href={href}
      className="block rounded-2xl border border-zinc-800 bg-zinc-950 p-5 text-white transition hover:-translate-y-1 hover:border-blue-500/60"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-black">{title}</h3>
          <p className="mt-2 leading-7 text-zinc-400">{description}</p>
        </div>

        <ArrowRight size={18} className="text-zinc-500" />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {category && <Badge tone="primary">{category}</Badge>}
        {severity && <Badge tone={severity === "high" ? "danger" : severity === "medium" ? "warning" : "success"}>{severity}</Badge>}
      </div>
    </a>
  );
}