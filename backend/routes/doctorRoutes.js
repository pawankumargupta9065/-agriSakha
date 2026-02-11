import express from "express";
import { getDoctors } from "../controllers/doctorController.js";
import { getReviews, addReview } from "../controllers/reviewController.js";

const router = express.Router();

// 👩‍⚕️ Doctor Routes
router.get("/doctors", getDoctors);

// ⭐ Review Routes
router.get("/reviews/:doctorId", getReviews);
router.post("/reviews", addReview);

export default router;



