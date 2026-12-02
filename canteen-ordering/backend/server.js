import express from "express";
import "dotenv/config";
// import { route as getMenuRouter } from "./routes/orderRoutes.js";
// import { route as getOrderRouter } from "./routes/orderRoutes.js";
// import { route as placeOrderRouter } from "./routes/orderRoutes.js";
import { route } from "./routes/orderRoutes.js";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors());
app.use(route);
const PORT = process.env.PORT || 3000;

// app.use(getOrderRouter);
// app.use(placeOrderRouter);

app.get("/", (_, res) => {
  res.json({
    message: "HELLO FROM SERVER SIDE",
  });
});

app.listen(PORT, () => {
  console.log(`server is UP on ${PORT}`);
});

// ("/menuitems");
// ("/orders");
// ("/placeorder");
