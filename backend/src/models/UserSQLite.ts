import { db } from '../config/sqlite';
import bcrypt from 'bcryptjs';

export interface IUser {
  id: number;
  name: string;
  email: string;
  password: string;
  role: 'user' | 'admin';
  isActive: boolean;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export class UserSQLite {
  // Create user
  static async create(userData: {
    name: string;
    email: string;
    password: string;
    role?: 'user' | 'admin';
  }): Promise<IUser> {
    const { name, email, password, role = 'user' } = userData;

    // Check if user already exists
    const existingUser = this.findByEmail(email);
    if (existingUser) {
      throw new Error('User already exists with this email');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Insert user
    const stmt = db.prepare(`
      INSERT INTO users (name, email, password, role, isActive)
      VALUES (?, ?, ?, ?, ?)
    `);

    const result = stmt.run(name, email, hashedPassword, role, 1);

    return this.findById(result.lastInsertRowid as number)!;
  }

  // Find user by ID
  static findById(id: number): IUser | null {
    const stmt = db.prepare('SELECT * FROM users WHERE id = ?');
    const user = stmt.get(id) as any;

    if (!user) return null;

    return {
      ...user,
      isActive: Boolean(user.isActive),
      lastLogin: user.lastLogin ? new Date(user.lastLogin) : undefined,
      createdAt: new Date(user.createdAt),
      updatedAt: new Date(user.updatedAt),
    };
  }

  // Find user by email
  static findByEmail(email: string): IUser | null {
    const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
    const user = stmt.get(email) as any;

    if (!user) return null;

    return {
      ...user,
      isActive: Boolean(user.isActive),
      lastLogin: user.lastLogin ? new Date(user.lastLogin) : undefined,
      createdAt: new Date(user.createdAt),
      updatedAt: new Date(user.updatedAt),
    };
  }

  // Find user by email with password
  static findByEmailWithPassword(email: string): IUser | null {
    const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
    const user = stmt.get(email) as any;

    if (!user) return null;

    return {
      ...user,
      isActive: Boolean(user.isActive),
      lastLogin: user.lastLogin ? new Date(user.lastLogin) : undefined,
      createdAt: new Date(user.createdAt),
      updatedAt: new Date(user.updatedAt),
    };
  }

  // Get all users with pagination
  static findAll(page: number = 1, limit: number = 10): { users: IUser[]; total: number } {
    const offset = (page - 1) * limit;

    const usersStmt = db.prepare(`
      SELECT * FROM users 
      ORDER BY createdAt DESC 
      LIMIT ? OFFSET ?
    `);

    const countStmt = db.prepare('SELECT COUNT(*) as total FROM users');

    const users = usersStmt.all(limit, offset) as any[];
    const total = countStmt.get() as { total: number };

    return {
      users: users.map(user => ({
        ...user,
        isActive: Boolean(user.isActive),
        lastLogin: user.lastLogin ? new Date(user.lastLogin) : undefined,
        createdAt: new Date(user.createdAt),
        updatedAt: new Date(user.updatedAt),
      })),
      total: total.total,
    };
  }

  // Update user
  static update(id: number, updates: Partial<IUser>): IUser | null {
    const setClause = Object.keys(updates)
      .filter(key => key !== 'id' && key !== 'createdAt')
      .map(key => `${key} = ?`)
      .join(', ');

    if (setClause) {
      const values = Object.entries(updates)
        .filter(([key]) => key !== 'id' && key !== 'createdAt')
        .map(([, value]) => value);

      const stmt = db.prepare(`
        UPDATE users 
        SET ${setClause}, updatedAt = CURRENT_TIMESTAMP 
        WHERE id = ?
      `);

      stmt.run(...values, id);
    }

    return this.findById(id);
  }

  // Delete user
  static delete(id: number): boolean {
    const stmt = db.prepare('DELETE FROM users WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  }

  // Compare password
  static async comparePassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(plainPassword, hashedPassword);
  }

  // Update last login
  static updateLastLogin(id: number): void {
    const stmt = db.prepare('UPDATE users SET lastLogin = CURRENT_TIMESTAMP WHERE id = ?');
    stmt.run(id);
  }
}
