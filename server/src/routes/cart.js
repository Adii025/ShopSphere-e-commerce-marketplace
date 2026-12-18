const express = require('express');
const { db } = require('../db');
const { authenticate } = require('../middleware/auth');

const router = express.Router();
router.use(authenticate);

function getCartResponse(userId) {
  const items = db
    .prepare(
      `SELECT ci.id as cart_item_id, ci.quantity, p.id as product_id, p.title, p.slug, p.brand,
              p.sku, p.price, p.mrp, p.stock, p.image_url
       FROM cart_items ci
       JOIN products p ON p.id = ci.product_id
       WHERE ci.user_id = ? AND p.is_active = 1
       ORDER BY ci.created_at DESC`
    )
    .all(userId);

  const grossTotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  // Prices are GST-inclusive in Indian retail; show breakdown cleanly
  const taxableSubtotal = Math.round((grossTotal / 1.18) * 100) / 100;
  const gstAmount = Math.round((grossTotal - taxableSubtotal) * 100) / 100;
  const shippingFee = grossTotal === 0 || grossTotal >= 999 ? 0 : 79;
  const totalAmount = Math.round((grossTotal + shippingFee) * 100) / 100;
  const totalSavings = items.reduce(
    (acc, item) => acc + Math.max(0, item.mrp - item.price) * item.quantity,
    0
  );

  return {
    items,
    summary: {
      itemCount: items.reduce((acc, i) => acc + i.quantity, 0),
      grossTotal,
      taxableSubtotal,
      gstAmount,
      shippingFee,
      totalAmount,
      totalSavings,
    },
  };
}

router.get('/', (req, res) => {
  res.json(getCartResponse(req.user.id));
});

router.post('/', (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body || {};
    const pid = Number(productId);
    const qty = Math.max(1, Number(quantity) || 1);

    const product = db.prepare('SELECT id, stock, title FROM products WHERE id = ? AND is_active = 1').get(pid);
    if (!product) return res.status(404).json({ error: 'Product not found.' });
    if (product.stock < 1) return res.status(400).json({ error: `${product.title} is out of stock.` });

    const existing = db
      .prepare('SELECT id, quantity FROM cart_items WHERE user_id = ? AND product_id = ?')
      .get(req.user.id, pid);

    const nextQty = existing ? existing.quantity + qty : qty;
    if (nextQty > product.stock) {
      return res.status(400).json({ error: `Only ${product.stock} units available in stock.` });
    }

    if (existing) {
      db.prepare('UPDATE cart_items SET quantity = ? WHERE id = ?').run(nextQty, existing.id);
    } else {
      db.prepare('INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)').run(
        req.user.id,
        pid,
        nextQty
      );
    }

    res.json(getCartResponse(req.user.id));
  } catch (err) {
    res.status(500).json({ error: 'Failed to add to cart: ' + err.message });
  }
});

router.put('/:productId', (req, res) => {
  const pid = Number(req.params.productId);
  const qty = Number(req.body?.quantity);

  if (qty <= 0) {
    db.prepare('DELETE FROM cart_items WHERE user_id = ? AND product_id = ?').run(req.user.id, pid);
    return res.json(getCartResponse(req.user.id));
  }

  const product = db.prepare('SELECT id, stock FROM products WHERE id = ? AND is_active = 1').get(pid);
  if (!product) return res.status(404).json({ error: 'Product not found.' });
  if (qty > product.stock) {
    return res.status(400).json({ error: `Only ${product.stock} units available in stock.` });
  }

  db.prepare('UPDATE cart_items SET quantity = ? WHERE user_id = ? AND product_id = ?').run(
    qty,
    req.user.id,
    pid
  );
  res.json(getCartResponse(req.user.id));
});

router.delete('/:productId', (req, res) => {
  db.prepare('DELETE FROM cart_items WHERE user_id = ? AND product_id = ?').run(
    req.user.id,
    Number(req.params.productId)
  );
  res.json(getCartResponse(req.user.id));
});

router.delete('/', (req, res) => {
  db.prepare('DELETE FROM cart_items WHERE user_id = ?').run(req.user.id);
  res.json(getCartResponse(req.user.id));
});

module.exports = router;
