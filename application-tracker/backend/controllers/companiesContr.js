import { addApplication, getApplication } from "../services/applications.js";
import { addCompany, getCompanies } from "../services/companies.js";
import { roles, addRoles } from "../services/roles.js";

export async function companiesController(req, res) {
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

// --- Job roles ---
export async function getRoles(_, res) {
  try {
    const response = await roles();
    return res.status(200).json({
      success: true,
      message: response,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: `something went wrong (rolesController) ${error.message}`,
    });
  }
}

export async function addRole(req, res) {
  try {
    const { domain, vacancy } = req.body;
    const response = await addRoles(domain, vacancy);
    return res.status(200).json({
      success: true,
      message: response,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: `something went wrong (addroleController) ${error.message}`,
    });
  }
}
// --- applications ---
export async function getAppContro(req, res) {
  try {
    const response = await getApplication();
    return res.status(200).json({
      status: true,
      message: response,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: `something went wrong (getAppController) ${error.message}`,
    });
  }
}

export async function addApplicationController(req, res) {
  try {
    const { candidateName, qualification, rolesId, companiesId } = req.body;
    const response = await addApplication(
      candidateName,
      qualification,
      rolesId,
      companiesId,  
    );
    return res.status(200).json({
      status: true,
      message: response,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: `something went wrong (getAppController) ${error.message}`,
    });
  }
}
