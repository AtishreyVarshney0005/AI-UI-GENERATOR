import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

export const generateUI = (message) =>
  API.post("/ai/generate", { message });