import express from 'express';
import { getSalesAnalytics, getServiceTypeDistribution } from '../controllers/analyticsController.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// Get sales analytics with date range
router.get('/sales', auth, getSalesAnalytics);

// Get service type distribution
router.get('/service-distribution', auth, getServiceTypeDistribution);

export default router;