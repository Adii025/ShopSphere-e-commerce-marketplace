const express = require('express');
const crypto = require('crypto');
const { db } = require('../db');
const { authenticate } = require('../middleware/auth');
const {
  createRazorpayOrder,
  generateSignature,
  verifyRazorpaySignature,
} = require('../services/razorpayService');
const { sendPaymentConfirmationEmail } = require('../services/emailService');
const { generateInvoicePDF } = require('../services/invoiceService');
const { emitAdminEvent } = require('../realtime');

const router = express.Router();

function computeDiscount(grossTotal, couponCode) {
  const code = String(couponCode || '').trim().toUpperCase();
  if (!code) return { discount: 0, appliedCode: '' };
  if (code === 'WELCOME10') {
    return {
      discount: Math.min(2000, Math.round(grossTotal * 0.1)),
      appliedCode: 'WELCOME10',
    };
  }
  if (code === 'SPHERE500' && grossTotal >= 5000) {
    return { discount: 500, appliedCode: 'SPHERE500' };
  }
  return { discount: 0, appliedCode: '' };
}

function hydrateOrder(order) {
  if (!order) return null;
  const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(order.id);
  const payments = db
    .prepare('SELECT * FROM payments WHERE order_id = ? ORDER BY created_at DESC')
    .all(order.id);
  const refunds = db
    .prepare('SELECT * FROM refunds WHERE order_id = ? ORDER BY created_at DESC')
    .all(order.id);
  return {
    ...order,
    shipping_address: JSON.parse(order.shipping_address_json || '{}'),
    status_history: JSON.parse(order.status_history_json || '[]'),
    items,
    payments,
    refunds,
  };
}

router.post('/validate-coupon', authenticate, (req, res) => {
  const { couponCode, grossTotal } = req.body || {};
  const { discount, appliedCode } = computeDiscount(Number(grossTotal || 0), couponCode);
  if (!appliedCode) {
    return res.status(400).json({ error: 'Invalid coupon or minimum cart value not met (try WELCOME10 or SPHERE500).' });
  }
  res.json({ couponCode: appliedCode, discount });
});

router.post('/checkout', authenticate, async (req, res) => {
  try {
    const { shippingAddress, couponCode = '', paymentMethod = 'razorpay_upi' } = req.body || {};
    if (
      !shippingAddress ||
      !shippingAddress.full_name ||
      !shippingAddress.phone ||
      !shippingAddress.line1 ||
      !shippingAddress.city ||
      !shippingAddress.state ||
      !shippingAddress.pincode
    ) {
      return res.status(400).json({ error: 'Complete shipping address is required.' });
    }

    const cartItems = db
      .prepare(
        `SELECT ci.quantity, p.id as product_id, p.title, p.sku, p.price, p.stock, p.image_url
         FROM cart_items ci
         JOIN products p ON p.id = ci.product_id
         WHERE ci.user_id = ? AND p.is_active = 1`
      )
      .all(req.user.id);

    if (cartItems.length === 0) {
      return res.status(400).json({ error: 'Your shopping cart is empty.' });
    }

    for (const item of cartItems) {
      if (item.stock < item.quantity) {
        return res
          .status(400)
          .json({ error: `Insufficient stock for ${item.title} (${item.stock} left).` });
      }
    }

    const grossTotal = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const { discount, appliedCode } = computeDiscount(grossTotal, couponCode);
    const netGross = Math.max(0, grossTotal - discount);
    const taxableSubtotal = Math.round((netGross / 1.18) * 100) / 100;
    const gstAmount = Math.round((netGross - taxableSubtotal) * 100) / 100;
    const shippingFee = grossTotal >= 999 ? 0 : 79;
    const totalAmount = Math.round((netGross + shippingFee) * 100) / 100;

    const orderNumber = `SS-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
    const trackingNumber = `SSX-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
    const estDate = new Date(Date.now() + 4 * 86400000).toDateString();

    const initialHistory = [
      {
        status: 'placed',
        timestamp: new Date().toISOString(),
        note: 'Order created, awaiting Razorpay payment verification',
      },
    ];

    const insertOrder = db.prepare(`
      INSERT INTO orders (
        order_number, user_id, shipping_address_json, subtotal, gst_amount, shipping_fee,
        discount_amount, total_amount, coupon_code, payment_method, payment_status,
        order_status, tracking_number, estimated_delivery, status_history_json
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', 'placed', ?, ?, ?)
    `);

    const orderRes = insertOrder.run(
      orderNumber,
      req.user.id,
      JSON.stringify(shippingAddress),
      taxableSubtotal,
      gstAmount,
      shippingFee,
      discount,
      totalAmount,
      appliedCode,
      paymentMethod,
      trackingNumber,
      estDate,
      JSON.stringify(initialHistory)
    );

    const orderId = Number(orderRes.lastInsertRowid);
    const insertItem = db.prepare(
      'INSERT INTO order_items (order_id, product_id, title, sku, image_url, price, quantity) VALUES (?, ?, ?, ?, ?, ?, ?)'
    );
    for (const item of cartItems) {
      insertItem.run(orderId, item.product_id, item.title, item.sku, item.image_url, item.price, item.quantity);
    }

    const rzp = await createRazorpayOrder({
      amountInINR: totalAmount,
      receipt: orderNumber,
      notes: { orderId: String(orderId), userId: String(req.user.id) },
    });

    db.prepare(
      `INSERT INTO payments (order_id, user_id, razorpay_order_id, amount, currency, method, status, mode)
       VALUES (?, ?, ?, ?, 'INR', ?, 'created', ?)`
    ).run(orderId, req.user.id, rzp.razorpayOrderId, totalAmount, paymentMethod.replace('razorpay_', ''), rzp.mode);

    const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
    emitAdminEvent('order_created', { orderId, orderNumber });
    res.status(201).json({
      order: hydrateOrder(order),
      razorpay: rzp,
    });
  } catch (err) {
    res.status(500).json({ error: 'Checkout failed: ' + err.message });
  }
});

router.post('/:id/verify-payment', authenticate, async (req, res) => {
  try {
    const orderId = Number(req.params.id);
    const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
    if (!order || (order.user_id !== req.user.id && req.user.role !== 'admin')) {
      return res.status(404).json({ error: 'Order not found.' });
    }

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      method = 'upi',
      method_details = '',
      simulate = false,
    } = req.body || {};

    const paymentRow = db
      .prepare('SELECT * FROM payments WHERE order_id = ? AND razorpay_order_id = ? ORDER BY id DESC')
      .get(orderId, razorpay_order_id);

    if (!paymentRow) {
      return res.status(404).json({ error: 'Payment transaction record not found for this order.' });
    }

    let finalPaymentId = razorpay_payment_id;
    let finalSignature = razorpay_signature;

    // In Test Simulator mode, if caller requests simulated verification without external checkout.js
    if (simulate && paymentRow.mode === 'test_simulator') {
      finalPaymentId = finalPaymentId || `pay_sim_${crypto.randomBytes(7).toString('hex')}`;
      finalSignature = generateSignature(razorpay_order_id, finalPaymentId);
    }

    const isValid = verifyRazorpaySignature({
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: finalPaymentId,
      razorpaySignature: finalSignature,
    });

    if (!isValid) {
      db.prepare(
        "UPDATE payments SET status = 'failed', failure_reason = ? WHERE id = ?"
      ).run('Razorpay HMAC-SHA256 signature verification failed', paymentRow.id);
      db.prepare(
        "UPDATE orders SET payment_status = 'failed', updated_at = CURRENT_TIMESTAMP WHERE id = ?"
      ).run(orderId);

      return res.status(400).json({ error: 'Payment signature verification failed.' });
    }

    // Deduct stock if not already paid
    if (order.payment_status !== 'paid') {
      const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(orderId);
      const deductStmt = db.prepare(
        'UPDATE products SET stock = MAX(0, stock - ?) WHERE id = ?'
      );
      for (const item of items) {
        deductStmt.run(item.quantity, item.product_id);
      }
      // Clear customer cart
      db.prepare('DELETE FROM cart_items WHERE user_id = ?').run(order.user_id);
    }

    db.prepare(
      `UPDATE payments
       SET razorpay_payment_id = ?, razorpay_signature = ?, method = ?, method_details = ?, status = 'captured', failure_reason = ''
       WHERE id = ?`
    ).run(finalPaymentId, finalSignature, method, method_details, paymentRow.id);

    const history = JSON.parse(order.status_history_json || '[]');
    history.push({
      status: 'confirmed',
      timestamp: new Date().toISOString(),
      note: `Razorpay payment verified (${finalPaymentId}) via ${method.toUpperCase()}`,
    });

    db.prepare(
      `UPDATE orders
       SET payment_status = 'paid', order_status = 'confirmed', payment_method = ?,
           status_history_json = ?, updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`
    ).run(`razorpay_${method}`, JSON.stringify(history), orderId);

    const updatedOrder = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
    const updatedPayment = db.prepare('SELECT * FROM payments WHERE id = ?').get(paymentRow.id);
    const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(orderId);
    const customer = db.prepare('SELECT id, name, email, phone FROM users WHERE id = ?').get(order.user_id);

    const emailLog = await sendPaymentConfirmationEmail({
      user: customer,
      order: updatedOrder,
      payment: updatedPayment,
      items,
    });

    emitAdminEvent('payment_updated', { orderId, status: 'paid' });

    res.json({
      verified: true,
      order: hydrateOrder(updatedOrder),
      payment: updatedPayment,
      emailLog,
    });
  } catch (err) {
    res.status(500).json({ error: 'Payment verification error: ' + err.message });
  }
});

router.post('/:id/payment-failed', authenticate, (req, res) => {
  const orderId = Number(req.params.id);
  const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
  if (!order || order.user_id !== req.user.id) {
    return res.status(404).json({ error: 'Order not found.' });
  }

  const { razorpay_order_id, reason = 'Payment cancelled or declined by bank', method = 'card' } = req.body || {};

  if (razorpay_order_id) {
    db.prepare(
      "UPDATE payments SET status = 'failed', failure_reason = ?, method = ? WHERE order_id = ? AND razorpay_order_id = ?"
    ).run(reason, method, orderId, razorpay_order_id);
  }

  const history = JSON.parse(order.status_history_json || '[]');
  history.push({
    status: 'payment_failed',
    timestamp: new Date().toISOString(),
    note: reason,
  });

  db.prepare(
    "UPDATE orders SET payment_status = 'failed', status_history_json = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?"
  ).run(JSON.stringify(history), orderId);

  const updated = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
  emitAdminEvent('payment_updated', { orderId, status: 'failed' });
  res.json({ order: hydrateOrder(updated) });
});

router.post('/:id/retry-payment', authenticate, async (req, res) => {
  try {
    const orderId = Number(req.params.id);
    const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
    if (!order || order.user_id !== req.user.id) {
      return res.status(404).json({ error: 'Order not found.' });
    }
    if (order.payment_status === 'paid') {
      return res.status(400).json({ error: 'Order is already paid.' });
    }

    const rzp = await createRazorpayOrder({
      amountInINR: order.total_amount,
      receipt: `${order.order_number}-R`,
      notes: { orderId: String(orderId), retry: 'true' },
    });

    db.prepare(
      `INSERT INTO payments (order_id, user_id, razorpay_order_id, amount, currency, method, status, mode)
       VALUES (?, ?, ?, ?, 'INR', 'upi', 'created', ?)`
    ).run(orderId, req.user.id, rzp.razorpayOrderId, order.total_amount, rzp.mode);

    res.json({ order: hydrateOrder(order), razorpay: rzp });
  } catch (err) {
    res.status(500).json({ error: 'Failed to retry payment: ' + err.message });
  }
});

router.get('/', authenticate, (req, res) => {
  const orders = db
    .prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC')
    .all(req.user.id)
    .map(hydrateOrder);
  res.json({ orders });
});

router.get('/transactions/me', authenticate, (req, res) => {
  const transactions = db
    .prepare(
      `SELECT p.*, o.order_number
       FROM payments p
       JOIN orders o ON o.id = p.order_id
       WHERE p.user_id = ?
       ORDER BY p.created_at DESC`
    )
    .all(req.user.id);
  res.json({ transactions });
});

router.get('/:id', authenticate, (req, res) => {
  const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(Number(req.params.id));
  if (!order || (order.user_id !== req.user.id && req.user.role !== 'admin')) {
    return res.status(404).json({ error: 'Order not found.' });
  }
  res.json({ order: hydrateOrder(order) });
});

router.get('/:id/invoice', authenticate, (req, res) => {
  const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(Number(req.params.id));
  if (!order || (order.user_id !== req.user.id && req.user.role !== 'admin')) {
    return res.status(404).json({ error: 'Order not found.' });
  }

  const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(order.id);
  const payment = db
    .prepare("SELECT * FROM payments WHERE order_id = ? AND status IN ('captured', 'refunded', 'partially_refunded') ORDER BY id DESC")
    .get(order.id);
  const customer = db.prepare('SELECT id, name, email, phone FROM users WHERE id = ?').get(order.user_id);

  generateInvoicePDF(res, { order, items, payment, customer });
});

router.post('/:id/cancel', authenticate, (req, res) => {
  const orderId = Number(req.params.id);
  const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
  if (!order || order.user_id !== req.user.id) {
    return res.status(404).json({ error: 'Order not found.' });
  }
  if (!['placed', 'confirmed'].includes(order.order_status)) {
    return res.status(400).json({ error: 'Order cannot be cancelled once packed or shipped.' });
  }

  if (order.payment_status === 'paid') {
    const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(orderId);
    const restoreStmt = db.prepare('UPDATE products SET stock = stock + ? WHERE id = ?');
    for (const item of items) {
      restoreStmt.run(item.quantity, item.product_id);
    }
  }

  const history = JSON.parse(order.status_history_json || '[]');
  history.push({
    status: 'cancelled',
    timestamp: new Date().toISOString(),
    note: req.body?.reason || 'Cancelled by customer',
  });

  db.prepare(
    "UPDATE orders SET order_status = 'cancelled', status_history_json = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?"
  ).run(JSON.stringify(history), orderId);

  const updated = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
  emitAdminEvent('order_updated', { orderId, status: 'cancelled' });
  res.json({ order: hydrateOrder(updated) });
});

module.exports = router;
