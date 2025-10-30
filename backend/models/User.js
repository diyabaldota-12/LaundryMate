import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ["customer", "laundry_person"],
    default: "customer",
  },
  // Required fields only for laundry_person
  shopName: {
    type: String,
    required: function() { return this.role === "laundry_person"; },
  },
  phone: {
    type: String,
    required: function() { return this.role === "laundry_person"; },
  },
  address: {
    type: String,
    required: function() { return this.role === "laundry_person"; },
  },
  openingHours: {
    type: String,
    required: function() { return this.role === "laundry_person"; },
  },
  description: {
    type: String,
    required: function() { return this.role === "laundry_person"; },
  },
  imageUrl: {
    type: String,
    required: function() { return this.role === "laundry_person"; },
  },
}, { timestamps: true });

const User = mongoose.model("User", userSchema);
export default User;
