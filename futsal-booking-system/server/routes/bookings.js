import express from 'express';
import { 
  createBooking,
  getUserBookings,
  getAllBookings,
  getBookingById,
  updateBooking,
  cancelBooking,
  getAvailableSlots,
  adminUpdateBookingStatus
} from '../controllers/bookingController.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';
import { handleValidationErrors } from '../middleware/validation.js';
import { 
  createBookingValidation, 
  updateBookingValidation, 
  availableSlotsValidation 
} from '../validators/bookingValidators.js';

const router = express.Router();

// Protected routes - all booking routes require authentication
router.use(authenticateToken);

// Available slots (accessible by all authenticated users)
router.get('/availability', availableSlotsValidation, handleValidationErrors, getAvailableSlots);

// User bookings
router.get('/my-bookings', getUserBookings);
router.post('/', createBookingValidation, handleValidationErrors, createBooking);

// Individual booking operations
router.get('/:id', getBookingById);
router.put('/:id', updateBookingValidation, handleValidationErrors, updateBooking);
router.patch('/:id/cancel', cancelBooking);

// Admin only routes
router.get('/admin/all', requireAdmin, getAllBookings);
router.put('/admin/:id/status', requireAdmin, adminUpdateBookingStatus);

export default router;
