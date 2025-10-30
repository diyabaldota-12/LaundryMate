import express from "express";
import { updateTiming, getLatestTiming } from "../controllers/timingController.js";

const router = express.Router();

router.post("/timing-update", updateTiming);
router.get("/timing/:id", getLatestTiming);

export default router;