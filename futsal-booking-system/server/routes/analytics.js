import express from 'express';
import { 
  getDashboardStats, 
  getAnalytics, 
  getRevenueSummary 
} from '../controllers/analyticsController.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// All analytics routes require admin authentication
router.use(authenticateToken, requireAdmin);

router.get('/dashboard', getDashboardStats);
router.get('/analytics', getAnalytics);
router.get('/revenue', getRevenueSummary);

export default router;
