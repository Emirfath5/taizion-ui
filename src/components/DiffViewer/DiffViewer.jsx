export function DiffViewer({ lines = [] }) {
  return (
    <pre className="overflow-x-auto rounded-2xl border border-zinc-800 bg-black p-5 text-sm leading-7">
      {lines.map((line, index) => {
        const tone =
          line.startsWith("+")
            ? "text-green-400"
            : line.startsWith("-")
            ? "text-red-400"
            : "text-zinc-400";

        return (
          <div key={index} className={tone}>
            {line}
          </div>
        );
      })}
    </pre>
  );
}