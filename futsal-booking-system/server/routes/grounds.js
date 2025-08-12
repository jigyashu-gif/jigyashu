import express from 'express';
import { 
  getAllGrounds, 
  getGroundById, 
  createGround, 
  updateGround, 
  deleteGround,
  listAdminGrounds,
  createAdminGround,
  updateAdminGround,
  deleteAdminGround
} from '../controllers/groundController.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';
import { handleValidationErrors } from '../middleware/validation.js';
import { createGroundValidation, updateGroundValidation } from '../validators/groundValidators.js';

const router = express.Router();

// Public routes (for viewing grounds)
router.get('/', getAllGrounds);
router.get('/:id', getGroundById);

// Admin only routes
// Admin endpoints
router.get('/admin/grounds', authenticateToken, requireAdmin, listAdminGrounds);
router.post('/admin/grounds', authenticateToken, requireAdmin, createGroundValidation, handleValidationErrors, createAdminGround);
router.put('/admin/grounds/:id', authenticateToken, requireAdmin, updateGroundValidation, handleValidationErrors, updateAdminGround);
router.delete('/admin/grounds/:id', authenticateToken, requireAdmin, deleteAdminGround);
router.delete('/:id', authenticateToken, requireAdmin, deleteGround);

export default router;
