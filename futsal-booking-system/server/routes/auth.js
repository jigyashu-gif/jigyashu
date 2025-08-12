
import express from 'express';
import { register, login, getProfile, updateProfile, changePassword, listUsers, updateUserRole, deleteUser } from '../controllers/authController.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';
import { handleValidationErrors } from '../middleware/validation.js';
import { registerValidation, loginValidation, updateProfileValidation, changePasswordValidation } from '../validators/authValidators.js';

const router = express.Router();

// Admin user management routes
router.get('/admin/users', authenticateToken, requireAdmin, listUsers);
router.put('/admin/users/:id', authenticateToken, requireAdmin, updateUserRole);
router.delete('/admin/users/:id', authenticateToken, requireAdmin, deleteUser);

// Public routes
router.post('/register', registerValidation, handleValidationErrors, register);
router.post('/login', loginValidation, handleValidationErrors, login);

// Protected routes
router.get('/profile', authenticateToken, getProfile);
router.put('/profile', authenticateToken, updateProfileValidation, handleValidationErrors, updateProfile);

// Change password route
router.put('/change-password', authenticateToken, changePasswordValidation, handleValidationErrors, changePassword);

export default router;
