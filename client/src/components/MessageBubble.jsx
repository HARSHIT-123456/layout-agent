export default function MessageBubble({ message }) {

  const isUser = message.role === "user";

  return (
    <div
      style={{
        display: "flex",
        justifyContent: isUser ? "flex-end" : "flex-start",
        marginBottom: "10px"
      }}
    >
      <div
        style={{
          background: isUser ? "#2563eb" : "#e5e7eb",
          color: isUser ? "white" : "black",
          padding: "10px",
          borderRadius: "10px",
          maxWidth: "80%"
        }}
      >
        {message.content}
      </div>
    </div>
  );
}