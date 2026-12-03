// REFERENCE ONLY — do not copy for your own submission.
// Axios client for the Riverside FC API. VITE_API_URL can point to another
// server; by default the Vite proxy forwards /api to http://localhost:3000.

import axios from "axios";

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || "/api" });

// Turns an Axios error into the message sent by the API, when there is one.
export function errorMessage(err) {
  return err.response?.data?.error || err.message;
}

const authHeaders = (token) => ({ headers: { Authorization: `Bearer ${token}` } });

export async function loginUser({ email, password }) {
  try {
    const response = await api.post("/auth/login", { email, password });
    return response.data.token;
  } catch (err) {
    throw new Error(errorMessage(err));
  }
}

export async function getFixtures({ limit = 10, offset = 0 } = {}) {
  const response = await api.get("/fixtures", { params: { limit, offset } });
  return response.data.data;
}

export async function getSquad() {
  const response = await api.get("/squad");
  return response.data.data;
}

export async function getPlayer(id) {
  const response = await api.get(`/squad/${id}`);
  return response.data;
}

export async function getTickets(token) {
  const response = await api.get("/tickets", authHeaders(token));
  return response.data.data;
}

export async function buyTicket(token, { fixtureId, type }) {
  const response = await api.post("/tickets", { fixtureId, type }, authHeaders(token));
  return response.data;
}
