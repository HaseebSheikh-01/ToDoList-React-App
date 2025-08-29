import pool from './config/database.js';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';

const setupDatabase = async () => {
  try {
    console.log('Setting up database...');

    // Create users table
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id VARCHAR(36) PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        username VARCHAR(50) UNIQUE NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role ENUM('user', 'admin') DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Users table created');

    // Create todos table
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS todos (
        id VARCHAR(36) PRIMARY KEY,
        user_id VARCHAR(36) NOT NULL,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        status ENUM('pending', 'in_progress', 'completed') DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `);
    console.log('✅ Todos table created');

    // Check if admin user exists
    const [adminUsers] = await pool.execute(
      'SELECT id FROM users WHERE email = ?',
      ['admin@example.com']
    );

    if (adminUsers.length === 0) {
      // Create default admin user
      const adminId = uuidv4();
      const hashedPassword = await bcrypt.hash('Admin@123', 10);
      
      await pool.execute(
        'INSERT INTO users (id, name, username, email, password, role) VALUES (?, ?, ?, ?, ?, ?)',
        [adminId, 'Admin User', 'admin', 'admin@example.com', hashedPassword, 'admin']
      );
      console.log('✅ Default admin user created');
      console.log('   Email: admin@example.com');
      console.log('   Password: Admin@123');
    } else {
      console.log('✅ Admin user already exists');
    }

    console.log('\n🎉 Database setup completed successfully!');
    console.log('\n📋 Database Summary:');
    console.log('   - Users table: Ready');
    console.log('   - Todos table: Ready');
    console.log('   - Admin user: admin@example.com / Admin@123');

  } catch (error) {
    console.error('❌ Database setup failed:', error.message);
    process.exit(1);
  } finally {
    await pool.end();
  }
};

// Run the setup
setupDatabase(); 