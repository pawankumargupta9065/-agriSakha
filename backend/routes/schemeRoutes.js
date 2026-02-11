import express from "express";
import Scheme from "../models/Scheme.js";

const router = express.Router();

// ✅ Get all schemes
router.get("/", async (req, res) => {
  try {
    const schemes = await Scheme.find();
    res.json(schemes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ Add a new scheme
router.post("/", async (req, res) => {
  try {
    const newScheme = new Scheme(req.body);
    await newScheme.save();
    res.status(201).json(newScheme);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
