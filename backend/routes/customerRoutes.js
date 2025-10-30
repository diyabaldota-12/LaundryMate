import express from "express";
import { getMyOrders ,getAllLaundries ,getLaundryById} from "../controllers/customerController.js";
// import requireAuth from "../middlewares/requireAuth.js";

const router = express.Router();

// Fetch logged-in customer's orders
router.get("/my-orders", getMyOrders);

router.get("/laundries" ,getAllLaundries);

router.get("/laundries/:id", getLaundryById);

export default router;
