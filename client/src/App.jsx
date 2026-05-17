import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";
import JsonViewer from "./components/JsonViewer";
import WireframePreview from "./components/WireframePreview";

import { useLayoutAgent } from "./hooks/useLayoutAgent";

function App() {

  const {
    layout,
    messages,
    loading,
    sendMessage
  } = useLayoutAgent();

  return (
    <div
      style={{
        display: "flex",
        height: "100vh"
      }}
    >

      {/* LEFT PANEL */}
      <div
        style={{
          width: "30%",
          borderRight: "1px solid #ddd",
          display: "flex",
          flexDirection: "column",
          padding: "20px"
        }}
      >

        <h2>Layout Agent</h2>

        <ChatWindow messages={messages} />

        <ChatInput
          onSend={sendMessage}
          loading={loading}
        />

      </div>

      {/* RIGHT PANEL */}
      <div
        style={{
          width: "70%",
          padding: "20px",
          overflow: "auto"
        }}
      >

        <h2>Wireframe Preview</h2>

        <WireframePreview layout={layout} />

        <h2>JSON Layout</h2>

        <JsonViewer layout={layout} />

      </div>
    </div>
  );
}

export default App;