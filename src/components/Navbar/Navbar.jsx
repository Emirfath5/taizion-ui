import { cn } from "../../utils/cn";

export function Navbar({ brand = "Taizion", links = [], actions, className }) {
  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-zinc-800 bg-black/80 backdrop-blur-xl",
        className
      )}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <div className="font-black tracking-tight text-white">{brand}</div>

        <div className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-bold text-zinc-400 hover:bg-zinc-900 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">{actions}</div>
      </nav>
    </header>
  );
}