const express = require('express');
const { db } = require('../db');
const { authenticate, requireAdmin } = require('../middleware/auth');
const { issueRazorpayRefund } = require('../services/razorpayService');
const { sendRefundConfirmationEmail } = require('../services/emailService');
const { adminBus, emitAdminEvent } = require('../realtime');

const router = express.Router();

router.use(authenticate, requireAdmin);

// Real-time Server-Sent Events stream for Admin Dashboard
router.get('/stream', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

  res.write(`data: ${JSON.stringify({ type: 'connected', timestamp: new Date().toISOString() })}\n\n`);

  const onEvent = (evt) => {
    res.write(`data: ${JSON.stringify(evt)}\n\n`);
  };
  adminBus.on('event', onEvent);

  const heartbeat = setInterval(() => {
    res.write(`: ping\n\n`);
  }, 20000);

  req.on('close', () => {
    clearInterval(heartbeat);
    adminBus.off('event', onEvent);
  });
});

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

router.get('/dashboard', (req, res) => {
  const revenueRow = db
    .prepare("SELECT COALESCE(SUM(total_amount), 0) as total FROM orders WHERE payment_status IN ('paid', 'partially_refunded')")
    .get();
  const ordersRow = db.prepare('SELECT COUNT(*) as total FROM orders').get();
  const customersRow = db.prepare("SELECT COUNT(*) as total FROM users WHERE role = 'customer'").get();
  const productsRow = db.prepare('SELECT COUNT(*) as total FROM products WHERE is_active = 1').get();
  const lowStockRow = db.prepare('SELECT COUNT(*) as total FROM products WHERE is_active = 1 AND stock <= 10').get();
  const refundsRow = db.prepare('SELECT COALESCE(SUM(amount), 0) as total, COUNT(*) as count FROM refunds').get();

  const ordersByStatus = db
    .prepare('SELECT order_status as status, COUNT(*) as count FROM orders GROUP BY order_status')
    .all();

  const paymentMethods = db
    .prepare(
      "SELECT method, COUNT(*) as count, COALESCE(SUM(amount), 0) as volume FROM payments WHERE status IN ('captured', 'refunded', 'partially_refunded') GROUP BY method"
    )
    .all();

  const salesByDay = db
    .prepare(
      `SELECT substr(created_at, 1, 10) as date,
              COUNT(*) as orders,
              COALESCE(SUM(total_amount), 0) as revenue
       FROM orders
       WHERE payment_status IN ('paid', 'partially_refunded', 'refunded')
       GROUP BY substr(created_at, 1, 10)
       ORDER BY date ASC
       LIMIT 30`
    )
    .all();

  const topProducts = db
    .prepare(
      `SELECT oi.product_id, oi.title, SUM(oi.quantity) as units_sold, SUM(oi.price * oi.quantity) as revenue
       FROM order_items oi
       JOIN orders o ON o.id = oi.order_id
       WHERE o.order_status != 'cancelled'
       GROUP BY oi.product_id, oi.title
       ORDER BY revenue DESC
       LIMIT 5`
    )
    .all();

  const recentOrders = db
    .prepare(
      `SELECT o.*, u.name as customer_name, u.email as customer_email
       FROM orders o
       JOIN users u ON u.id = o.user_id
       ORDER BY o.created_at DESC
       LIMIT 8`
    )
    .all();

  res.json({
    kpis: {
      totalRevenue: revenueRow.total,
      totalOrders: ordersRow.total,
      totalCustomers: customersRow.total,
      totalProducts: productsRow.total,
      lowStockCount: lowStockRow.total,
      totalRefunded: refundsRow.total,
      refundCount: refundsRow.count,
    },
    ordersByStatus,
    paymentMethods,
    salesByDay,
    topProducts,
    recentOrders,
  });
});

router.get('/analytics/report', (req, res) => {
  const { format = 'json', from = '', to = '' } = req.query;
  const conditions = ['1=1'];
  const params = [];

  if (from) {
    conditions.push('substr(o.created_at, 1, 10) >= ?');
    params.push(from);
  }
  if (to) {
    conditions.push('substr(o.created_at, 1, 10) <= ?');
    params.push(to);
  }

  const rows = db
    .prepare(
      `SELECT o.order_number, o.created_at, u.name as customer_name, u.email as customer_email,
              o.subtotal, o.gst_amount, o.shipping_fee, o.discount_amount, o.total_amount,
              o.payment_method, o.payment_status, o.order_status
       FROM orders o
       JOIN users u ON u.id = o.user_id
       WHERE ${conditions.join(' AND ')}
       ORDER BY o.created_at DESC`
    )
    .all(...params);

  if (format === 'csv') {
    const header = [
      'Order Number',
      'Date',
      'Customer Name',
      'Customer Email',
      'Subtotal (INR)',
      'GST (INR)',
      'Shipping (INR)',
      'Discount (INR)',
      'Total (INR)',
      'Payment Method',
      'Payment Status',
      'Order Status',
    ].join(',');

    const lines = rows.map((r) =>
      [
        r.order_number,
        r.created_at,
        `"${String(r.customer_name).replace(/"/g, '""')}"`,
        r.customer_email,
        r.subtotal,
        r.gst_amount,
        r.shipping_fee,
        r.discount_amount,
        r.total_amount,
        r.payment_method,
        r.payment_status,
        r.order_status,
      ].join(',')
    );

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="shopsphere-sales-report.csv"');
    return res.send([header, ...lines].join('\n'));
  }

  const summary = rows.reduce(
    (acc, r) => {
      acc.orders += 1;
      if (r.payment_status === 'paid') {
        acc.paidRevenue += Number(r.total_amount || 0);
        acc.totalGst += Number(r.gst_amount || 0);
      }
      return acc;
    },
    { orders: 0, paidRevenue: 0, totalGst: 0 }
  );

  res.json({ summary, rows });
});

// Product Management
router.get('/products', (req, res) => {
  const products = db
    .prepare(
      `SELECT p.*, c.name as category_name
       FROM products p
       LEFT JOIN categories c ON c.id = p.category_id
       ORDER BY p.id DESC`
    )
    .all()
    .map((r) => ({
      ...r,
      highlights: JSON.parse(r.highlights_json || '[]'),
      specs: JSON.parse(r.specs_json || '{}'),
    }));
  res.json({ products });
});

router.post('/products', (req, res) => {
  try {
    const {
      category_id,
      title,
      brand,
      sku,
      description,
      highlights = [],
      specs = {},
      price,
      mrp,
      stock = 0,
      image_url,
      is_featured = 0,
    } = req.body || {};

    if (!title || !brand || !sku || !price || !image_url) {
      return res.status(400).json({ error: 'Title, brand, SKU, price, and image URL are required.' });
    }

    const slug = `${slugify(title)}-${Date.now().toString().slice(-4)}`;
    const result = db
      .prepare(
        `INSERT INTO products (
          category_id, title, slug, brand, sku, description, highlights_json, specs_json,
          price, mrp, stock, image_url, is_featured
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        category_id ? Number(category_id) : null,
        title,
        slug,
        brand,
        sku,
        description || title,
        JSON.stringify(Array.isArray(highlights) ? highlights : []),
        JSON.stringify(typeof specs === 'object' && specs ? specs : {}),
        Number(price),
        Number(mrp || price),
        Number(stock),
        image_url,
        is_featured ? 1 : 0
      );

    const product = db.prepare('SELECT * FROM products WHERE id = ?').get(Number(result.lastInsertRowid));
    res.status(201).json({ product });
  } catch (err) {
    res.status(500).json({ error: 'Failed to create product: ' + err.message });
  }
});

router.put('/products/:id', (req, res) => {
  try {
    const id = Number(req.params.id);
    const existing = db.prepare('SELECT * FROM products WHERE id = ?').get(id);
    if (!existing) return res.status(404).json({ error: 'Product not found.' });

    const {
      category_id = existing.category_id,
      title = existing.title,
      brand = existing.brand,
      sku = existing.sku,
      description = existing.description,
      highlights,
      specs,
      price = existing.price,
      mrp = existing.mrp,
      stock = existing.stock,
      image_url = existing.image_url,
      is_featured = existing.is_featured,
      is_active = existing.is_active,
    } = req.body || {};

    db.prepare(
      `UPDATE products
       SET category_id = ?, title = ?, brand = ?, sku = ?, description = ?,
           highlights_json = ?, specs_json = ?, price = ?, mrp = ?, stock = ?,
           image_url = ?, is_featured = ?, is_active = ?
       WHERE id = ?`
    ).run(
      category_id ? Number(category_id) : null,
      title,
      brand,
      sku,
      description,
      highlights !== undefined ? JSON.stringify(highlights) : existing.highlights_json,
      specs !== undefined ? JSON.stringify(specs) : existing.specs_json,
      Number(price),
      Number(mrp),
      Number(stock),
      image_url,
      is_featured ? 1 : 0,
      is_active ? 1 : 0,
      id
    );

    const updated = db.prepare('SELECT * FROM products WHERE id = ?').get(id);
    res.json({ product: updated });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update product: ' + err.message });
  }
});

router.delete('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  db.prepare('UPDATE products SET is_active = 0 WHERE id = ?').run(id);
  res.json({ success: true });
});

router.patch('/inventory/:id', (req, res) => {
  const id = Number(req.params.id);
  const stock = Math.max(0, Number(req.body?.stock ?? 0));
  db.prepare('UPDATE products SET stock = ? WHERE id = ?').run(stock, id);
  const product = db.prepare('SELECT * FROM products WHERE id = ?').get(id);
  res.json({ product });
});

// Category Management
router.post('/categories', (req, res) => {
  try {
    const { name, description = '', image_url = '' } = req.body || {};
    if (!name) return res.status(400).json({ error: 'Category name is required.' });
    const slug = slugify(name);
    const result = db
      .prepare('INSERT INTO categories (name, slug, description, image_url) VALUES (?, ?, ?, ?)')
      .run(name.trim(), slug, description, image_url);
    const category = db.prepare('SELECT * FROM categories WHERE id = ?').get(Number(result.lastInsertRowid));
    res.status(201).json({ category });
  } catch (err) {
    res.status(500).json({ error: 'Failed to add category: ' + err.message });
  }
});

router.put('/categories/:id', (req, res) => {
  const id = Number(req.params.id);
  const { name, description, image_url } = req.body || {};
  const existing = db.prepare('SELECT * FROM categories WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Category not found.' });

  db.prepare('UPDATE categories SET name = ?, description = ?, image_url = ? WHERE id = ?').run(
    name ?? existing.name,
    description ?? existing.description,
    image_url ?? existing.image_url,
    id
  );
  const updated = db.prepare('SELECT * FROM categories WHERE id = ?').get(id);
  res.json({ category: updated });
});

router.delete('/categories/:id', (req, res) => {
  db.prepare('DELETE FROM categories WHERE id = ?').run(Number(req.params.id));
  res.json({ success: true });
});

// Customers
router.get('/customers', (req, res) => {
  const customers = db
    .prepare(
      `SELECT u.id, u.name, u.email, u.phone, u.role, u.is_active, u.created_at,
              COUNT(DISTINCT o.id) as order_count,
              COALESCE(SUM(CASE WHEN o.payment_status = 'paid' THEN o.total_amount ELSE 0 END), 0) as total_spent
       FROM users u
       LEFT JOIN orders o ON o.user_id = u.id
       GROUP BY u.id
       ORDER BY u.created_at DESC`
    )
    .all();
  res.json({ customers });
});

router.patch('/customers/:id/toggle', (req, res) => {
  const id = Number(req.params.id);
  if (id === req.user.id) {
    return res.status(400).json({ error: 'Cannot deactivate your own admin account.' });
  }
  const user = db.prepare('SELECT is_active FROM users WHERE id = ?').get(id);
  if (!user) return res.status(404).json({ error: 'User not found.' });
  const next = user.is_active ? 0 : 1;
  db.prepare('UPDATE users SET is_active = ? WHERE id = ?').run(next, id);
  res.json({ is_active: next });
});

// Orders Management
router.get('/orders', (req, res) => {
  const orders = db
    .prepare(
      `SELECT o.*, u.name as customer_name, u.email as customer_email
       FROM orders o
       JOIN users u ON u.id = o.user_id
       ORDER BY o.created_at DESC`
    )
    .all()
    .map((o) => ({
      ...o,
      shipping_address: JSON.parse(o.shipping_address_json || '{}'),
      status_history: JSON.parse(o.status_history_json || '[]'),
      items: db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(o.id),
      payments: db.prepare('SELECT * FROM payments WHERE order_id = ? ORDER BY id DESC').all(o.id),
      refunds: db.prepare('SELECT * FROM refunds WHERE order_id = ? ORDER BY id DESC').all(o.id),
    }));
  res.json({ orders });
});

router.patch('/orders/:id/status', (req, res) => {
  const id = Number(req.params.id);
  const { order_status, tracking_number, estimated_delivery, note } = req.body || {};
  const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(id);
  if (!order) return res.status(404).json({ error: 'Order not found.' });

  const history = JSON.parse(order.status_history_json || '[]');
  if (order_status && order_status !== order.order_status) {
    history.push({
      status: order_status,
      timestamp: new Date().toISOString(),
      note: note || `Order status updated to ${order_status.replace(/_/g, ' ')}`,
    });
  }

  db.prepare(
    `UPDATE orders
     SET order_status = ?, tracking_number = ?, estimated_delivery = ?,
         status_history_json = ?, updated_at = CURRENT_TIMESTAMP
     WHERE id = ?`
  ).run(
    order_status || order.order_status,
    tracking_number !== undefined ? tracking_number : order.tracking_number,
    estimated_delivery !== undefined ? estimated_delivery : order.estimated_delivery,
    JSON.stringify(history),
    id
  );

  const updated = db.prepare('SELECT * FROM orders WHERE id = ?').get(id);
  emitAdminEvent('order_updated', { orderId: id, status: updated.order_status });
  res.json({
    order: {
      ...updated,
      status_history: JSON.parse(updated.status_history_json || '[]'),
    },
  });
});

// Transactions & Refunds
router.get('/transactions', (req, res) => {
  const transactions = db
    .prepare(
      `SELECT p.*, o.order_number, o.order_status, o.total_amount as order_total,
              u.name as customer_name, u.email as customer_email
       FROM payments p
       JOIN orders o ON o.id = p.order_id
       JOIN users u ON u.id = p.user_id
       ORDER BY p.created_at DESC`
    )
    .all();

  const refunds = db
    .prepare(
      `SELECT r.*, o.order_number, u.name as customer_name, u.email as customer_email
       FROM refunds r
       JOIN orders o ON o.id = r.order_id
       JOIN users u ON u.id = r.user_id
       ORDER BY r.created_at DESC`
    )
    .all();

  res.json({ transactions, refunds });
});

router.post('/refunds', async (req, res) => {
  try {
    const { orderId, paymentId, amount, reason = 'Customer refund request approved' } = req.body || {};

    const payment = paymentId
      ? db.prepare('SELECT * FROM payments WHERE id = ?').get(Number(paymentId))
      : db
          .prepare("SELECT * FROM payments WHERE order_id = ? AND status IN ('captured', 'partially_refunded') ORDER BY id DESC")
          .get(Number(orderId));

    if (!payment) {
      return res.status(404).json({ error: 'Captured Razorpay payment not found for this order.' });
    }

    const existingRefunded = db
      .prepare('SELECT COALESCE(SUM(amount), 0) as sum FROM refunds WHERE payment_id = ?')
      .get(payment.id).sum;

    const maxRefundable = Math.round((payment.amount - existingRefunded) * 100) / 100;
    const refundAmount = amount ? Number(amount) : maxRefundable;

    if (refundAmount <= 0 || refundAmount > maxRefundable) {
      return res.status(400).json({ error: `Invalid refund amount. Maximum refundable is Rs. ${maxRefundable}.` });
    }

    const rzpRefund = await issueRazorpayRefund({
      razorpayPaymentId: payment.razorpay_payment_id,
      amountInINR: refundAmount,
      notes: { reason, orderId: String(payment.order_id) },
    });

    const refRes = db
      .prepare(
        `INSERT INTO refunds (payment_id, order_id, user_id, razorpay_refund_id, amount, reason, status, processed_by)
         VALUES (?, ?, ?, ?, ?, ?, 'processed', ?)`
      )
      .run(
        payment.id,
        payment.order_id,
        payment.user_id,
        rzpRefund.razorpayRefundId,
        refundAmount,
        reason,
        req.user.id
      );

    const isFullRefund = existingRefunded + refundAmount >= payment.amount - 0.01;
    const nextStatus = isFullRefund ? 'refunded' : 'partially_refunded';

    db.prepare('UPDATE payments SET status = ? WHERE id = ?').run(nextStatus, payment.id);

    const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(payment.order_id);
    const history = JSON.parse(order.status_history_json || '[]');
    history.push({
      status: 'refunded',
      timestamp: new Date().toISOString(),
      note: `Refund of Rs. ${refundAmount} processed (${rzpRefund.razorpayRefundId}): ${reason}`,
    });

    db.prepare(
      `UPDATE orders
       SET payment_status = ?, order_status = ?, status_history_json = ?, updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`
    ).run(
      nextStatus,
      isFullRefund ? 'returned' : order.order_status,
      JSON.stringify(history),
      payment.order_id
    );

    const refund = db.prepare('SELECT * FROM refunds WHERE id = ?').get(Number(refRes.lastInsertRowid));
    const customer = db.prepare('SELECT id, name, email FROM users WHERE id = ?').get(payment.user_id);
    await sendRefundConfirmationEmail({ user: customer, order, refund });

    emitAdminEvent('refund_issued', { refundId: refund.id, orderId: payment.order_id });

    res.status(201).json({ refund });
  } catch (err) {
    res.status(500).json({ error: 'Refund failed: ' + err.message });
  }
});

router.get('/emails', (req, res) => {
  const emails = db.prepare('SELECT * FROM email_logs ORDER BY created_at DESC LIMIT 50').all();
  res.json({ emails });
});

router.get('/messages', (req, res) => {
  const messages = db.prepare('SELECT * FROM contact_messages ORDER BY created_at DESC').all();
  res.json({ messages });
});

router.patch('/messages/:id/resolve', (req, res) => {
  db.prepare("UPDATE contact_messages SET status = 'resolved' WHERE id = ?").run(Number(req.params.id));
  res.json({ success: true });
});

module.exports = router;
