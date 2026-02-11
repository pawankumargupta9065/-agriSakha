import mongoose from "mongoose";

const QnaSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true },
  type: { type: String, enum: ["text", "image"], default: "text" },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Qna", QnaSchema);
