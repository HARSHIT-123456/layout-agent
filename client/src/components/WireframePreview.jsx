export default function WireframePreview({ layout }) {

  const rootId = layout.rootNodes[0];

  const artboard = layout.nodes[rootId];

  return (
    <div
      style={{
        position: "relative",
        width: "400px",
        height: "400px",
        border: "2px solid black",
        background: "#f9fafb",
        overflow: "hidden"
      }}
    >

      {artboard.children.map((id) => {

        const node = layout.nodes[id];

        return (
          <div
            key={id}
            style={{
              position: "absolute",

              left: `${node.nx * 100}%`,
              top: `${node.ny * 100}%`,

              width: `${node.nw * 100}%`,
              height: `${node.nh * 100}%`,

              background:
                node.type === "text"
                  ? "#facc15"
                  : "#60a5fa",

              border: "1px solid black",

              padding: "4px",

              fontSize: "12px"
            }}
          >
            {node.data?.content || node.name}
          </div>
        );
      })}
    </div>
  );
}