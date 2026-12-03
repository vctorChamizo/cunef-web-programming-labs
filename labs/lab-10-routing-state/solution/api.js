// REFERENCE ONLY — do not copy for your own submission.
// src/api.js — the Axios client from Lab 9, configured with VITE_API_URL.

import axios from "axios";

export const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });
