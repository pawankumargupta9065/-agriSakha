import mongoose from "mongoose";

const qaSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true },
  type: { type: String, enum: ["text", "voice", "image"], default: "text" },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("QAHistory", qaSchema);
