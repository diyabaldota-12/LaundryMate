import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: false, // optional for now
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
    enum: ["customer", "laundry_person"], // ✅ Added laundry_person
    default: "customer",
  },
});

const User = mongoose.model("User", userSchema);
export default User;
