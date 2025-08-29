import pool from '../config/database.js';
import { v4 as uuidv4 } from 'uuid';

export class Todo {
  static async create(todoData) {
    const { userId, title, description } = todoData;
    const todoId = uuidv4();
    
    await pool.execute(
      'INSERT INTO todos (id, user_id, title, description) VALUES (?, ?, ?, ?)',
      [todoId, userId, title, description || '']
    );
    
    return this.findById(todoId);
  }

  static async findById(id) {
    const [rows] = await pool.execute(
      'SELECT * FROM todos WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  }

  static async findByUserId(userId) {
    const [rows] = await pool.execute(
      'SELECT * FROM todos WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );
    return rows;
  }

  static async update(id, userId, updateData) {
    const { title, description, status } = updateData;
    
    await pool.execute(
      'UPDATE todos SET title = ?, description = ?, status = ? WHERE id = ? AND user_id = ?',
      [title, description, status, id, userId]
    );
    
    return this.findById(id);
  }

  static async delete(id, userId) {
    const [result] = await pool.execute(
      'DELETE FROM todos WHERE id = ? AND user_id = ?',
      [id, userId]
    );
    return result.affectedRows > 0;
  }

  static async belongsToUser(id, userId) {
    const [rows] = await pool.execute(
      'SELECT id FROM todos WHERE id = ? AND user_id = ?',
      [id, userId]
    );
    return rows.length > 0;
  }

  static async getAllWithUserInfo() {
    const [rows] = await pool.execute(`
      SELECT t.*, u.name as user_name, u.username, u.email 
      FROM todos t 
      JOIN users u ON t.user_id = u.id 
      ORDER BY t.created_at DESC
    `);
    return rows;
  }

  static async getStats() {
    const [totalRows] = await pool.execute('SELECT COUNT(*) as count FROM todos');
    const [completedRows] = await pool.execute('SELECT COUNT(*) as count FROM todos WHERE status = "completed"');
    const [pendingRows] = await pool.execute('SELECT COUNT(*) as count FROM todos WHERE status = "pending"');
    
    return {
      total: totalRows[0].count,
      completed: completedRows[0].count,
      pending: pendingRows[0].count
    };
  }

  static async getCountByUserId(userId) {
    const [rows] = await pool.execute(
      'SELECT COUNT(*) as count FROM todos WHERE user_id = ?',
      [userId]
    );
    return rows[0].count;
  }
} 