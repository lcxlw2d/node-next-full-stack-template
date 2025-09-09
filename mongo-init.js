// MongoDB initialization script
db = db.getSiblingDB('fullstack-app');

// Create collections
db.createCollection('users');

// Create indexes
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ createdAt: -1 });

// Insert initial admin user (password: admin123)
db.users.insertOne({
  name: 'Admin User',
  email: 'admin@example.com',
  password:
    '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/4.5.6.7.8.9.0',
  role: 'admin',
  isActive: true,
  createdAt: new Date(),
  updatedAt: new Date(),
});

print('Database initialized successfully');
