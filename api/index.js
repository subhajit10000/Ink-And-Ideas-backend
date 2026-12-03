import mongoose from "mongoose";
import app from "../src/app.js";
import connectDB from "../src/database/index.js";

let connecting = null;

export default async function handler(req, res) {
  try {
    if (mongoose.connection.readyState !== 1) {
      connecting = connecting || connectDB().finally(() => { connecting = null; });
      await connecting;
    }
  } catch (err) {
    return res.status(500).json({ success: false, message: "Database connection failed" });
  }
  return app(req, res);
}
