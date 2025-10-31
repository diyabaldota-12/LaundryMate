import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import customerRoutes from "./routes/customerRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js"
import timingRoutes from "./routes/timingRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import imageRoutes from "./routes/imageRoutes.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Laundry backend running...");
});

app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);

app.use("/api/customer", customerRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/timings", timingRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/images", imageRoutes);
app.use("/api/analytics", analyticsRoutes);



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
