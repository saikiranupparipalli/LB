export const API_BASE = "http://localhost:8008";

export async function checkBackendHealth() {
  const res = await fetch(`${API_BASE}/health`);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return res.json();
}

export async function fetchGetCompanies(){
  const res = await fetch(`${API_BASE}/api/companies`)
  if(!res.ok){
    throw new Error(`HTTP ${res.status}`)
  }
  return res.json()
}