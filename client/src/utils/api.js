import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3001"
});

export const sendMessageToAgent = async (payload) => {
  return API.post("/api/chat", payload);
};