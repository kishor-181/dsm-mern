import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
// import adminRoutes from "./routes/adminRoutes.js";
import adminClassRoutes from "./routes/adminClassRoutes.js";
import adminEventRoutes from "./routes/adminEventRoutes.js";
import adminReviewRoutes from "./routes/adminReviewRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";



dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

connectDB(); // 🔴 THIS LINE IS IMPORTANT

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/admin", adminClassRoutes);
app.use("/api/admin", adminEventRoutes);
app.use("/api/admin", adminReviewRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/reviews", reviewRoutes);
app.get("/", (req, res) => {
  res.send("API running...");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
