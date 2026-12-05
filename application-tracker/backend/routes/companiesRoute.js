import { Router } from "express";
import {
  companiesController,
  addCompanyController,
  getRoles,
  addRole,
  getAppContro,
  addApplicationController,
} from "../controllers/companiesContr.js";
const route = Router();

route.get("/api/companies", companiesController);
route.post("/api/addcompany", addCompanyController);
route.get("/api/roles", getRoles);
route.post("/api/addrole", addRole);
route.get("/api/applications", getAppContro);
route.post("/api/addapplication", addApplicationController);
export default route;
