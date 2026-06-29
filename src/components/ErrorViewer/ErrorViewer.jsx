import { Badge } from "../Badge/Badge";
import { Card } from "../Card/Card";

export function ErrorViewer({ title, message, category, severity, steps = [] }) {
  return (
    <Card>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-2xl font-black text-white">{title}</h2>
          <p className="mt-2 text-zinc-400">{message}</p>
        </div>

        <div className="flex gap-2">
          {category && <Badge tone="primary">{category}</Badge>}
          {severity && <Badge tone="danger">{severity}</Badge>}
        </div>
      </div>

      {steps.length > 0 && (
        <ol className="mt-5 list-decimal space-y-2 pl-5 text-zinc-300">
          {steps.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      )}
    </Card>
  );
}