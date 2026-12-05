import client from "../db/db.js";

export async function getCompanies() {
  const response = await client.query("SELECT * FROM companies");
  return response.rows;
}

export async function addCompany(companyName, domain, vacancy, status) {
  try {
    const response = await client.query(
      "INSERT INTO companies (company_name, domains, vacancies, status) VALUES($1, $2, $3, $4) RETURNING * ",
      [companyName, domain, vacancy, status],
    );
    return response.rows[0];
  } catch (error) {
    throw error;
  }
}
