import express from "express";
import cors from "cors";
import connectDB from "./db.js";
import dotenv from "dotenv";
// Routes
import authRoutes from "./routes/auth.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import ratingRoutes from "./routes/rating.routes.js";

// 🔹 Team seeder (hardcoded teams)
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
dotenv.config();        
connectDB();

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/rating", ratingRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Rating App Backend is Running 🚀");
});

// Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
