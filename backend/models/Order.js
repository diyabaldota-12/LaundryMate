import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  phone: { type: String, required: true },
  items: [{ type: String, required: true }],
  weight: { type: Number, required: true },
  serviceType: { 
    type: String, 
    enum: ["Wash & Fold", "Wash, Fold & Iron"], 
    required: true 
  },
  totalCost: { type: Number, required: true },
  pickupToken: { type: Number, required: true, unique: true },
  redeemed: { type: Boolean, default: false },
  paymentStatus: { 
    type: String, 
    enum: ["Paid", "Pending"], 
    default: "Pending" 
  },
  laundryStatus: { 
    type: String, 
    enum: ["In Progress", "Done"], 
    default: "In Progress" 
  },
  // Add detailed weights for better tracking
  detailedWeights: {
    clothesWeight: { type: Number, default: 0 },
    blanketWeight: { type: Number, default: 0 },
    shoesCount: { type: Number, default: 0 }
  },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Order", orderSchema);