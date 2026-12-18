const express = require('express');
const { db } = require('../db');
const { emitAdminEvent } = require('../realtime');

const router = express.Router();

router.post('/', (req, res) => {
  try {
    const { name, email, phone = '', subject, order_number = '', message } = req.body || {};
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: 'Name, email, subject, and message are required.' });
    }

    const result = db
      .prepare(
        'INSERT INTO contact_messages (name, email, phone, subject, order_number, message) VALUES (?, ?, ?, ?, ?, ?)'
      )
      .run(
        String(name).trim(),
        String(email).trim(),
        String(phone).trim(),
        String(subject).trim(),
        String(order_number).trim(),
        String(message).trim()
      );

    emitAdminEvent('contact_received', { id: Number(result.lastInsertRowid), subject });

    res.status(201).json({
      id: Number(result.lastInsertRowid),
      message: 'Your inquiry has been received. Our support team will respond within 24 business hours.',
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to submit contact form: ' + err.message });
  }
});

module.exports = router;
