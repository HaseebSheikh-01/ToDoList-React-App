import { Todo } from '../models/index.js';

export class TodoController {
  static async getUserTodos(req, res) {
    try {
      const todos = await Todo.findByUserId(req.user.userId);
      res.json(todos);
    } catch (error) {
      console.error('Get todos error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }

  static async createTodo(req, res) {
    try {
      const { title, description } = req.body;

      if (!title) {
        return res.status(400).json({ message: 'Title is required' });
      }

      const todoData = await Todo.create({
        userId: req.user.userId,
        title,
        description
      });

      res.status(201).json(todoData);
    } catch (error) {
      console.error('Create todo error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }

  static async updateTodo(req, res) {
    try {
      const { id } = req.params;
      const { title, description, status } = req.body;

      // Check if todo belongs to user
      const belongsToUser = await Todo.belongsToUser(id, req.user.userId);
      if (!belongsToUser) {
        return res.status(404).json({ message: 'Todo not found' });
      }

      const updatedTodo = await Todo.update(id, req.user.userId, {
        title,
        description,
        status
      });

      res.json(updatedTodo);
    } catch (error) {
      console.error('Update todo error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }

  static async deleteTodo(req, res) {
    try {
      const { id } = req.params;

      // Check if todo belongs to user
      const belongsToUser = await Todo.belongsToUser(id, req.user.userId);
      if (!belongsToUser) {
        return res.status(404).json({ message: 'Todo not found' });
      }

      const deleted = await Todo.delete(id, req.user.userId);
      if (!deleted) {
        return res.status(404).json({ message: 'Todo not found' });
      }

      res.json({ message: 'Todo deleted successfully' });
    } catch (error) {
      console.error('Delete todo error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }

  static async getAllTodosForAdmin(req, res) {
    try {
      const todos = await Todo.getAllWithUserInfo();
      res.json(todos);
    } catch (error) {
      console.error('Admin get todos error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
} 