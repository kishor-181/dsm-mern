import mongoose from "mongoose";

const staffSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    role: { type: String, required: true },
    email: { type: String, required: true },
    phone: String,
    experience: Number,
  },
  { timestamps: true }
);

export default mongoose.model("Staff", staffSchema);
