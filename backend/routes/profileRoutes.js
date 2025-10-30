import express from "express";
import { updateLaundryProfile, getLaundryProfile } from "../controllers/profileController.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

// Update laundry profile
router.put("/laundry/:id", auth, updateLaundryProfile);

// Get laundry profile
router.get("/laundry/:id", getLaundryProfile);

export default router;