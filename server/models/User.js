import pool from '../config/database.js';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';

export class User {
  static async create(userData) {
    const { name, username, email, password } = userData;
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = uuidv4();
    
    const [result] = await pool.execute(
      'INSERT INTO users (id, name, username, email, password) VALUES (?, ?, ?, ?, ?)',
      [userId, name, username, email, hashedPassword]
    );
    
    return { id: userId, name, username, email, role: 'user' };
  }

  static async findByEmail(email) {
    const [rows] = await pool.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
    return rows[0] || null;
  }

  static async findByUsername(username) {
    const [rows] = await pool.execute(
      'SELECT * FROM users WHERE username = ?',
      [username]
    );
    return rows[0] || null;
  }

  static async findById(id) {
    const [rows] = await pool.execute(
      'SELECT id, name, username, email, role, created_at, updated_at FROM users WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  }

  static async exists(email, username) {
    const [rows] = await pool.execute(
      'SELECT id FROM users WHERE email = ? OR username = ?',
      [email, username]
    );
    return rows.length > 0;
  }

  static async getAll() {
    const [rows] = await pool.execute(`
      SELECT id, name, username, email, role, created_at, updated_at 
      FROM users 
      ORDER BY created_at DESC
    `);
    return rows;
  }

  static async getStats() {
    const [rows] = await pool.execute(
      'SELECT COUNT(*) as count FROM users WHERE role = "user"'
    );
    return rows[0].count;
  }

  static async verifyPassword(user, password) {
    return await bcrypt.compare(password, user.password);
  }
} 