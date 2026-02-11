import mongoose from "mongoose";

const marketItemSchema = new mongoose.Schema({
  name: {
    en: { type: String, required: true },
    hi: { type: String, required: true },
    ml: { type: String, required: true },
  },
  price: { type: Number, required: true },
  unit: { type: String, required: true }, // e.g., "kg", "ltr"
});

const MarketItem = mongoose.model("MarketItem", marketItemSchema);
export default MarketItem;
