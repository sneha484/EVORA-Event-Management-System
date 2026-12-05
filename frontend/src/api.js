const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api";

export function getToken() { return localStorage.getItem("evora_access_token"); }
export function setTokens(data) {
  localStorage.setItem("evora_access_token", data.access);
  localStorage.setItem("evora_refresh_token", data.refresh);
}
export function clearSession() {
  localStorage.removeItem("evora_access_token");
  localStorage.removeItem("evora_refresh_token");
}
export async function api(path, options = {}) {
  const token = getToken();
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(options.headers || {}) },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.detail || Object.values(data).flat().join(" ") || "Please check that the Evora backend is running.");
  return data;
}
