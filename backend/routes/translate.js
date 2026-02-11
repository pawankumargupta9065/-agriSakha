// backend/routes/translate.js
import express from "express";
import { TranslationServiceClient } from "@google-cloud/translate";

const router = express.Router();

// Initialize Google Translate client
const client = new TranslationServiceClient();

// POST /api/translate
// body: { text: "Hello", targetLang: "hi" }
router.post("/", async (req, res) => {
  const { text, targetLang } = req.body;

  if (!text || !targetLang) {
    return res.status(400).json({ error: "Text and target language are required" });
  }

  if (!process.env.GOOGLE_PROJECT_ID) {
    return res.status(500).json({ error: "Google Project ID is not set in environment variables" });
  }

  try {
    const request = {
      parent: `projects/${process.env.GOOGLE_PROJECT_ID}/locations/global`,
      contents: [text],
      mimeType: "text/plain",
      targetLanguageCode: targetLang,
    };

    const [response] = await client.translateText(request);
    const translatedText = response.translations[0].translatedText;

    res.json({ translatedText });
  } catch (err) {
    console.error("Translation error:", err);
    res.status(500).json({ error: "Failed to translate text" });
  }
});

export default router;
