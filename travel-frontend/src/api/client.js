import axios from "axios";

function pickBaseUrl() {
  const envUrl =
    (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_API_URL) || // Vite
    (typeof process !== "undefined" && process.env && process.env.VITE_API_URL) ||              // Node/Jest
    (typeof window !== "undefined" && window.__API_URL__) ||                                   // runtime injection
    "http://localhost:8080";                                                                    // fallback

  // remove trailing slash
  return envUrl.replace(/\/+$/, "");
}

export const api = axios.create({
  baseURL: pickBaseUrl(),
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
  // withCredentials: true, // uncomment if you use cookies/auth
});

// Optional: tiny logger to see what URL you're actually calling in dev
if (typeof window !== "undefined") {
  api.interceptors.request.use((cfg) => {
    console.debug(`[api] ${cfg.method?.toUpperCase()} ${cfg.baseURL}${cfg.url}`);
    return cfg;
  });
}