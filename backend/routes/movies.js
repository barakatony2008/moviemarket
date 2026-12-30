
const router = require('express').Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const db = require('../config/db');
const { auth, adminOnly } = require('../middleware/auth');

// Create uploads folder if it does not exist
const uploadDir = path.join(__dirname, '..', 'uploads');

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure movie storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },

  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const name = path.basename(file.originalname, ext)
      .replace(/[^a-zA-Z0-9_-]/g, '_');

    cb(null, `${Date.now()}-${name}${ext}`);
  }
});

// Allow video files up to 500 MB and posters up to 10 MB
const upload = multer({
  storage,
  limits: {
    fileSize: 500 * 1024 * 1024,
    files: 3
  }
});

// Handle upload errors
const movieUpload = (req, res, next) => {
  upload.fields([
    { name: 'poster', maxCount: 1 },
    { name: 'video', maxCount: 1 },
    { name: 'trailer', maxCount: 1 }
  ])(req, res, (err) => {
    if (err) {
      console.error('Movie upload error:', err);

      return res.status(400).json({
        message: err.code === 'LIMIT_FILE_SIZE'
          ? 'File is too large. Maximum allowed size is 500 MB.'
          : err.message
      });
    }

    next();
  });
};

// Get all movies
router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;

    let sql = 'SELECT * FROM movies';
    const p = [];
    const conditions = [];

    if (category && category !== 'All') {
      conditions.push('category = ?');
      p.push(category);
    }

    if (search) {
      conditions.push('title LIKE ?');
      p.push(`%${search}%`);
    }

    if (conditions.length) {
      sql += ' WHERE ' + conditions.join(' AND ');
    }

    sql += ' ORDER BY created_at DESC';

    const [rows] = await db.query(sql, p);
    res.json(rows);

  } catch (e) {
    console.error('Get movies error:', e);
    res.status(500).json({ message: 'Could not load movies' });
  }
});

// Get one movie
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM movies WHERE id = ?',
      [req.params.id]
    );

    if (!rows.length) {
      return res.status(404).json({ message: 'Not found' });
    }

    await db.query(
      'UPDATE movies SET views = views + 1 WHERE id = ?',
      [req.params.id]
    );

    res.json(rows[0]);

  } catch (e) {
    console.error('Get movie error:', e);
    res.status(500).json({ message: 'Could not load movie' });
  }
});

// Like a movie
router.post('/:id/like', async (req, res) => {
  try {
    await db.query(
      'UPDATE movies SET likes = likes + 1 WHERE id = ?',
      [req.params.id]
    );

    const [r] = await db.query(
      'SELECT likes FROM movies WHERE id = ?',
      [req.params.id]
    );

    res.json({ likes: r[0].likes });

  } catch (e) {
    console.error('Like movie error:', e);
    res.status(500).json({ message: 'Could not like movie' });
  }
});

// Upload a movie (admin only)
router.post(
  '/',
  auth,
  adminOnly,
  movieUpload,
  async (req, res) => {
    try {
      const {
        title,
        description,
        category,
        release_date
      } = req.body;

      if (!title || !category) {
        return res.status(400).json({
          message: 'Movie title and category are required'
        });
      }

      const poster = req.files?.poster
        ? `/uploads/${req.files.poster[0].filename}`
        : null;

      const video_url = req.files?.video
        ? `/uploads/${req.files.video[0].filename}`
        : null;

      const trailer_url = req.files?.trailer
        ? `/uploads/${req.files.trailer[0].filename}`
        : null;

      const [r] = await db.query(
        `INSERT INTO movies
        (title, description, category, release_date, poster, video_url, trailer_url)
        VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          title,
          description || '',
          category,
          release_date || null,
          poster,
          video_url,
          trailer_url
        ]
      );

      console.log('Movie uploaded successfully:', r.insertId);

      res.json({
        id: r.insertId,
        message: 'Movie uploaded successfully'
      });

    } catch (e) {
      console.error('Save movie error:', e);

      res.status(500).json({
        message: 'Could not save movie information'
      });
    }
  }
);

// Delete a movie
router.delete('/:id', auth, adminOnly, async (req, res) => {
  try {
    await db.query(
      'DELETE FROM movies WHERE id = ?',
      [req.params.id]
    );

    res.json({ message: 'Deleted' });

  } catch (e) {
    console.error('Delete movie error:', e);
    res.status(500).json({ message: 'Could not delete movie' });
  }
});

module.exports = router;
