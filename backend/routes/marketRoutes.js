import express from "express";
const router = express.Router();

// Dummy market data
const marketData = [
  { name: { en: "Tomato", hi: "टमाटर", ml: "തക്കാളി" }, price: 25, unit: "kg" },
  { name: { en: "Potato", hi: "आलू", ml: "ഉരുളക്കിഴങ്ങ്" }, price: 20, unit: "kg" },
  { name: { en: "Onion", hi: "प्याज", ml: "സവാള" }, price: 30, unit: "kg" },
  { name: { en: "Carrot", hi: "गाजर", ml: "കാരറ്റ്" }, price: 35, unit: "kg" },
  { name: { en: "Cabbage", hi: "पत्तागोभी", ml: "കാബേജ്" }, price: 22, unit: "kg" },
];

// GET /api/market?lang=en|hi|ml
router.get("/", (req, res) => {
  const lang = req.query.lang || "en";

  const translatedData = marketData.map((item) => ({
    name: item.name[lang],
    price: item.price,
    unit: item.unit,
  }));

  res.json(translatedData);
});

export default router;
