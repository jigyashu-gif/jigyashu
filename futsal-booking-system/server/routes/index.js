import express from 'express';
import authRoutes from './auth.js';
import groundRoutes from './grounds.js';
import bookingRoutes from './bookings.js';
import analyticsRoutes from './analytics.js';

const router = express.Router();

// API routes
router.use('/auth', authRoutes);
router.use('/grounds', groundRoutes);
router.use('/bookings', bookingRoutes);
router.use('/analytics', analyticsRoutes);

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Futsal Booking API is running',
    timestamp: new Date().toISOString()
  });
});

export default router;
