import { body } from 'express-validator';

export const createGroundValidation = [
  body('name')
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Ground name must be between 3 and 100 characters'),
  
  body('location')
    .trim()
    .isLength({ min: 5, max: 255 })
    .withMessage('Location must be between 5 and 255 characters'),
  
  body('hourly_rate')
    .isFloat({ min: 0 })
    .withMessage('Hourly rate must be a positive number'),
  
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description cannot exceed 1000 characters'),
  
  body('status')
    .optional()
    .isIn(['available', 'unavailable', 'maintenance'])
    .withMessage('Status must be available, unavailable, or maintenance')
];

export const updateGroundValidation = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Ground name must be between 3 and 100 characters'),
  
  body('location')
    .optional()
    .trim()
    .isLength({ min: 5, max: 255 })
    .withMessage('Location must be between 5 and 255 characters'),
  
  body('hourly_rate')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Hourly rate must be a positive number'),
  
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description cannot exceed 1000 characters'),
  
  body('status')
    .optional()
    .isIn(['available', 'unavailable', 'maintenance'])
    .withMessage('Status must be available, unavailable, or maintenance')
];
