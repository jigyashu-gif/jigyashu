// Admin: update booking status (confirm/deny)
export const adminUpdateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!['confirmed', 'denied'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }
    const booking = await Booking.findByPk(id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }
    booking.status = status;
    await booking.save();
    res.json({ success: true, message: 'Booking status updated', data: { booking } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update booking status' });
  }
};
import { Booking, Ground, User } from '../models/index.js';
import { Op } from 'sequelize';
import { calculateDuration, isTimeSlotAvailable, validateTimeRange } from '../utils/helpers.js';
import { sendBookingConfirmation, sendBookingCancellation } from '../utils/emailService.js';

export const createBooking = async (req, res) => {
  try {
    const { ground_id, booking_date, start_time, end_time, notes } = req.body;
    const user_id = req.user.id;

    // Validate time range
    const timeValidation = validateTimeRange(start_time, end_time);
    if (!timeValidation.isValid) {
      return res.status(400).json({
        success: false,
        message: timeValidation.message
      });
    }

    // Check if ground exists and is available
    const ground = await Ground.findByPk(ground_id);
    if (!ground) {
      return res.status(404).json({
        success: false,
        message: 'Ground not found'
      });
    }

    if (ground.status !== 'available') {
      return res.status(400).json({
        success: false,
        message: 'Ground is not available for booking'
      });
    }

    // Check for existing bookings that conflict
    const existingBookings = await Booking.findAll({
      where: {
        ground_id,
        booking_date,
        status: {
          [Op.in]: ['confirmed', 'pending']
        }
      }
    });

    if (!isTimeSlotAvailable(existingBookings, start_time, end_time)) {
      return res.status(409).json({
        success: false,
        message: 'Time slot is not available'
      });
    }

    // Calculate total amount
    const duration = calculateDuration(start_time, end_time);
    const total_amount = duration * parseFloat(ground.hourly_rate);

    // Create booking
    const booking = await Booking.create({
      user_id,
      ground_id,
      booking_date,
      start_time,
      end_time,
      total_amount,
      notes,
      status: 'confirmed'
    });

    // Get booking with related data for response and email
    const bookingWithDetails = await Booking.findByPk(booking.id, {
      include: [
        {
          model: Ground,
          as: 'ground',
          attributes: ['name', 'location']
        },
        {
          model: User,
          as: 'user',
          attributes: ['name', 'email']
        }
      ]
    });

    // Send confirmation email
    try {
      await sendBookingConfirmation(
        req.user.email,
        req.user.name,
        {
          bookingId: booking.id,
          groundName: ground.name,
          groundLocation: ground.location,
          date: booking_date,
          startTime: start_time,
          endTime: end_time,
          totalAmount: total_amount.toFixed(2)
        }
      );
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
      // Don't fail the booking if email fails
    }

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: {
        booking: bookingWithDetails
      }
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create booking',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

export const getUserBookings = async (req, res) => {
  try {
    const user_id = req.user.id;
    const { status, upcoming } = req.query;

    const whereCondition = { user_id };

    // Filter by status if provided
    if (status) {
      whereCondition.status = status;
    }

    // Filter for upcoming bookings only
    if (upcoming === 'true') {
      const today = new Date().toISOString().split('T')[0];
      whereCondition.booking_date = {
        [Op.gte]: today
      };
    }

    const bookings = await Booking.findAll({
      where: whereCondition,
      include: [
        {
          model: Ground,
          as: 'ground',
          attributes: ['name', 'location', 'hourly_rate']
        }
      ],
      order: [['booking_date', 'DESC'], ['start_time', 'DESC']]
    });

    res.json({
      success: true,
      data: {
        bookings,
        count: bookings.length
      }
    });
  } catch (error) {
    console.error('Get user bookings error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch bookings',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

export const getAllBookings = async (req, res) => {
  try {
    const { status, ground_id, date, user_id } = req.query;

    const whereCondition = {};

    // Filter by status
    if (status) {
      whereCondition.status = status;
    }

    // Filter by ground
    if (ground_id) {
      whereCondition.ground_id = ground_id;
    }

    // Filter by date
    if (date) {
      whereCondition.booking_date = date;
    }

    // Filter by user (for admin)
    if (user_id) {
      whereCondition.user_id = user_id;
    }

    const bookings = await Booking.findAll({
      where: whereCondition,
      include: [
        {
          model: Ground,
          as: 'ground',
          attributes: ['name', 'location', 'hourly_rate']
        },
        {
          model: User,
          as: 'user',
          attributes: ['name', 'email']
        }
      ],
      order: [['booking_date', 'DESC'], ['start_time', 'DESC']]
    });

    res.json({
      success: true,
      data: {
        bookings,
        count: bookings.length
      }
    });
  } catch (error) {
    console.error('Get all bookings error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch bookings',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

export const getBookingById = async (req, res) => {
  try {
    const { id } = req.params;

    const booking = await Booking.findByPk(id, {
      include: [
        {
          model: Ground,
          as: 'ground',
          attributes: ['name', 'location', 'hourly_rate', 'description']
        },
        {
          model: User,
          as: 'user',
          attributes: ['name', 'email']
        }
      ]
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check if user can access this booking
    if (req.user.role !== 'admin' && booking.user_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    res.json({
      success: true,
      data: {
        booking
      }
    });
  } catch (error) {
    console.error('Get booking by ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch booking',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

export const updateBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const { ground_id, booking_date, start_time, end_time, status, notes } = req.body;

    const booking = await Booking.findByPk(id, {
      include: [
        {
          model: Ground,
          as: 'ground'
        },
        {
          model: User,
          as: 'user'
        }
      ]
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check permissions
    if (req.user.role !== 'admin' && booking.user_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // If updating time/date/ground, validate the new slot
    if (ground_id || booking_date || start_time || end_time) {
      const newGroundId = ground_id || booking.ground_id;
      const newDate = booking_date || booking.booking_date;
      const newStartTime = start_time || booking.start_time;
      const newEndTime = end_time || booking.end_time;

      // Validate time range if times are being updated
      if (start_time || end_time) {
        const timeValidation = validateTimeRange(newStartTime, newEndTime);
        if (!timeValidation.isValid) {
          return res.status(400).json({
            success: false,
            message: timeValidation.message
          });
        }
      }

      // Check for conflicts (excluding current booking)
      const existingBookings = await Booking.findAll({
        where: {
          ground_id: newGroundId,
          booking_date: newDate,
          id: { [Op.ne]: id },
          status: {
            [Op.in]: ['confirmed', 'pending']
          }
        }
      });

      if (!isTimeSlotAvailable(existingBookings, newStartTime, newEndTime)) {
        return res.status(409).json({
          success: false,
          message: 'Time slot is not available'
        });
      }

      // Recalculate total amount if time or ground changed
      if (ground_id || start_time || end_time) {
        const ground = await Ground.findByPk(newGroundId);
        const duration = calculateDuration(newStartTime, newEndTime);
        req.body.total_amount = duration * parseFloat(ground.hourly_rate);
      }
    }

    // Update booking
    const [updatedRowsCount] = await Booking.update(req.body, {
      where: { id }
    });

    const updatedBooking = await Booking.findByPk(id, {
      include: [
        {
          model: Ground,
          as: 'ground',
          attributes: ['name', 'location', 'hourly_rate']
        },
        {
          model: User,
          as: 'user',
          attributes: ['name', 'email']
        }
      ]
    });

    res.json({
      success: true,
      message: 'Booking updated successfully',
      data: {
        booking: updatedBooking
      }
    });
  } catch (error) {
    console.error('Update booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update booking',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

export const cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const booking = await Booking.findByPk(id, {
      include: [
        {
          model: Ground,
          as: 'ground'
        },
        {
          model: User,
          as: 'user'
        }
      ]
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check permissions
    if (req.user.role !== 'admin' && booking.user_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // Check if booking can be cancelled
    if (booking.status === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'Booking is already cancelled'
      });
    }

    if (booking.status === 'completed') {
      return res.status(400).json({
        success: false,
        message: 'Cannot cancel completed booking'
      });
    }

    // Update booking status
    await Booking.update(
      { status: 'cancelled' },
      { where: { id } }
    );

    // Send cancellation email
    try {
      await sendBookingCancellation(
        booking.user.email,
        booking.user.name,
        {
          bookingId: booking.id,
          groundName: booking.ground.name,
          date: booking.booking_date,
          startTime: booking.start_time,
          endTime: booking.end_time
        }
      );
    } catch (emailError) {
      console.error('Cancellation email failed:', emailError);
    }

    res.json({
      success: true,
      message: 'Booking cancelled successfully'
    });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to cancel booking',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

export const getAvailableSlots = async (req, res) => {
  try {
    const { ground_id, date } = req.query;

    if (!ground_id || !date) {
      return res.status(400).json({
        success: false,
        message: 'Ground ID and date are required'
      });
    }

    // Check if ground exists
    const ground = await Ground.findByPk(ground_id);
    if (!ground || ground.status !== 'available') {
      return res.status(404).json({
        success: false,
        message: 'Ground not available'
      });
    }

    // Get existing bookings for the date
    const existingBookings = await Booking.findAll({
      where: {
        ground_id,
        booking_date: date,
        status: {
          [Op.in]: ['confirmed', 'pending']
        }
      },
      order: [['start_time', 'ASC']]
    });

    // Generate available slots (6 AM to 11 PM, 1-hour intervals)
    const slots = [];
    for (let hour = 6; hour < 23; hour++) {
      const startTime = `${hour.toString().padStart(2, '0')}:00:00`;
      const endTime = `${(hour + 1).toString().padStart(2, '0')}:00:00`;
      
      const isAvailable = isTimeSlotAvailable(existingBookings, startTime, endTime);
      
      slots.push({
        startTime,
        endTime,
        isAvailable,
        price: parseFloat(ground.hourly_rate)
      });
    }

    res.json({
      success: true,
      data: {
        ground: {
          id: ground.id,
          name: ground.name,
          location: ground.location,
          hourly_rate: ground.hourly_rate
        },
        date,
        slots
      }
    });
  } catch (error) {
    console.error('Get available slots error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get available slots',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};
