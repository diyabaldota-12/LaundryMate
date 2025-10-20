import mongoose from "mongoose";

const laundrySchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: { type: Number, required: true },
  status: { type: String, enum: ["pending", "completed"], default: "pending" },
  date: { type: Date, default: Date.now }
});

const Laundry = mongoose.model("Laundry", laundrySchema);
export default Laundry;
