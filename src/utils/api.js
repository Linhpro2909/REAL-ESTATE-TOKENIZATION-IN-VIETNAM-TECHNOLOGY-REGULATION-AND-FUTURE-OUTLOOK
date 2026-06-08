import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  timeout: 60000,
  headers: { "Content-Type": "application/json" },
});

export const analyzeToken = (data) => api.post("/simulator/analyze", data);
export const analyzeLegal = (data) => api.post("/legal/analyze", data);
export const sendChatMessage = (messages) =>
  api.post("/chat/message", { messages });

export default api;
