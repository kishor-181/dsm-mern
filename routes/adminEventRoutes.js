import express from "express";
import Event from "../models/Event.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

/* GET EVENTS */
router.get("/events", protect, adminOnly, async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });
    res.json(events);
  } catch {
    res.status(500).json({ message: "Failed to fetch events" });
  }
});

/* ADD EVENT */
router.post("/events", protect, adminOnly, async (req, res) => {
  try {
    const event = await Event.create(req.body);
    res.status(201).json(event);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/* DELETE EVENT */
router.delete("/events/:id", protect, adminOnly, async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ message: "Event deleted" });
  } catch {
    res.status(500).json({ message: "Failed to delete event" });
  }
});

export default router;
