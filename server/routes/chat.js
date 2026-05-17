import express from "express";

const router = express.Router();

router.post("/", async (req, res) => {

  const { message, layout } = req.body;

  const updated = structuredClone(layout);

  const rootId = updated.rootNodes[0];

  const artboard = updated.nodes[rootId];

  const lowerMessage = message.toLowerCase();

  // CONVERT TO 9:16
  if (
    lowerMessage.includes("9:16") ||
    lowerMessage.includes("9 by 16") ||
    lowerMessage.includes("story")
  ) {

    artboard.width = 1080;
    artboard.height = 1920;

    artboard.children.forEach((childId) => {

      const node = updated.nodes[childId];

      node.x = node.nx * 1080;
      node.y = node.ny * 1920;

      node.width = node.nw * 1080;
      node.height = node.nh * 1920;
    });
  }

  // MOVE HEADLINE
  if (lowerMessage.includes("headline")) {

    const headline = updated.nodes["headline"];

    headline.ny = 0.05;

    headline.y = artboard.height * 0.05;
  }

  // SMALLER
  if (lowerMessage.includes("smaller")) {

    const headline = updated.nodes["headline"];

    headline.style.fontSize =
      headline.style.fontSize * 0.8;
  }

  res.json({
    explanation: "Layout updated successfully",
    updatedLayout: updated
  });
});

export default router;