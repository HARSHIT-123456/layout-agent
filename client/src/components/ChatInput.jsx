import { useState } from "react";

export default function ChatInput({
  onSend,
  loading
}) {

  const [text, setText] = useState("");

  const handleSubmit = () => {

    if (!text.trim()) return;

    onSend(text);

    setText("");
  };

  return (
    <div>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type instruction..."
        style={{
          width: "100%",
          padding: "10px"
        }}
      />

      <button
        onClick={handleSubmit}
        disabled={loading}
        style={{
          marginTop: "10px",
          width: "100%",
          padding: "10px"
        }}
      >
        {loading ? "Loading..." : "Send"}
      </button>

    </div>
  );
}