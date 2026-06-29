export function Pagination({ page = 1, totalPages = 1, onPrev, onNext }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <button
        onClick={onPrev}
        disabled={page <= 1}
        className="rounded-xl border border-zinc-800 px-4 py-2 font-bold text-white disabled:opacity-40"
      >
        Previous
      </button>

      <span className="text-sm font-bold text-zinc-400">
        Page {page} of {totalPages}
      </span>

      <button
        onClick={onNext}
        disabled={page >= totalPages}
        className="rounded-xl border border-zinc-800 px-4 py-2 font-bold text-white disabled:opacity-40"
      >
        Next
      </button>
    </div>
  );
}