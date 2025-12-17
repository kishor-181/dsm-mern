import express from "express";
import Staff from "../models/Staff.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import Class from "../models/Class.js";
import Event from "../models/Event.js";
// import Staff from "../models/Staff.js";
import Review from "../models/Review.js";

const router = express.Router();


/**
 * DASHBOARD STATS
 */
router.get("/dashboard/stats", protect, adminOnly, async (req, res) => {
  try {
    const totalClasses = await Class.countDocuments();
    const totalEvents = await Event.countDocuments();
    const totalStaff = await Staff.countDocuments();
    const totalReviews = await Review.countDocuments();
    const pendingReviews = await Review.countDocuments({ status: "pending" });

    res.json({
      totalClasses,
      totalEvents,
      totalStaff,
      totalReviews,
      pendingReviews
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to load dashboard stats" });
  }
});


router.get(
  "/dashboard/stats",
  protect,
  adminOnly,
  (req, res) => {
    res.json({
      users: 10,
      classes: 5,
      events: 3,
    });
  }
);

/**
 * GET ALL STAFF
 */
router.get("/staff", protect, adminOnly, async (req, res) => {
  try {
    const staff = await Staff.find().sort({ createdAt: -1 });
    res.json(staff);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch staff" });
  }
});

/**
 * CREATE STAFF
 */
router.post("/staff", protect, adminOnly, async (req, res) => {
  try {
    const newStaff = await Staff.create(req.body);
    res.status(201).json(newStaff);
  } catch (err) {
    res.status(500).json({ message: "Failed to create staff" });
  }
});

/**
 * DELETE STAFF
 */
router.delete("/staff/:id", protect, adminOnly, async (req, res) => {
  try {
    await Staff.findByIdAndDelete(req.params.id);
    res.json({ message: "Staff deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete staff" });
  }
});

export default router;
