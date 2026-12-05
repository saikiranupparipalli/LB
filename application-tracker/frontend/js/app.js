import { fetchGetCompanies, fetchAddCompany } from "./api.js";

let companies = [];

function renderStats() {
  document.getElementById("stat-companies").textContent = companies.length;
  document.getElementById("stat-pending").textContent = companies.filter(
    (c) => c.status === "PENDING",
  ).length;
  /* Commented out until Features 2 & 3
      document.getElementById("stat-vacancies").textContent = state.roles.reduce((sum, r) => sum + r.available_vacancies, 0);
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
