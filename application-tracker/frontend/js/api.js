export const API_BASE = "http://localhost:8008";

export async function checkBackendHealth() {
  const res = await fetch(`${API_BASE}/health`);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return res.json();
}

export async function fetchGetCompanies() {
  const res = await fetch(`${API_BASE}/api/companies`);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return res.json();
}

export async function fetchAddCompany(companyName, domain, vacancy, status) {
  const res = await fetch(`${API_BASE}/api/addcompany`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ companyName, vacancy, domain, status }),
  });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return res.json();
}

// ---Job roles---

export async function fetchGetroles() {
  const response = await fetch(`${API_BASE}/api/roles`);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return response.json();
}

export async function fetchAddRole(domain, vacancy) {
  const response = await fetch(`${API_BASE}/api/addrole`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ domain, vacancy }),
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return response.json();
}
// --- applications ---
export async function fetchGetApplication() {
  const response = await fetch(`${API_BASE}/api/applications`);
  if (!response.ok) {
    throw new Error(`HTTP${response.status}`);
  }
  return response.json();
}

export async function fetchAddApplication(
  candidateName,
  qualification,
  rolesId,
  companiesId,
) {
  const response = await fetch(`${API_BASE}/api/addapplication`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      candidateName,
      qualification,
      rolesId,
      companiesId,
    }),
  });
  if (!response.ok) {
    throw new Error(`HTTP: ${response.status}`);
  }
  return response.json();
}
