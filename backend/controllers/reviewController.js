import Review from "../models/Review.js";

// 📌 Get all reviews of a doctor + avg rating
export const getReviews = async (req, res) => {
  try {
    const { doctorId } = req.params;
    if (!doctorId) {
      return res.status(400).json({ error: "doctorId is required" });
    }

    const reviews = await Review.find({ doctorId }).sort({ createdAt: -1 });

    const avg =
      reviews.length > 0
        ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        : null;

    res.json({ reviews, avg });
  } catch (err) {
    console.error("❌ Error fetching reviews:", err);
    res.status(500).json({ error: "Fetch reviews failed" });
  }
};

// 📌 Add new review
export const addReview = async (req, res) => {
  try {
    const { doctorId, doctorName, rating, comment } = req.body;

    if (!doctorId || !rating) {
      return res
        .status(400)
        .json({ error: "doctorId and rating are required" });
    }

    const review = new Review({
      doctorId,
      doctorName: doctorName || "Unknown Doctor",
      rating,
      comment,
    });

    await review.save();

    res.status(201).json(review);
  } catch (err) {
    console.error("❌ Error saving review:", err);
    res.status(500).json({ error: "Save review failed" });
  }
};
