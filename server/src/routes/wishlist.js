const express = require('express');
const { db } = require('../db');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.use(authenticate);

router.get('/', (req, res) => {
  const items = db
    .prepare(
      `SELECT w.id as wishlist_id, p.*, c.name as category_name
       FROM wishlist w
       JOIN products p ON p.id = w.product_id
       LEFT JOIN categories c ON p.category_id = c.id
       WHERE w.user_id = ? AND p.is_active = 1
       ORDER BY w.created_at DESC`
    )
    .all(req.user.id)
    .map((r) => ({
      ...r,
      discount_percent: r.mrp > r.price ? Math.round(((r.mrp - r.price) / r.mrp) * 100) : 0,
    }));

  res.json({ items });
});

router.post('/:productId', (req, res) => {
  const productId = Number(req.params.productId);
  const prod = db.prepare('SELECT id FROM products WHERE id = ? AND is_active = 1').get(productId);
  if (!prod) return res.status(404).json({ error: 'Product not found.' });

  const existing = db
    .prepare('SELECT id FROM wishlist WHERE user_id = ? AND product_id = ?')
    .get(req.user.id, productId);

  if (existing) {
    db.prepare('DELETE FROM wishlist WHERE id = ?').run(existing.id);
    return res.json({ wishlisted: false });
  }

  db.prepare('INSERT INTO wishlist (user_id, product_id) VALUES (?, ?)').run(req.user.id, productId);
  res.status(201).json({ wishlisted: true });
});

router.delete('/:productId', (req, res) => {
  db.prepare('DELETE FROM wishlist WHERE user_id = ? AND product_id = ?').run(
    req.user.id,
    Number(req.params.productId)
  );
  res.json({ wishlisted: false });
});

module.exports = router;
