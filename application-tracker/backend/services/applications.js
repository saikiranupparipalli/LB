import client from "../db/db.js";

export async function addApplication(
  candidateName,
  qualification,
  rolesId,
  companiesId,
) {
  const pool = await client.connect();
  try {
    await pool.query("BEGIN");
    const response = await pool.query(
      "INSERT INTO applications (candidate_name, qualification, roles_id, companies_id) VALUES($1, $2, $3, $4) RETURNING *",
      [candidateName, qualification, rolesId, companiesId],
    );
    const rolesUpdate = await pool.query(
      "UPDATE roles SET available_vacancies = available_vacancies -1 WHERE id = $1 AND available_vacancies > 0",
      [rolesId],
    );
    if (rolesUpdate.rowCount === 0) {
      await pool.query("ROLLBACK");
      throw new Error("No more vancancy!");
    }
    const companiesUpdate = await pool.query(
      "UPDATE companies SET vacancies = vacancies - 1 WHERE id = $1 AND vacancies > 0",
      [companiesId],
    );
    if (companiesUpdate.rowCount === 0) {
      await pool.query("ROLLBACK");
      throw new Error("No more vancancy!");
    }
    const candInfo = response.rows[0];
    const storeDb = await pool.query(
      "SELECT applications.id, roles_id, companies_id, companies.company_name, roles.domain_name, candidate_name, qualification, applied_at FROM applications INNER JOIN roles ON applications.roles_id = roles.id INNER JOIN companies ON applications.companies_id = companies.id WHERE applications.id = $1",
      [candInfo.id],
    );
    await pool.query("COMMIT");
    return storeDb.rows[0];
  } catch (error) {
    await pool.query("ROLLBACK");
    throw error;
  } finally {
    pool.release();
  }
}

export async function getApplication() {
  const response = await client.query(
    "SELECT applications.id, candidate_name, companies.company_name, roles.domain_name, qualification, applied_at FROM applications INNER JOIN roles ON applications.roles_id = roles.id INNER JOIN companies ON applications.companies_id = companies.id",
  );
  return response.rows;
}

// --- you don't need addApplication. your application() already does the full INSERT + INNER JOIN lookup!
// export async function addApplication(
//   candidateName,
//   rolesId,
//   companyId,
//   qualification,
// ) {
//   const response = await client.query(
//     "INSERT INTO applications.id, candidate_name, qualification, companies.id, roles.id INNER JOIN roles ON applications.roles_id = roles.id INNER JOIN companies ON applications.companies_id = companies.id WHERE applications.id = $1",
//     [candidateName, rolesId, companyId, qualification],
//   );

//   return response.rows[0];
// }
