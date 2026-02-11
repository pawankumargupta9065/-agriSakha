import mongoose from "mongoose";

const cardSchema = new mongoose.Schema({
  title: { type: String, required: true },
  title_en: { type: String },
  title_ml: { type: String },
  icon: { type: String }, // store lucide-react icon name
});

export default mongoose.model("Card", cardSchema);
