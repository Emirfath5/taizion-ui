import { CodeBlock } from "../CodeBlock/CodeBlock";

export function JsonViewer({ data }) {
  const formatted = JSON.stringify(data, null, 2);
  return <CodeBlock code={formatted} language="json" />;
}