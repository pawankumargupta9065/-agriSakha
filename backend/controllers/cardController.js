import Card from "../models/Card.js";

// ✅ Get all cards
export const getCards = async (req, res) => {
  try {
    const cards = await Card.find();

    if (!cards || cards.length === 0) {
      return res.status(200).json([]); // empty array safe
    }

    res.status(200).json(cards);
  } catch (error) {
    console.error("Get Cards Error:", error.message);
    res.status(500).json({ message: "Failed to fetch cards" });
  }
};

// ✅ Add new card
export const addCard = async (req, res) => {
  try {
    const { title, description, icon } = req.body;

    // Validation
    if (!title || !description || !icon) {
      return res.status(400).json({
        message: "Title, description and icon are required",
      });
    }

    const newCard = new Card({
      title,
      description,
      icon,
    });

    await newCard.save();

    res.status(201).json({
      message: "Card added successfully",
      card: newCard,
    });
  } catch (error) {
    console.error("Add Card Error:", error.message);
    res.status(500).json({ message: "Failed to add card" });
  }
};
