import mongoose from "mongoose";

const READY_STATE_LABELS = {
  0: "disconnected",
  1: "connected",
  2: "connecting",
  3: "disconnecting",
};

export function getDatabaseStatus() {
  if (!process.env.MONGODB_URI) {
    return "not_configured";
  }

  return READY_STATE_LABELS[mongoose.connection.readyState] || "unknown";
}

export async function connectDB() {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    console.warn(
      "[db] MONGODB_URI is not set. Starting server without database connection."
    );
    return false;
  }

  try {
    const conn = await mongoose.connect(mongoUri);
    console.log(`[db] MongoDB connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.error(`[db] MongoDB connection error: ${error.message}`);
    return false;
  }
}
