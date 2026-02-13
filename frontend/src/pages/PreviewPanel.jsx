import { runCode } from "../utils/codeRunner";

export default function PreviewPanel({ code }) {
  return (
    <div style={{ width: "35%", padding: 10 }}>
      {runCode(code)}
    </div>
  );
}