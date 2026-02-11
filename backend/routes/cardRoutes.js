import express from "express";
import { getCards, addCard } from "../controllers/cardController.js";

const router = express.Router();

// GET all cards
router.get("/", getCards);

// POST new card
router.post("/", addCard);

export default router;
