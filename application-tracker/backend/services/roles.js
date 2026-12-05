import client from "../db/db.js";

export async function roles() {
  const response = await client.query("SELECT * FROM roles");
  return response.rows;
}

export async function addRoles(domain, vacancy) {
  const response = await client.query(
    "INSERT INTO roles(domain_name, available_vacancies) VALUES($1, $2) RETURNING *",
    [domain, vacancy]
  );

  return response.rows[0];
}
