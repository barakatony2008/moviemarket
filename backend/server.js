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
    'https://moviemarket-qlw2.onrender.com'
  ],
  credentials: true
}));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/movies', require('./routes/movies'));
app.use('/api/comments', require('./routes/comments'));
app.use('/api/ads', require('./routes/ads'));

async function seedAdmin() {
  try {
    const [r] = await db.query("SELECT * FROM users WHERE username = 'admin'");
    if (!r.length) {
      const h = await bcrypt.hash('admin123', 10);
      await db.query("INSERT INTO users (username,password,role) VALUES ('admin',?,'admin')", [h]);
      console.log('✅ Default admin: admin / admin123');
    }
  } catch (e) { console.error(e); }
}
app.get('/', (req, res) => {
  res.send('MovieMartket Backend is Running!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => { console.log(`🚀 Server on http://localhost:${PORT}`); seedAdmin(); });