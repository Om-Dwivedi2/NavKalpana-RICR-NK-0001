import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import authRoutes from "../backend/src/router/AuthRouter.js"
import connectDB from "../backend/src/config/db.js";

dotenv.config();

const app = express();

/* ===== DB Connection ===== */
connectDB();

/* ===== Middlewares ===== */
app.use(express.json());
app.use(cors());

/* ===== Routes ===== */
app.use("/auth", authRoutes);

/* ===== Test Route ===== */
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

/* ===== Server Start ===== */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🔥 Server running on port ${PORT}`);
});