import { useState } from "react";
import { generateUI } from "../services/api";

export default function ChatPanel({ onNewVersion }) {
  const [message, setMessage] = useState("");

  const generate = async () => {
    const res = await generateUI(message);

    onNewVersion({
      code: res.data.code,
      explanation: res.data.explanation
    });
  };

  return (
    <div style={{ width: "30%", padding: 10 }}>
      <h3>AI Chat</h3>

      <textarea
        rows="6"
        style={{ width: "100%" }}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={generate}>
        Generate / Modify UI
      </button>
    </div>
  );
}