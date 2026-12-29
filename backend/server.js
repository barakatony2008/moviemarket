
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcryptjs');
const db = require('./config/db');

const app = express();

app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://moviemarket-frontend.onrender.com'
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/movies', require('./routes/movies'));
app.use('/api/comments', require('./routes/comments'));
app.use('/api/ads', require('./routes/ads'));

async function seedAdmin() {
  try {
    const h = await bcrypt.hash('admin123', 10);

    const [result] = await db.query(
      `UPDATE users
       SET password = ?, role = 'admin'
       WHERE username = 'admin'`,
      [h]
    );

    console.log('Admin password reset. Rows updated:', result.affectedRows);

  } catch (e) {
    console.error('Admin update failed:', e);
  }
}
app.get('/', (req, res) => {
  res.send('MovieMartket Backend is Running!');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server on port ${PORT}`);
  seedAdmin();
});
