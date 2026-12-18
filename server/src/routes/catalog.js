const express = require('express');
const { db } = require('../db');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

function formatProduct(row) {
  if (!row) return null;
  return {
    ...row,
    highlights: JSON.parse(row.highlights_json || '[]'),
    specs: JSON.parse(row.specs_json || '{}'),
    gallery: JSON.parse(row.gallery_json || '[]'),
    discount_percent:
      row.mrp > row.price ? Math.round(((row.mrp - row.price) / row.mrp) * 100) : 0,
  };
}

router.get('/categories', (req, res) => {
  const categories = db
    .prepare(
      `SELECT c.*, COUNT(p.id) as product_count
       FROM categories c
       LEFT JOIN products p ON p.category_id = c.id AND p.is_active = 1
       GROUP BY c.id
       ORDER BY c.name ASC`
    )
    .all();
  res.json({ categories });
});

router.get('/products', (req, res) => {
  try {
    const {
      q = '',
      category = '',
      brand = '',
      minPrice = '',
      maxPrice = '',
      minRating = '',
      inStock = '',
      featured = '',
      sort = 'popular',
      page = 1,
      limit = 24,
    } = req.query;

    const conditions = ['p.is_active = 1'];
    const params = [];

    if (q && String(q).trim()) {
      const term = `%${String(q).trim()}%`;
      conditions.push('(p.title LIKE ? OR p.brand LIKE ? OR p.description LIKE ? OR c.name LIKE ?)');
      params.push(term, term, term, term);
    }

    if (category) {
      if (/^\d+$/.test(String(category))) {
        conditions.push('p.category_id = ?');
        params.push(Number(category));
      } else {
        conditions.push('c.slug = ?');
        params.push(String(category));
      }
    }

    if (brand) {
      const brands = String(brand).split(',').map((b) => b.trim()).filter(Boolean);
      if (brands.length > 0) {
        conditions.push(`p.brand IN (${brands.map(() => '?').join(',')})`);
        params.push(...brands);
      }
    }

    if (minPrice !== '' && !Number.isNaN(Number(minPrice))) {
      conditions.push('p.price >= ?');
      params.push(Number(minPrice));
    }
    if (maxPrice !== '' && !Number.isNaN(Number(maxPrice))) {
      conditions.push('p.price <= ?');
      params.push(Number(maxPrice));
    }
    if (minRating !== '' && !Number.isNaN(Number(minRating))) {
      conditions.push('p.rating >= ?');
      params.push(Number(minRating));
    }
    if (inStock === 'true' || inStock === '1') {
      conditions.push('p.stock > 0');
    }
    if (featured === 'true' || featured === '1') {
      conditions.push('p.is_featured = 1');
    }

    const whereClause = `WHERE ${conditions.join(' AND ')}`;

    let orderClause = 'ORDER BY p.is_featured DESC, p.rating DESC, p.id DESC';
    switch (sort) {
      case 'price_asc':
        orderClause = 'ORDER BY p.price ASC';
        break;
      case 'price_desc':
        orderClause = 'ORDER BY p.price DESC';
        break;
      case 'rating':
        orderClause = 'ORDER BY p.rating DESC, p.review_count DESC';
        break;
      case 'newest':
        orderClause = 'ORDER BY p.created_at DESC, p.id DESC';
        break;
      case 'discount':
        orderClause = 'ORDER BY ((p.mrp - p.price) * 1.0 / p.mrp) DESC';
        break;
    }

    const pageNum = Math.max(1, Number(page) || 1);
    const pageSize = Math.min(60, Math.max(1, Number(limit) || 24));
    const offset = (pageNum - 1) * pageSize;

    const totalRow = db
      .prepare(
        `SELECT COUNT(*) as total FROM products p LEFT JOIN categories c ON p.category_id = c.id ${whereClause}`
      )
      .get(...params);

    const rows = db
      .prepare(
        `SELECT p.*, c.name as category_name, c.slug as category_slug
         FROM products p
         LEFT JOIN categories c ON p.category_id = c.id
         ${whereClause}
         ${orderClause}
         LIMIT ? OFFSET ?`
      )
      .all(...params, pageSize, offset);

    const brands = category
      ? db
          .prepare(
            `SELECT DISTINCT p.brand FROM products p
             LEFT JOIN categories c ON p.category_id = c.id
             WHERE p.is_active = 1 AND (c.slug = ? OR p.category_id = ?)
             ORDER BY p.brand ASC`
          )
          .all(String(category), /^\d+$/.test(String(category)) ? Number(category) : -1)
          .map((r) => r.brand)
      : db
          .prepare('SELECT DISTINCT brand FROM products WHERE is_active = 1 ORDER BY brand ASC')
          .all()
          .map((r) => r.brand);

    res.json({
      products: rows.map(formatProduct),
      total: totalRow.total,
      page: pageNum,
      totalPages: Math.ceil(totalRow.total / pageSize),
      facets: { brands },
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load products: ' + err.message });
  }
});

router.get('/products/:idOrSlug', (req, res) => {
  const param = req.params.idOrSlug;
  const query = /^\d+$/.test(param)
    ? `SELECT p.*, c.name as category_name, c.slug as category_slug FROM products p LEFT JOIN categories c ON p.category_id = c.id WHERE p.id = ?`
    : `SELECT p.*, c.name as category_name, c.slug as category_slug FROM products p LEFT JOIN categories c ON p.category_id = c.id WHERE p.slug = ?`;

  const row = db.prepare(query).get(/^\d+$/.test(param) ? Number(param) : param);
  if (!row) {
    return res.status(404).json({ error: 'Product not found.' });
  }

  const reviews = db
    .prepare(
      `SELECT r.*, u.name as user_name
       FROM reviews r
       JOIN users u ON u.id = r.user_id
       WHERE r.product_id = ?
       ORDER BY r.created_at DESC`
    )
    .all(row.id);

  const related = db
    .prepare(
      `SELECT p.*, c.name as category_name, c.slug as category_slug
       FROM products p
       LEFT JOIN categories c ON p.category_id = c.id
       WHERE p.category_id = ? AND p.id != ? AND p.is_active = 1
       LIMIT 4`
    )
    .all(row.category_id, row.id)
    .map(formatProduct);

  res.json({
    product: formatProduct(row),
    reviews,
    related,
  });
});

router.post('/products/:id/reviews', authenticate, (req, res) => {
  try {
    const productId = Number(req.params.id);
    const { rating, title = '', comment } = req.body || {};
    const numRating = Number(rating);

    if (!numRating || numRating < 1 || numRating > 5 || !comment) {
      return res.status(400).json({ error: 'Rating (1-5) and comment are required.' });
    }

    const product = db.prepare('SELECT id FROM products WHERE id = ?').get(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found.' });
    }

    db.prepare(
      'INSERT INTO reviews (product_id, user_id, rating, title, comment) VALUES (?, ?, ?, ?, ?)'
    ).run(productId, req.user.id, numRating, String(title).trim(), String(comment).trim());

    const stats = db
      .prepare('SELECT AVG(rating) as avg_rating, COUNT(*) as count FROM reviews WHERE product_id = ?')
      .get(productId);

    db.prepare('UPDATE products SET rating = ?, review_count = ? WHERE id = ?').run(
      Math.round((stats.avg_rating || 0) * 10) / 10,
      stats.count,
      productId
    );

    const reviews = db
      .prepare(
        `SELECT r.*, u.name as user_name FROM reviews r JOIN users u ON u.id = r.user_id WHERE r.product_id = ? ORDER BY r.created_at DESC`
      )
      .all(productId);

    res.status(201).json({ reviews, rating: Math.round((stats.avg_rating || 0) * 10) / 10, review_count: stats.count });
  } catch (err) {
    res.status(500).json({ error: 'Failed to submit review: ' + err.message });
  }
});

module.exports = router;
