import { Router } from "express";
import {
  companiesController,
  addCompanyController,
  getRoles,
  addRole,
} from "../controllers/companiesContr.js";
const route = Router();

route.get("/api/companies", companiesController);
route.post("/api/addcompany", addCompanyController);
route.get("/api/roles", getRoles);
route.post("/api/addrole", addRole);
export default route;
