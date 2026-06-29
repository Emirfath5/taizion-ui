import { Badge } from "../Badge/Badge";
import { Card } from "../Card/Card";

export function ErrorCard({ name, category, severity, description }) {
  return (
    <Card hover>
      <div className="flex flex-wrap justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-white">{name}</h2>
          <p className="mt-2 leading-7 text-zinc-400">{description}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {category && <Badge tone="primary">{category}</Badge>}
          {severity && (
            <Badge
              tone={
                severity === "high"
                  ? "danger"
                  : severity === "medium"
                  ? "warning"
                  : "success"
              }
            >
              {severity}
            </Badge>
          )}
        </div>
      </div>
    </Card>
  );
}