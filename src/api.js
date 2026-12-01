// Endpoint paths for the dashboard. Implement request and response handling in your components or custom hook.
export const API_BASE = import.meta.env.VITE_API_BASE || `${import.meta.env.BASE_URL}api`;
export const ENDPOINTS = { summary: `${API_BASE}/summary.json`, transactions: `${API_BASE}/transactions.json` };
