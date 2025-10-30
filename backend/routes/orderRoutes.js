import express from "express";
import { 
  createOrder, 
  getOrders, 
  markOrderDone, 
  verifyPickupToken,
  getOrdersByLaundryId
} from "../controllers/orderController.js";

const router = express.Router();

// ✅ Fetch all orders
router.get("/", getOrders);


// ✅ Create new order
router.post("/create-order", createOrder);

// ✅ Mark order as done
router.patch("/:id/mark-done", markOrderDone);

// ✅ Verify pickup token
router.post("/verify-token", verifyPickupToken);

router.post("/laundry/:laundryEmail" , getOrdersByLaundryId);

// Add to orderRoutes.js temporarily
router.post("/test-create", async (req, res) => {
  try {
    console.log("Test endpoint hit:", req.body);
    res.json({ message: "Test successful", received: req.body });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;