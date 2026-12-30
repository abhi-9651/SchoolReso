import "./config/loadEnv.js";
import cors from "cors";
import express from "express";
import { connectDB } from "./config/db.js";
import healthRoutes from "./routes/healthRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true,
  })
);
app.use(express.json());

app.use("/api", healthRoutes);

async function startServer() {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`[server] SchoolReso API running on http://localhost:${PORT}`);
  });
}

startServer();
