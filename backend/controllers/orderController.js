import Order from "../models/Order.js";
import User from "../models/User.js";
import { generateUniqueToken } from "../utils/tokenGenerator.js";

// Create new laundry order
export const createOrder = async (req, res) => {
  try {
    const { customerName, email, laundryEmail ,phone, items, clothesWeight, blanketWeight, shoesCount, serviceType, paymentStatus, weight, totalCost } = req.body;

    if (!customerName || !email || !phone || !items || !serviceType || !laundryEmail) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const itemsArray = Array.isArray(items) ? items : [items].filter(Boolean);
    if (itemsArray.length === 0) return res.status(400).json({ message: "At least one item is required" });

    const token = await generateUniqueToken(Order);

    const order = new Order({
      customerName,
      email,
      laundryEmail,
      phone,
      items: itemsArray,
      weight: parseFloat(weight) || 0,
      serviceType,
      totalCost: parseInt(totalCost) || 0,
      paymentStatus: paymentStatus || "Pending",
      pickupToken: token,
      detailedWeights: {
        clothesWeight: parseFloat(clothesWeight) || 0,
        blanketWeight: parseFloat(blanketWeight) || 0,
        shoesCount: parseInt(shoesCount) || 0
      }
    });

    await order.save();

    res.status(201).json({ message: "Order created successfully", order });
  } catch (error) {
    console.error("Order creation error:", error);
    res.status(500).json({ message: "Error creating order", error: error.message });
  }
};


// Get all orders
export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error fetching orders", error: error.message });
  }
};

export const getOrdersByLaundryId = async (req, res) => {
  try {
    const { laundryEmail } = req.params;
    const orders = await Order.find({ laundryEmail }).sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error fetching orders", error: error.message });
  }
};

// Mark order as done
export const markOrderDone = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { laundryStatus: "Done" },
      { new: true }
    );
    
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    
    res.json({ message: "Order marked as done", order });
  } catch (error) {
    res.status(500).json({ message: "Error updating order", error: error.message });
  }
};

// Verify token at pickup
export const verifyPickupToken = async (req, res) => {
  try {
    const { token } = req.body;

    const order = await Order.findOne({ pickupToken: token, redeemed: false });

    if (!order) {
      return res.status(400).json({ message: "Invalid or already used token." });
    }

    // Mark as redeemed
    order.redeemed = true;
    await order.save();

    res.json({ message: "Token verified successfully. You can pick up your laundry.", order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};




