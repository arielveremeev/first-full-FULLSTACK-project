const db = require('../config/database');

let useDatabase = false;
let memoryUsers = [];

db.query('SELECT 1')
  .then(() => {
    useDatabase = true;
    console.log('✅ Database connected');
  })
  .catch(() => {
    useDatabase = false;
    console.log('⚠️  Database not available - using in-memory storage');
  });

const userModel = {
  getAll: async () => {
    if (useDatabase) {
      const [rows] = await db.query('SELECT * FROM users ORDER BY createdAt DESC');
      return rows;
    }
    return memoryUsers;
  },

  getById: async (id) => {
    if (useDatabase) {
      const [rows] = await db.query('SELECT * FROM users WHERE id = ?', [id]);
      return rows[0];
    }
    return memoryUsers.find(u => u.id === id);
  },

  create: async (userData) => {
    if (useDatabase) {
      const [result] = await db.query(
        'INSERT INTO users (id, firstName, lastName, email, phone) VALUES (?, ?, ?, ?, ?)',
        [userData.id, userData.firstName, userData.lastName, userData.email, userData.phone]
      );
      return await userModel.getById(userData.id);
    }
    const user = {
      ...userData,
      createdAt: new Date()
    };
    memoryUsers.push(user);
    return user;
  },

  update: async (id, userData) => {
    if (useDatabase) {
      const updates = [];
      const values = [];
      
      if (userData.firstName) {
        updates.push('firstName = ?');
        values.push(userData.firstName);
      }
      if (userData.lastName) {
        updates.push('lastName = ?');
        values.push(userData.lastName);
      }
      if (userData.email) {
        updates.push('email = ?');
        values.push(userData.email);
      }
      if (userData.phone !== undefined) {
        updates.push('phone = ?');
        values.push(userData.phone);
      }
      
      if (updates.length === 0) return null;
      
      values.push(id);
      await db.query(
        `UPDATE users SET ${updates.join(', ')} WHERE id = ?`,
        values
      );
      return await userModel.getById(id);
    }
    const index = memoryUsers.findIndex(u => u.id === id);
    if (index === -1) return null;
    memoryUsers[index] = { ...memoryUsers[index], ...userData };
    return memoryUsers[index];
  },

  delete: async (id) => {
    if (useDatabase) {
      const [result] = await db.query('DELETE FROM users WHERE id = ?', [id]);
      return result.affectedRows > 0;
    }
    const index = memoryUsers.findIndex(u => u.id === id);
    if (index === -1) return false;
    memoryUsers.splice(index, 1);
    return true;
  }
};

module.exports = userModel;
