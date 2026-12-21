import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import skillRoutes from "./routes/skillRoutes.js";
import requestRoutes from "./routes/requestRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL ? process.env.CLIENT_URL.split(",").map(x => x.trim()) : "http://localhost:5173" }));
app.use(express.json({ limit: "10kb" }));
app.use("/api", rateLimit({ windowMs: 15 * 60 * 1000, limit: 300 }));
app.get("/", (_req, res) => res.json({ success: true, message: "Student Skill Exchange API is running" }));
app.get("/api/health", (_req, res) => res.json({ success: true, message: "API healthy" }));
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/skills", skillRoutes);
app.use("/api/requests", requestRoutes);
app.use((req, res) => res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` }));
app.use((err, _req, res, _next) => {
  console.error(err);
  if (err.name === "ValidationError") return res.status(400).json({ success:false, message:Object.values(err.errors).map(e=>e.message).join(", ") });
  if (err.code === 11000) return res.status(409).json({ success:false, message:"Email already registered" });
  if (err.name === "CastError") return res.status(400).json({ success:false, message:"Invalid ID" });
  res.status(err.status || 500).json({ success:false, message:err.message || "Internal server error" });
});
try {
  await connectDB();
  app.listen(PORT, () => console.log(`Backend running at http://localhost:${PORT}`));
} catch (error) {
  console.error("Server could not start:", error.message);
  process.exit(1);
}
