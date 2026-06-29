export function DocLayout({ title, description, sidebar, children }) {
  return (
    <div className="grid gap-6 md:grid-cols-[260px_1fr]">
      <aside className="hidden md:block">{sidebar}</aside>

      <main>
        <header className="mb-8 border-b border-zinc-800 pb-6">
          <h1 className="text-4xl font-black tracking-tight text-white">
            {title}
          </h1>

          {description && (
            <p className="mt-3 max-w-2xl leading-7 text-zinc-400">
              {description}
            </p>
          )}
        </header>

        <div className="space-y-6">{children}</div>
      </main>
    </div>
  );
}