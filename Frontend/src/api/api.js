import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/',
});

export const getBackendAssetUrl = (assetPath) => {
  const value = String(assetPath || "").trim();
  if (!value) return "";
  if (/^(https?:|blob:|data:)/i.test(value)) return value;

  const configuredBase = api.defaults.baseURL || window.location.origin;
  const backendOrigin = new URL(configuredBase, window.location.origin).origin;
  return new URL(value.replace(/^\/+/, ""), `${backendOrigin}/`).toString();
};

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;