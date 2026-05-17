import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import chatRoute from "./routes/chat.js";

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/chat", chatRoute);

app.listen(3001, () => {
  console.log("Server started on port 3001");
});