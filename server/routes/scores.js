const express = require('express');
const db = require('../database');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// POST /api/scores — 儲存分數（需 JWT）
router.post('/', authMiddleware, (req, res) => {
  const { score } = req.body;
  if (score === undefined || score === null) {
    return res.status(400).json({ error: 'Score is required' });
  }

  try {
    const stmt = db.prepare('INSERT INTO scores (user_id, score) VALUES (?, ?)');
    const result = stmt.run(req.user.userId, score);
    res.status(201).json({ id: result.lastInsertRowid, score });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/scores/me — 取得自己的歷史分數（最近 10 筆，需 JWT）
router.get('/me', authMiddleware, (req, res) => {
  try {
    const rows = db
      .prepare('SELECT id, score, created_at FROM scores WHERE user_id = ? ORDER BY created_at DESC LIMIT 10')
      .all(req.user.userId);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
