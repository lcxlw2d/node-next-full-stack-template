import Database from 'better-sqlite3';
import path from 'path';

// Create database connection
const dbPath = path.join(__dirname, '../../data/database.sqlite');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Create users table
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'user' CHECK(role IN ('user', 'admin')),
    isActive BOOLEAN DEFAULT 1,
    lastLogin DATETIME,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Create indexes
db.exec(`
  CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
  CREATE INDEX IF NOT EXISTS idx_users_createdAt ON users(createdAt);
`);

// Insert default admin user if not exists
const adminExists = db.prepare('SELECT id FROM users WHERE email = ?').get('admin@example.com');
if (!adminExists) {
  const bcrypt = require('bcryptjs');
  const hashedPassword = bcrypt.hashSync('admin123', 12);

  db.prepare(`
    INSERT INTO users (name, email, password, role, isActive)
    VALUES (?, ?, ?, ?, ?)
  `).run('Admin User', 'admin@example.com', hashedPassword, 'admin', 1);

  console.log('✅ Default admin user created');
}

console.log('📦 SQLite database connected');

export { db };
