import mongoose from "mongoose";
import dotenv from "dotenv";
import Scheme from "./models/Scheme.js";

dotenv.config();

const schemes = [
  {
    name: "Prime Minister Kisan Samman Nidhi",
    description: "₹6,000 per year for all farmers",
    benefit: "₹6,000 per year",
    eligibility: "For all farmers",
    applyLink: "https://pmkisan.gov.in",
    location: "Thrissur, Kerala"
  },
  {
    name: "Organic Farming Subsidy",
    description: "₹10,000 per hectare • Tenure of 3 years",
    benefit: "₹10,000 per hectare",
    eligibility: "Tenure of 3 years",
    applyLink: "https://www.india.gov.in/organic-farming",
    location: "Thrissur, Kerala"
  },
  {
    name: "Micro Irrigation Scheme",
    description: "55% subsidy of cost • Drip irrigation",
    benefit: "55% subsidy of cost",
    eligibility: "For drip irrigation systems",
    applyLink: "https://pmksy.gov.in",
    location: "Thrissur, Kerala"
  }
];

mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    console.log("MongoDB connected...");

    await Scheme.deleteMany(); // पहले से data delete कर देगा
    await Scheme.insertMany(schemes);

    console.log("Schemes seeded successfully!");
    process.exit();
  })
  .catch((err) => {
    console.error("Error:", err);
    process.exit(1);
  });
