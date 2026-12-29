const router = require('express').Router();
const multer = require('multer');
const db = require('../config/db');
const { auth, adminOnly } = require('../middleware/auth');

const storage = multer.diskStorage({
  destination: (r, f, cb) => cb(null, 'uploads/'),
  filename: (r, f, cb) => cb(null, Date.now() + '-ad-' + f.originalname.replace(/\s+/g, '_'))
});
const upload = multer({ storage });

router.get('/', async (req, res) => {
  try { const [r] = await db.query('SELECT * FROM ads WHERE active = 1 ORDER BY created_at DESC'); res.json(r); }
  catch (e) { res.status(500).json({ message: e.message }); }
});
router.post('/', auth, adminOnly, upload.single('image'), async (req, res) => {
  try {
    const { title, link_url, position } = req.body;
    const image_url = req.file ? `/uploads/${req.file.filename}` : req.body.image_url;
    const [r] = await db.query('INSERT INTO ads (title,image_url,link_url,position) VALUES (?,?,?,?)',
      [title, image_url, link_url, position || 'home_top']);
    res.json({ id: r.insertId, message: 'Ad added' });
  } catch (e) { res.status(500).json({ message: e.message }); }
});
router.delete('/:id', auth, adminOnly, async (req, res) => {
  try { await db.query('DELETE FROM ads WHERE id = ?', [req.params.id]); res.json({ message: 'Deleted' }); }
  catch (e) { res.status(500).json({ message: e.message }); }
});
module.exports = router;