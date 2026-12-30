import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = path.dirname(fileURLToPath(import.meta.url));

// Resolve relative to this file so server/.env loads from any working directory.
dotenv.config({ path: path.resolve(currentDir, "../.env") });
