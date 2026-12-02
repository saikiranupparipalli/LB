import { Router } from "express";
import {
  getMenuController,
  placeOrderController,
  getOrdersController,
} from "../controllers/orderController.js";

const route = Router();

route.get("/api/getmenuitems", getMenuController);
route.post("/api/placeorder", placeOrderController);
route.get("/api/getorder", getOrdersController);

// export {getMenuroute, placeOrderroute, getOrderroute}
export  {route};
