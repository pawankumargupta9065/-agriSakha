import mongoose from "mongoose";

const schemeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  benefit: { type: String },
  eligibility: { type: String },
  applyLink: { type: String, required: true },
  location: { type: String, required: true }
});

export default mongoose.model("Scheme", schemeSchema);
