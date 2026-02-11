import { askGemini } from "../services/geminiService.js";
import QAHistory from "../models/QAHistory.js";

// 🟢 Text or mixed (text + image) question
export const askQuestion = async (req, res) => {
  try {
    const { question, imageBase64, type } = req.body;

    const answer = await askGemini(question, imageBase64);

    // Save to history
    const newQA = new QAHistory({
      question,
      answer,
      type: type || "text",
    });

    await newQA.save();

    res.json({ answer, history: newQA });
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ message: "Error generating answer" });
  }
};

// 🟢 Image-only question
export const askImage = async (req, res) => {
  try {
    const { imageBase64 } = req.body;
    if (!imageBase64) {
      return res.status(400).json({ message: "Image data is required" });
    }

    const answer = await askGemini(null, imageBase64);

    const newQA = new QAHistory({
      question: "Image query",
      answer,
      type: "image",
    });

    await newQA.save();

    res.json({ answer, history: newQA });
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ message: "Error generating image-based answer" });
  }
};

// 🟢 Fetch chat history
export const getHistory = async (req, res) => {
  try {
    const history = await QAHistory.find().sort({ createdAt: -1 });
    res.json(history);
  } catch (err) {
    res.status(500).json({ message: "Error fetching history" });
  }
};
