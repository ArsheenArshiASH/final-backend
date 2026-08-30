import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();


// ==========================
// Middleware
// ==========================

app.use(cors());

app.use(express.json());


// ==========================
// Routes
// ==========================

app.get("/", (req, res) => {
  res.json({
    message: "SupportFlow API is running",
  });
});

app.use("/api/auth", authRoutes);


// ==========================
// Database
// ==========================

connectDB();


// ==========================
// Server
// ==========================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
