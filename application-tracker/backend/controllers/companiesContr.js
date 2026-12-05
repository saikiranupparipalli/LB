import { addCompany, getCompanies } from "../services/companies.js";

async function companiesController(req, res) {
  try {
    const data = await getCompanies();
    return res.status(200).json({
      success: true,
      message: data,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: "something went wrong(companiescontroller)",
    });
  }
}

export async function addCompanyController(req, res) {
  try {
    const { companyName, domain, vacancy, status } = req.body;
    const response = await addCompany(companyName, domain, vacancy, status);
    return res.status(200).json({
      success: true,
      message: response,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: `something went wrong (addcompanycontroller): ${error.message}`,
    });
  }
}

export default companiesController;
