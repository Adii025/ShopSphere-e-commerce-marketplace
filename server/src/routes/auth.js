const express = require('express');
const bcrypt = require('bcryptjs');
const { db } = require('../db');
const { signToken, authenticate } = require('../middleware/auth');
const { emitAdminEvent } = require('../realtime');

const router = express.Router();

router.post('/register', (req, res) => {
  try {
    const { name, email, password, phone = '' } = req.body || {};
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required.' });
    }
    if (String(password).length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters long.' });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(normalizedEmail);
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    const passwordHash = bcrypt.hashSync(password, 10);
    const result = db
      .prepare('INSERT INTO users (name, email, password_hash, phone, role) VALUES (?, ?, ?, ?, ?)')
      .run(String(name).trim(), normalizedEmail, passwordHash, String(phone).trim(), 'customer');

    const user = db
      .prepare('SELECT id, name, email, phone, role, avatar_url, created_at FROM users WHERE id = ?')
      .get(Number(result.lastInsertRowid));

    const token = signToken(user);
    emitAdminEvent('user_registered', { userId: user.id, name: user.name, email: user.email });
    res.status(201).json({ token, user });
  } catch (err) {
    res.status(500).json({ error: 'Failed to register account: ' + err.message });
  }
});

router.post('/login', (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const userRow = db.prepare('SELECT * FROM users WHERE email = ?').get(normalizedEmail);
    if (!userRow) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }
    if (!userRow.is_active) {
      return res.status(403).json({ error: 'Account is deactivated. Contact support.' });
    }

    const valid = bcrypt.compareSync(password, userRow.password_hash);
    if (!valid) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const user = {
      id: userRow.id,
      name: userRow.name,
      email: userRow.email,
      phone: userRow.phone,
      role: userRow.role,
      avatar_url: userRow.avatar_url,
      created_at: userRow.created_at,
    };

    const token = signToken(user);
    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ error: 'Login failed: ' + err.message });
  }
});

router.get('/me', authenticate, (req, res) => {
  const addresses = db
    .prepare('SELECT * FROM addresses WHERE user_id = ? ORDER BY is_default DESC, id DESC')
    .all(req.user.id);
  res.json({ user: req.user, addresses });
});

router.put('/profile', authenticate, (req, res) => {
  try {
    const { name, phone, avatar_url, currentPassword, newPassword } = req.body || {};
    const userRow = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id);

    let nextHash = userRow.password_hash;
    if (newPassword) {
      if (!currentPassword || !bcrypt.compareSync(currentPassword, userRow.password_hash)) {
        return res.status(400).json({ error: 'Current password is incorrect.' });
      }
      if (String(newPassword).length < 6) {
        return res.status(400).json({ error: 'New password must be at least 6 characters.' });
      }
      nextHash = bcrypt.hashSync(newPassword, 10);
    }

    db.prepare(
      'UPDATE users SET name = ?, phone = ?, avatar_url = ?, password_hash = ? WHERE id = ?'
    ).run(
      name !== undefined ? String(name).trim() : userRow.name,
      phone !== undefined ? String(phone).trim() : userRow.phone,
      avatar_url !== undefined ? String(avatar_url).trim() : userRow.avatar_url,
      nextHash,
      req.user.id
    );

    const updated = db
      .prepare('SELECT id, name, email, phone, role, avatar_url, created_at FROM users WHERE id = ?')
      .get(req.user.id);
    res.json({ user: updated });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update profile: ' + err.message });
  }
});

router.post('/addresses', authenticate, (req, res) => {
  try {
    const { label = 'Home', full_name, phone, line1, line2 = '', city, state, pincode, is_default = false } = req.body || {};
    if (!full_name || !phone || !line1 || !city || !state || !pincode) {
      return res.status(400).json({ error: 'All required address fields must be filled.' });
    }

    if (is_default) {
      db.prepare('UPDATE addresses SET is_default = 0 WHERE user_id = ?').run(req.user.id);
    }

    const countRow = db.prepare('SELECT COUNT(*) as c FROM addresses WHERE user_id = ?').get(req.user.id);
    const makeDefault = is_default || countRow.c === 0 ? 1 : 0;

    const result = db
      .prepare(
        'INSERT INTO addresses (user_id, label, full_name, phone, line1, line2, city, state, pincode, is_default) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
      )
      .run(req.user.id, label, full_name, phone, line1, line2, city, state, pincode, makeDefault);

    const address = db.prepare('SELECT * FROM addresses WHERE id = ?').get(Number(result.lastInsertRowid));
    res.status(201).json({ address });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save address: ' + err.message });
  }
});

router.delete('/addresses/:id', authenticate, (req, res) => {
  db.prepare('DELETE FROM addresses WHERE id = ? AND user_id = ?').run(Number(req.params.id), req.user.id);
  res.json({ success: true });
});

router.patch('/addresses/:id/default', authenticate, (req, res) => {
  db.prepare('UPDATE addresses SET is_default = 0 WHERE user_id = ?').run(req.user.id);
  db.prepare('UPDATE addresses SET is_default = 1 WHERE id = ? AND user_id = ?').run(Number(req.params.id), req.user.id);
  const addresses = db.prepare('SELECT * FROM addresses WHERE user_id = ? ORDER BY is_default DESC, id DESC').all(req.user.id);
  res.json({ addresses });
});

module.exports = router;
