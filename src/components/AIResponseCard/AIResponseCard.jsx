import { Card } from "../Card/Card";
import { Badge } from "../Badge/Badge";

export function AIResponseCard({
  title = "AI Response",
  summary,
  steps = [],
  confidence,
}) {
  return (
    <Card glass>
      <div className="flex flex-wrap justify-between gap-3">
        <h2 className="text-2xl font-black text-white">{title}</h2>

        {confidence && (
          <Badge tone="primary">{Math.round(confidence * 100)}% confidence</Badge>
        )}
      </div>

      {summary && <p className="mt-4 leading-7 text-zinc-300">{summary}</p>}

      {steps.length > 0 && (
        <ol className="mt-5 list-decimal space-y-3 pl-5 text-zinc-300">
          {steps.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      )}
    </Card>
  );
}