import express from "express";
import mongoose from "mongoose";

const router = express.Router();

// Content Schema
const contentSchema = new mongoose.Schema({
  menu: { en: String, hi: String, ml: String },
  footer: { en: String, hi: String, ml: String },
  subsidy: { en: String, hi: String, ml: String },
});

const Content = mongoose.model("Content", contentSchema);

// GET /api/content?lang=en
router.get("/", async (req, res) => {
  try {
    const lang = req.query.lang || "en";
    const content = await Content.findOne();
    if (!content) return res.status(404).json({ message: "No content found" });

    res.json({
      menu: content.menu[lang],
      footer: content.footer[lang],
      subsidy: content.subsidy[lang],
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
