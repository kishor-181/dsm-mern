import express from "express";
import Class from "../models/Class.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

/* GET all classes */
router.get("/classes", protect, adminOnly, async (req, res) => {
  try {
    const classes = await Class.find().sort({ createdAt: -1 });
    res.json(classes);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch classes" });
  }
});

/* CREATE class */
router.post("/classes", protect, adminOnly, async (req, res) => {
  try {
    const newClass = await Class.create(req.body);
    res.status(201).json(newClass);
  } catch (err) {
    res.status(400).json({ message: "Failed to create class" });
  }
});

router.post("/classes", protect, adminOnly, async (req, res) => {
  try {
    const newClass = await Class.create(req.body);
    res.status(201).json(newClass);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
});


/* DELETE class */
router.delete("/classes/:id", protect, adminOnly, async (req, res) => {
  try {
    await Class.findByIdAndDelete(req.params.id);
    res.json({ message: "Class deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete class" });
  }
});

export default router;
