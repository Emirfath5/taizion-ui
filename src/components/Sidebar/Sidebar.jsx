import { cn } from "../../utils/cn";

export function Sidebar({ links = [], className }) {
  return (
    <aside
      className={cn(
        "hidden min-h-screen w-64 border-r border-zinc-800 bg-black p-4 md:block",
        className
      )}
    >
      <div className="grid gap-2">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="rounded-xl px-3 py-3 text-sm font-bold text-zinc-400 hover:bg-zinc-900 hover:text-white"
          >
            {link.label}
          </a>
        ))}
      </div>
    </aside>
  );
}