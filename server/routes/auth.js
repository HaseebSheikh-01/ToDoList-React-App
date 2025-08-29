import express from 'express';
import { AuthController } from '../controllers/index.js';

const router = express.Router();

// Register user
router.post('/register', AuthController.register);

// Login user
router.post('/login', AuthController.login);

export default router; 