import axios from "axios";

// Centralized Axios instance pointing to JSON Server.
const axiosInstance = axios.create({
  baseURL: "http://localhost:5000",
  timeout: 8000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor — attach mock "session" header if present.
axiosInstance.interceptors.request.use((config) => {
  const session = localStorage.getItem("chatterbox_session");
  if (session) {
    config.headers["X-User-Id"] = JSON.parse(session).id;
  }
  return config;
});

// Response interceptor — normalize error shape for consumers.
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const normalized = {
      message:
        error.response?.data?.message ||
        error.message ||
        "Unexpected network error",
      status: error.response?.status || 0,
    };
    return Promise.reject(normalized);
  },
);

export default axiosInstance;
