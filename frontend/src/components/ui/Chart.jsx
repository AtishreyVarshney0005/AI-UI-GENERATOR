export default function Chart({ data = [] }) {
  return (
    <div>
      {data.map((v, i) => (
        <div key={i}>Bar {i + 1}: {v}</div>
      ))}
    </div>
  );
}