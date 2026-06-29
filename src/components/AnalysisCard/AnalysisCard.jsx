import { Card } from "../Card/Card";
import { Badge } from "../Badge/Badge";
import { ConfidenceMeter } from "../ConfidenceMeter/ConfidenceMeter";
import { FixSteps } from "../FixSteps/FixSteps";

export function AnalysisCard({ result }) {
  if (!result) return null;

  return (
    <Card glass>
      <div className="border-b border-zinc-800 pb-5">
        <p className="text-sm font-bold uppercase tracking-wide text-zinc-500">
          Matched Rule
        </p>

        <h2 className="mt-2 text-3xl font-black text-white">
          {result.matched_rule || "Unknown Error"}
        </h2>

        <div className="mt-4 flex flex-wrap gap-2">
          <Badge tone="primary">{result.category}</Badge>
          <Badge
            tone={
              result.severity === "high"
                ? "danger"
                : result.severity === "medium"
                ? "warning"
                : "success"
            }
          >
            {result.severity}
          </Badge>
        </div>
      </div>

      <div className="mt-6">
        <ConfidenceMeter value={result.confidence || 0} />
      </div>

      <section className="mt-6">
        <h3 className="mb-2 text-lg font-black text-white">Likely Cause</h3>
        <p className="leading-7 text-zinc-300">{result.likely_cause}</p>
      </section>

      <section className="mt-6">
        <FixSteps steps={result.fix_steps || []} />
      </section>

      <section className="mt-6">
        <FixSteps steps={result.prevention || []} title="Prevention" />
      </section>
    </Card>
  );
}