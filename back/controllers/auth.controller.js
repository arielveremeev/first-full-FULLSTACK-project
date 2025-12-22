const { v4: uuidv4 } = require('uuid');
const db = require('../config/database');

let useDatabase = false;
let memoryAuthUsers = [
  { id: uuidv4(), username: 'ariel', password: 'password' }
];

db.query('SELECT 1')
  .then(() => {
    useDatabase = true;
  })
  .catch(() => {
    useDatabase = false;
  });

const authController = {
  login: async (req, res) => {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({
          success: false,
          message: 'Username and password are required'
        });
      }

      let users = [];
      if (useDatabase) {
        const [rows] = await db.query(
          'SELECT * FROM auth_users WHERE username = ? AND password = ?',
          [username, password]
        );
        users = rows;
      } else {
        users = memoryAuthUsers.filter(u => u.username === username && u.password === password);
      }

      if (users.length > 0) {
        return res.status(200).json({
          success: true,
          message: 'Login successful',
          data: {
            username: users[0].username,
            isAdmin: username === 'ariel'
          }
        });
      }

      return res.status(401).json({
        success: false,
        message: 'Invalid username or password'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error during login',
        error: error.message
      });
    }
  },

  signup: async (req, res) => {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({
          success: false,
          message: 'Username and password are required'
        });
      }

      if (username.length < 3) {
        return res.status(400).json({
          success: false,
          message: 'Username must be at least 3 characters'
        });
      }

      let existing = [];
      if (useDatabase) {
        const [rows] = await db.query(
          'SELECT * FROM auth_users WHERE username = ?',
          [username]
        );
        existing = rows;
      } else {
        existing = memoryAuthUsers.filter(u => u.username === username);
      }

      if (existing.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Username already exists'
        });
      }

      const newUserId = uuidv4();
      if (useDatabase) {
        await db.query(
          'INSERT INTO auth_users (id, username, password) VALUES (?, ?, ?)',
          [newUserId, username, password]
        );
      } else {
        memoryAuthUsers.push({ id: newUserId, username, password });
      }

      return res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: {
          username: username,
          isAdmin: false
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error during signup',
        error: error.message
      });
    }
  }
};

module.exports = authController;
