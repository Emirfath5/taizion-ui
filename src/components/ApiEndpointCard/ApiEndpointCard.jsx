import { Badge } from "../Badge/Badge";
import { Card } from "../Card/Card";

const methodTone = {
  GET: "success",
  POST: "primary",
  PUT: "warning",
  PATCH: "warning",
  DELETE: "danger",
};

export function ApiEndpointCard({ method = "GET", path, description }) {
  return (
    <Card hover>
      <div className="flex flex-wrap items-center gap-3">
        <Badge tone={methodTone[method] || "default"}>{method}</Badge>
        <code className="text-sm font-bold text-white">{path}</code>
      </div>

      {description && (
        <p className="mt-3 leading-7 text-zinc-400">{description}</p>
      )}
    </Card>
  );
}