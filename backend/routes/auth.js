
const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

const SECRET = process.env.JWT_SECRET || 'moviemarket_secret_key_2024';

router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  // Check what the frontend sends (never log the actual password)
  console.log('Login username:', username);
  console.log('Password received:', typeof password === 'string');
  console.log(
    'Password length:',
    typeof password === 'string' ? password.length : 0
  );

  try {
    // Validate input
    if (
      typeof username !== 'string' ||
      typeof password !== 'string' ||
      !username.trim() ||
      !password
    ) {
      return res.status(400).json({
        message: 'Username and password are required'
      });
    }

    const [rows] = await db.query(
      'SELECT * FROM users WHERE username = ?',
      [username.trim()]
    );

    console.log('Username found:', rows.length > 0);

    if (!rows.length) {
      return res.status(401).json({
        message: 'Invalid credentials'
      });
    }

    console.log('Hash length:', rows[0].password.length);

    const ok = await bcrypt.compare(
      password,
      rows[0].password
    );

    console.log('Password matches:', ok);

    if (!ok) {
      return res.status(401).json({
        message: 'Invalid credentials'
      });
    }

    const token = jwt.sign(
      {
        id: rows[0].id,
        username: rows[0].username,
        role: rows[0].role
      },
      SECRET,
      { expiresIn: '7d' }
    );

    return res.json({
      token,
      user: {
        id: rows[0].id,
        username: rows[0].username,
        role: rows[0].role
      }
    });

  } catch (e) {
    console.error('Login error:', e);

    return res.status(500).json({
      message: 'Login server error'
    });
  }
});

module.exports = router;
