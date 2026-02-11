import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// text or multimodal (text + image)
export async function askGemini(prompt, imageBase64 = null) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    let input = [{ text: prompt }];

    if (imageBase64) {
      input.push({
        inlineData: {
          mimeType: "image/png", // jpg/png allowed
          data: imageBase64,
        },
      });
    }

    const result = await model.generateContent(input);
    return result.response.text();
  } catch (err) {
    console.error("Gemini API Error:", err);
    throw err;
  }
}
