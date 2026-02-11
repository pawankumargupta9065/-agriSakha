import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
  osmId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  phone: String,
  address: String,
  lat: Number,
  lon: Number,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Doctor", doctorSchema);
