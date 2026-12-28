export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080"
).replace(/\/$/, "");

export const getApiUrl = (resource) =>
  `${API_BASE_URL}/${resource.replace(/^\/|\/$/g, "")}`;
