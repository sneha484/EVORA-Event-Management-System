// Copy these helpers into a React, Vite, HTML, or JavaScript frontend.
const API_URL = "http://127.0.0.1:8000/api";

export async function signup(user) {
  return request("/signup/", { method: "POST", body: user });
}

export async function login(email, password) {
  const tokens = await request("/login/", { method: "POST", body: { email, password } });
  localStorage.setItem("access_token", tokens.access);
  localStorage.setItem("refresh_token", tokens.refresh);
  return tokens;
}

export async function getEvents() {
  return request("/events/");
}

export async function bookEvent(eventId) {
  return request("/register/", { method: "POST", body: { event_id: eventId }, protected: true });
}

export async function getProfile() {
  return request("/profile/", { protected: true });
}

async function request(path, { method = "GET", body, protected: needsToken = false } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (needsToken) headers.Authorization = `Bearer ${localStorage.getItem("access_token")}`;
  const response = await fetch(`${API_URL}${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
  const data = await response.json();
  if (!response.ok) throw new Error(data.detail || JSON.stringify(data));
  return data;
}
