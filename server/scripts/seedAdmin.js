import "../config/loadEnv.js";
import bcrypt from "bcrypt";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import User from "../models/User.js";

const SALT_ROUNDS = 10;

async function seedAdmin() {
  const adminName = process.env.ADMIN_NAME?.trim();
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;

  const missingVars = [];
  if (!adminName) missingVars.push("ADMIN_NAME");
  if (!adminEmail) missingVars.push("ADMIN_EMAIL");
  if (!adminPassword || !adminPassword.trim()) missingVars.push("ADMIN_PASSWORD");

  if (missingVars.length > 0) {
    console.error(
      `[seed:admin] Missing required env values: ${missingVars.join(", ")}`
    );
    process.exitCode = 1;
    return;
  }

  const connected = await connectDB();
  if (!connected) {
    console.error("[seed:admin] Could not connect to MongoDB.");
    process.exitCode = 1;
    return;
  }

  try {
    // Check both role and email so re-running never creates a second admin.
    const existingAdmin = await User.findOne({ role: "admin" });
    if (existingAdmin) {
      console.log("[seed:admin] Admin already exists. Skipping creation.");
      return;
    }

    const existingEmail = await User.findOne({ email: adminEmail });
    if (existingEmail) {
      console.error(
        "[seed:admin] ADMIN_EMAIL is already used by a non-admin account."
      );
      process.exitCode = 1;
      return;
    }

    const passwordHash = await bcrypt.hash(adminPassword, SALT_ROUNDS);

    const admin = await User.create({
      name: adminName,
      email: adminEmail,
      passwordHash,
      role: "admin",
    });

    console.log(
      `[seed:admin] Admin created: name="${admin.name}", email="${admin.email}", role="${admin.role}"`
    );
  } catch (error) {
    console.error(`[seed:admin] Failed to create admin: ${error.message}`);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedAdmin();
