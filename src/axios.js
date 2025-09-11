// src/axios.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api", // Laravel backend
  withCredentials: true, // allows sanctum cookies if you use them
  headers: {
    "Content-Type": "application/json",
    "Accept": "application/json",
  },
});

export default api;
