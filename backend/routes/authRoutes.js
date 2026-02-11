import express from "express";
import { login, register, updateLanguage } from "../controllers/authController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/login", login);
router.post("/register", register);
router.put("/language", protect, updateLanguage);

export default router;
