import { Router } from "express";
import companiesController from "../controllers/companiesContr.js";
import { addCompanyController } from "../controllers/companiesContr.js";
const route = Router();

route.get("/api/companies", companiesController);
route.post("/api/addcompany", addCompanyController);
export default route;
