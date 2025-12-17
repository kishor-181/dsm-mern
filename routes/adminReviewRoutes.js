import express from "express";
import Review from "../models/Review.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

/* GET ALL REVIEWS */
router.get("/reviews", protect, adminOnly, async (req, res) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });
    res.json(reviews);
  } catch {
    res.status(500).json({ message: "Failed to fetch reviews" });
  }
});

/* APPROVE REVIEW */
router.put("/reviews/:id/approve", protect, adminOnly, async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { status: "approved" },
      { new: true }
    );
    res.json(review);
  } catch {
    res.status(500).json({ message: "Failed to approve review" });
  }
});

/* REJECT REVIEW */
router.put("/reviews/:id/reject", protect, adminOnly, async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { status: "rejected" },
      { new: true }
    );
    res.json(review);
  } catch {
    res.status(500).json({ message: "Failed to reject review" });
  }
});

/* DELETE REVIEW */
router.delete("/reviews/:id", protect, adminOnly, async (req, res) => {
  try {
    await Review.findByIdAndDelete(req.params.id);
    res.json({ message: "Review deleted" });
  } catch {
    res.status(500).json({ message: "Failed to delete review" });
  }
});

export default router;
