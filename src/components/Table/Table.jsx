export function Table({ columns = [], rows = [] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead className="border-b border-zinc-800 bg-black">
            <tr>
              {columns.map((col) => (
                <th key={col.key} className="px-4 py-3 text-sm font-black text-zinc-400">
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr key={index} className="border-b border-zinc-900 last:border-0">
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-4 text-sm text-zinc-300">
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}