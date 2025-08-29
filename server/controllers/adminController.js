import { User, Todo } from '../models/index.js';

export class AdminController {
  static async getAllUsers(req, res) {
    try {
      const users = await User.getAll();
      res.json(users);
    } catch (error) {
      console.error('Get users error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }

  static async getStats(req, res) {
    try {
      const [userCount, todoStats] = await Promise.all([
        User.getStats(),
        Todo.getStats()
      ]);

      res.json({
        totalUsers: userCount,
        totalTodos: todoStats.total,
        completedTodos: todoStats.completed,
        pendingTodos: todoStats.pending
      });
    } catch (error) {
      console.error('Get stats error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
} 