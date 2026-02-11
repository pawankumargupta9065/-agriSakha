// backend/routes/qaRoutes.js
import express from "express";
import { askQuestion, askImage, getHistory } from "../controllers/qaController.js";

const router = express.Router();

// 🟢 Route for text/mixed question
router.post("/ask", askQuestion);

// 🟢 Route for image-only question
router.post("/ask-image", askImage);

// 🟢 Route for fetching history
router.get("/history", getHistory);

export default router;
