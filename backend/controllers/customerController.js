import Order from "../models/Order.js";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

// Fetch all orders for the logged-in customer's email
export const getMyOrders = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;

    // Check if token is provided
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }

    // Extract token
    const token = authHeader.split(" ")[1];

    // Verify and decode token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userEmail = decoded.email; // Make sure email is included when signing the JWT

    if (!userEmail) {
      return res.status(400).json({ message: "Email not found in token" });
    }

    // Find all orders by this email
    const orders = await Order.find({ email: userEmail }).sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ message: "Error fetching orders", error: error.message });
  }
};

export const getAllLaundries = async (req, res) => {
  try {
    const laundries = await User.find(
      { role: "laundry_person" },
      "shopName name email phone address openingHours description imageUrl"
    ); // select only needed fields
    res.status(200).json(laundries);
  } catch (error) {
    console.error("Error fetching laundries:", error);
    res.status(500).json({ message: "Error fetching laundries", error: error.message });
  }
};

export const getLaundryById = async (req, res) => {
  try {
    const { id } = req.params; // this 'id' can now be an email
    console.log("Fetching laundry details for ID/email:", id);

    // 🔥 Search by email instead of ObjectId
    const laundry = await User.findOne({ email: id, role: "laundry_person" }).select(
      "_id shopName name email phone address openingHours description imageUrl"
    );

    if (!laundry) {
      console.log("No laundry found for:", id);
      return res.status(404).json({ message: "Laundry not found" });
    }

    console.log("Found laundry:", laundry.email);
    res.status(200).json(laundry);
  } catch (error) {
    console.error("Error fetching laundry details:", error);
    res.status(500).json({
      message: "Error fetching laundry details",
      error: error.message,
    });
  }
};
