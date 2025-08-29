import express from 'express';
import { AdminController } from '../controllers/index.js';
import { verifyToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Get all users (admin only)
router.get('/users', verifyToken, requireAdmin, AdminController.getAllUsers);

// Get user statistics (admin only)
router.get('/stats', verifyToken, requireAdmin, AdminController.getStats);

export default router; 