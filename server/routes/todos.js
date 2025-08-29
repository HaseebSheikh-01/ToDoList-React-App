import express from 'express';
import { TodoController } from '../controllers/index.js';
import { verifyToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Get user's todos
router.get('/', verifyToken, TodoController.getUserTodos);

// Create todo
router.post('/', verifyToken, TodoController.createTodo);

// Update todo
router.put('/:id', verifyToken, TodoController.updateTodo);

// Delete todo
router.delete('/:id', verifyToken, TodoController.deleteTodo);

// Admin: Get all todos
router.get('/admin/all', verifyToken, requireAdmin, TodoController.getAllTodosForAdmin);

export default router; 