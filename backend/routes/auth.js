
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  try {
    const [rows] = await db.query(
      'SELECT * FROM users WHERE username = ?',
      [username]
    );

    // DEBUG 1: Check whether username exists
    console.log('Username found:', rows.length > 0);

    if (!rows.length) {
      return res.status(401).json({
        message: 'Invalid credentials'
      });
    }

    // DEBUG 2: Check password hash length
    console.log('Hash length:', rows[0].password.length);

    const ok = await bcrypt.compare(
      password,
      rows[0].password
    );

    // DEBUG 3: Check password comparison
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

    res.json({
      token,
      user: {
        id: rows[0].id,
        username: rows[0].username,
        role: rows[0].role
      }
    });

  } catch (e) {
    console.error('Login error:', e);
    res.status(500).json({
      message: 'Login server error'
    });
  }
});

module.exports = router;
