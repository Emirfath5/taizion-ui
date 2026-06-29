export function ActivityFeed({ items = [] }) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
      <div className="space-y-4">
        {items.map((item, index) => (
          <div key={index} className="border-b border-zinc-800 pb-4 last:border-0 last:pb-0">
            <p className="font-bold text-white">{item.title}</p>
            {item.description && (
              <p className="mt-1 text-sm text-zinc-400">{item.description}</p>
            )}
            {item.time && (
              <p className="mt-2 text-xs font-bold uppercase tracking-wide text-zinc-600">
                {item.time}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}