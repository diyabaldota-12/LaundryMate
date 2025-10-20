import Order from "../models/Order.js";
import { generateUniqueToken } from "../utils/tokenGenerator.js";

// Create new laundry order
export const createOrder = async (req, res) => {
  try {
    console.log("Received order data:", req.body);
    
    const { 
      customerName, 
      phone, 
      items, 
      clothesWeight, 
      blanketWeight, 
      shoesCount, 
      serviceType, 
      paymentStatus, 
      weight, 
      totalCost 
    } = req.body;

    // Validate required fields
    if (!customerName || !phone || !items || !serviceType) {
      return res.status(400).json({ 
        message: "Missing required fields: customerName, phone, items, serviceType" 
      });
    }

    // Ensure items is an array
    const itemsArray = Array.isArray(items) ? items : [items].filter(Boolean);
    
    if (itemsArray.length === 0) {
      return res.status(400).json({ message: "At least one item is required" });
    }

    // Validate that at least one weight/count is provided
    if ((!clothesWeight || clothesWeight <= 0) && 
        (!blanketWeight || blanketWeight <= 0) && 
        (!shoesCount || shoesCount <= 0)) {
      return res.status(400).json({ 
        message: "Please provide weight/count for at least one item type" 
      });
    }

    const token = await generateUniqueToken(Order);

    const order = new Order({
      customerName,
      phone,
      items: itemsArray,
      weight: parseFloat(weight) || 0,
      serviceType,
      totalCost: parseInt(totalCost) || 0,
      paymentStatus: paymentStatus || "Pending",
      pickupToken: token,
      // Store detailed weights for record keeping
      detailedWeights: {
        clothesWeight: clothesWeight ? parseFloat(clothesWeight) : 0,
        blanketWeight: blanketWeight ? parseFloat(blanketWeight) : 0,
        shoesCount: shoesCount ? parseInt(shoesCount) : 0
      }
    });

    await order.save();

    res.status(201).json({ 
      message: "Order created successfully", 
      pickupToken: token, 
      orderId: order._id,
      totalCost: order.totalCost,
      totalWeight: order.weight
    });
  } catch (error) {
    console.error("Order creation error:", error);
    res.status(500).json({ 
      message: "Error creating order", 
      error: error.message 
    });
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