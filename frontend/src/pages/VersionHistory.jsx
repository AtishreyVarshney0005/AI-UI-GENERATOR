export default function VersionHistory({
  versions,
  currentIndex,
  onRollback
}) {
  return (
    <div
      style={{
        width: "15%",
        borderLeft: "1px solid #ccc",
        padding: 10
      }}
    >
      <h4>History</h4>

      {versions.length === 0 && (
        <p>No versions yet</p>
      )}

      {versions.map((_, index) => (
        <button
          key={index}
          onClick={() => onRollback(index)}
          style={{
            display: "block",
            width: "100%",
            marginBottom: 6,
            background:
              index === currentIndex ? "#ddd" : "#fff"
          }}
        >
          Version {index + 1}
        </button>
      ))}
    </div>
  );
}