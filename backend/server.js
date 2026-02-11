import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";
import helmet from "helmet";

// Routes
import authRoutes from "./routes/authRoutes.js";
import cardRoutes from "./routes/cardRoutes.js";
import qaRoutes from "./routes/qaRoutes.js";
import marketRoutes from "./routes/marketRoutes.js";
import weatherRoutes from "./routes/weatherRoutes.js";
import contentRoutes from "./routes/contentRoutes.js";
import doctorRoutes from "./routes/doctorRoutes.js";
import schemeRoutes from "./routes/schemeRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

/* ================= MIDDLEWARE ================= */
app.use(cors({
  origin: "http://localhost:5173", // frontend
  credentials: true,
}));

app.use(express.json());

// Helmet (disable CSP for frontend)
app.use(
  helmet({
    contentSecurityPolicy: false,
  })
);

// Logger
if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

/* ================= ROUTES ================= */
app.use("/api/auth", authRoutes);
app.use("/api/cards", cardRoutes);
app.use("/api/qa", qaRoutes);
app.use("/api/market", marketRoutes);
app.use("/api/weather", weatherRoutes);
app.use("/api/content", contentRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/schemes", schemeRoutes);

/* ================= HEALTH CHECK ================= */
app.get("/", (req, res) => {
  res.send("🚀 API is running on port 3000");
});

/* ================= DATABASE ================= */
mongoose.set("strictQuery", false);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
    app.listen(PORT, () =>
      console.log(`🚀 Server running at http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1);
  });
