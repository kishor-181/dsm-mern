import Staff from "../models/Staff.js";

// ADD
export const addStaff = async (req, res) => {
  const staff = await Staff.create(req.body);
  res.status(201).json(staff);
};

// GET
export const getStaff = async (req, res) => {
  const staff = await Staff.find();
  res.json(staff);
};

// UPDATE
export const updateStaff = async (req, res) => {
  const updated = await Staff.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
};

// DELETE
export const deleteStaff = async (req, res) => {
  try {
    await Staff.findByIdAndDelete(req.params.id);
    res.json({ message: "Staff deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete staff" });
  }
};
