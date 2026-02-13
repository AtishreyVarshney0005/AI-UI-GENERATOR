export default function CodePanel({ code, explanation }) {
  return (
    <div style={{ width: "35%", padding: 10 }}>
      <pre>{code}</pre>
      <p>{explanation}</p>
    </div>
  );
}