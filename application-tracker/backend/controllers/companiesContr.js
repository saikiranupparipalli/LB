import { getCompanies } from "../services/companies.js";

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

export default companiesController;
