import express from "express";
import "dotenv/config";
import cors from "cors";
import client from "./db/db.js";
import route from "./routes/companiesRoute.js";
const app = express();
app.use(express.json());
app.use(cors());
app.use(route);
const PORT = process.env.PORT || 9000;
app.get("/health", async (_req, res) => {
  try {
    await client.query("SELECT 1");
    res.json({ ok: true, db: "connected" });
  } catch (err) {
    res.status(500).json({ ok: false, db: "error", error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`UP ON PORT ${PORT}`);
});
export default app;
