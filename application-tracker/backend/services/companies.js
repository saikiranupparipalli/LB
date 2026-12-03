import client from "../db/db.js";

export async function getCompanies() {
  const response = await client.query("SELECT * FROM companies");
  return response.rows;
}


