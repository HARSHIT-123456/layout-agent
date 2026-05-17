export default function JsonViewer({ layout }) {

  return (
    <pre
      style={{
        background: "#f3f4f6",
        padding: "10px",
        height: "400px",
        overflow: "auto",
        fontSize: "12px"
      }}
    >
      {JSON.stringify(layout, null, 2)}
    </pre>
  );
}