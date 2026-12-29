import { getDatabaseStatus } from "../config/db.js";

export function getHealth(_req, res) {
  res.status(200).json({
    status: "ok",
    app: "SchoolReso",
    database: getDatabaseStatus(),
    timestamp: new Date().toISOString(),
  });
}
