const router = require('express').Router();
const db = require('../config/db');

router.get('/:movieId', async (req, res) => {
  try { const [r] = await db.query('SELECT * FROM comments WHERE movie_id = ? ORDER BY created_at DESC', [req.params.movieId]); res.json(r); }
  catch (e) { res.status(500).json({ message: e.message }); }
});
router.post('/:movieId', async (req, res) => {
  try {
    const { user_name, comment } = req.body;
    const [r] = await db.query('INSERT INTO comments (movie_id,user_name,comment) VALUES (?,?,?)',
      [req.params.movieId, user_name || 'Guest', comment]);
    res.json({ id: r.insertId, message: 'Comment added' });
  } catch (e) { res.status(500).json({ message: e.message }); }
});
module.exports = router;