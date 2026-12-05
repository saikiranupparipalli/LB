import {
  fetchGetCompanies,
  fetchAddCompany,
  fetchGetroles,
  fetchAddRole,
} from "./api.js";

let companies = [];
let roles = [];

function renderStats() {
  document.getElementById("stat-companies").textContent = companies.length;
  document.getElementById("stat-pending").textContent = companies.filter(
    (c) => c.status === "PENDING",
  ).length;
  document.getElementById("stat-vacancies").textContent = roles.reduce(
    (sum, r) => sum + Number(r.available_vacancies || 0),
    0,
  );
  /* Commented out until Feature 3
      document.getElementById("stat-applications").textContent = state.applications.length;
      */
}
function renderCompanies() {
  const q = document.getElementById("search-companies").value.toLowerCase();
  const rows = companies.filter(
    (c) =>
      c.company_name.toLowerCase().includes(q) ||
      c.domains.toLowerCase().includes(q),
  );
  document.getElementById("companies-tbody").innerHTML = rows
    .map(
      (c) => `
          <tr>
            <td class="muted">#${c.id}</td>
            <td><strong>${c.company_name}</strong></td>
            <td><span class="tag">${c.domains}</span></td>
            <td>${c.vacancies}</td>
            <td><span class="status-pill status-${c.status}">${c.status}</span></td>
          </tr>`,
    )
    .join("");
}
async function loadCompanies() {
  try {
    const res = await fetchGetCompanies();
    console.log(res);
    companies = res.message;
    renderStats();
    renderCompanies();
  } catch (error) {
    throw error;
  }
}
loadCompanies();

// Handle Add Company form submission
document.getElementById("company-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const companyName = document.getElementById("comp-name").value.trim();
  const domain = document.getElementById("comp-domain").value.trim();
  const vacancy = Number(document.getElementById("comp-vacancies").value);
  const status = document.getElementById("comp-status").value;

  try {
    const res = await fetchAddCompany(companyName, domain, vacancy, status);
    companies.push(res.message);
    e.target.reset();
    renderStats();
    renderCompanies();
  } catch (error) {
    console.error("Failed to add company:", error);
  }
});

// Filter companies table as user types
document.getElementById("search-companies").addEventListener("input", renderCompanies);

// Tab switching between active panels (e.g., Companies and Job Roles)
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`panel-${btn.dataset.tab}`).classList.add("active");
  });
});

// --- Job Roles ---
function renderRoles() {
  const q = document.getElementById("search-roles").value.toLowerCase();
  const rows = roles.filter((r) => r.domain_name.toLowerCase().includes(q));
  document.getElementById("roles-tbody").innerHTML = rows
    .map(
      (r) => `
          <tr>
            <td class="muted">#${r.id}</td>
            <td><strong>${r.domain_name}</strong></td>
            <td>${r.available_vacancies}</td>
          </tr>`,
    )
    .join("");
}

async function loadRoles() {
  try {
    const res = await fetchGetroles();
    roles = res.message;
    renderStats();
    renderRoles();
  } catch (error) {
    console.error("Failed to load roles:", error);
  }
}
loadRoles();

document.getElementById("role-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const domain = document.getElementById("role-name").value.trim();
  const vacancy = Number(document.getElementById("role-vacancies").value);

  try {
    const res = await fetchAddRole(domain, vacancy);
    roles.push(res.message);
    e.target.reset();
    renderStats();
    renderRoles();
  } catch (error) {
    console.error("Failed to add role:", error);
  }
});

document.getElementById("search-roles").addEventListener("input", renderRoles);
