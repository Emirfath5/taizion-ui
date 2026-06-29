export function ConfidenceMeter({ value = 0 }) {
  const percent = Math.round(value * 100);

  return (
    <div className="w-full">
      <div className="mb-2 flex justify-between text-sm font-bold text-zinc-400">
        <span>Confidence</span>
        <span>{percent}%</span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
        <div
          className="h-full rounded-full bg-blue-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}