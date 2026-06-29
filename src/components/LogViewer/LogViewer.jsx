import { CodeBlock } from "../CodeBlock/CodeBlock";

export function LogViewer({ logs = "" }) {
  return <CodeBlock code={logs} language="log" />;
}