import { body, query } from 'express-validator';

export const createBookingValidation = [
  body('ground_id')
    .isInt({ min: 1 })
    .withMessage('Valid ground ID is required'),
  
  body('booking_date')
    .isISO8601()
    .toDate()
    .custom((value) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (value < today) {
        throw new Error('Booking date cannot be in the past');
      }
      
      // Limit bookings to 30 days in advance
      const maxDate = new Date();
      maxDate.setDate(maxDate.getDate() + 30);
      if (value > maxDate) {
        throw new Error('Bookings can only be made up to 30 days in advance');
      }
      
      return true;
    }),
  
  body('start_time')
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]$/)
    .withMessage('Start time must be in HH:MM:SS format'),
  
  body('end_time')
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]$/)
    .withMessage('End time must be in HH:MM:SS format'),
  
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Notes cannot exceed 500 characters')
];

export const updateBookingValidation = [
  body('ground_id')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Valid ground ID is required'),
  
  body('booking_date')
    .optional()
    .isISO8601()
    .toDate()
    .custom((value) => {
      if (value) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (value < today) {
          throw new Error('Booking date cannot be in the past');
        }
      }
      return true;
    }),
  
  body('start_time')
    .optional()
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]$/)
    .withMessage('Start time must be in HH:MM:SS format'),
  
  body('end_time')
    .optional()
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]$/)
    .withMessage('End time must be in HH:MM:SS format'),
  
  body('status')
    .optional()
    .isIn(['confirmed', 'pending', 'cancelled', 'completed'])
    .withMessage('Invalid booking status'),
  
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Notes cannot exceed 500 characters')
];

export const availableSlotsValidation = [
  query('ground_id')
    .isInt({ min: 1 })
    .withMessage('Valid ground ID is required'),
  
  query('date')
    .isISO8601()
    .withMessage('Valid date in YYYY-MM-DD format is required')
    .custom((value) => {
      const queryDate = new Date(value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (queryDate < today) {
        throw new Error('Cannot check availability for past dates');
      }
      return true;
    })
];
