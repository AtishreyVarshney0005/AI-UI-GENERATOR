export default function Modal({ title, children }) {
  return (
    <div style={{ border: "2px solid black", padding: 10 }}>
      <h3>{title}</h3>
      {children}
    </div>
  );
}