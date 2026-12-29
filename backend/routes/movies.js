const router = require('express').Router();
const multer = require('multer');
const db = require('../config/db');
const { auth, adminOnly } = require('../middleware/auth');

const storage = multer.diskStorage({
  destination: (r, f, cb) => cb(null, 'uploads/'),
  filename: (r, f, cb) => cb(null, Date.now() + '-' + f.originalname.replace(/\s+/g, '_'))
});
const upload = multer({ storage });

router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;
    let sql = 'SELECT * FROM movies'; const p = []; const c = [];
    if (category && category !== 'All') { c.push('category = ?'); p.push(category); }
    if (search) { c.push('title LIKE ?'); p.push(`%${search}%`); }
    if (c.length) sql += ' WHERE ' + c.join(' AND ');
    sql += ' ORDER BY created_at DESC';
    const [rows] = await db.query(sql, p);
    res.json(rows);
  } catch (e) { res.status(500).json({ message: e.message }); }
});

router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM movies WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: 'Not found' });
    await db.query('UPDATE movies SET views = views + 1 WHERE id = ?', [req.params.id]);
    res.json(rows[0]);
  } catch (e) { res.status(500).json({ message: e.message }); }
});

router.post('/:id/like', async (req, res) => {
  try {
    await db.query('UPDATE movies SET likes = likes + 1 WHERE id = ?', [req.params.id]);
    const [r] = await db.query('SELECT likes FROM movies WHERE id = ?', [req.params.id]);
    res.json({ likes: r[0].likes });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

router.post('/', auth, adminOnly, upload.fields([
  { name: 'poster', maxCount: 1 }, { name: 'video', maxCount: 1 }, { name: 'trailer', maxCount: 1 }
]), async (req, res) => {
  try {
    const { title, description, category, release_date } = req.body;
    const poster = req.files?.poster ? `/uploads/${req.files.poster[0].filename}` : null;
    const video_url = req.files?.video ? `/uploads/${req.files.video[0].filename}` : null;
    const trailer_url = req.files?.trailer ? `/uploads/${req.files.trailer[0].filename}` : null;
    const [r] = await db.query(
      'INSERT INTO movies (title,description,category,release_date,poster,video_url,trailer_url) VALUES (?,?,?,?,?,?,?)',
      [title, description, category, release_date || null, poster, video_url, trailer_url]);
    res.json({ id: r.insertId, message: 'Movie uploaded' });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

router.delete('/:id', auth, adminOnly, async (req, res) => {
  try { await db.query('DELETE FROM movies WHERE id = ?', [req.params.id]); res.json({ message: 'Deleted' }); }
  catch (e) { res.status(500).json({ message: e.message }); }
});
module.exports = router;