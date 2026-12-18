require('dotenv').config();
const bcrypt = require('bcryptjs');
const { db, initSchema } = require('./db');
const { buildCatalog } = require('./catalogData');

function syncCatalogData() {
  const { categories, products } = buildCatalog();

  const insertCat = db.prepare(
    'INSERT OR IGNORE INTO categories (name, slug, description, image_url) VALUES (?, ?, ?, ?)'
  );
  const getCatBySlug = db.prepare('SELECT id FROM categories WHERE slug = ?');
  const getCatByName = db.prepare('SELECT id FROM categories WHERE name = ?');

  const insertProd = db.prepare(`
    INSERT OR IGNORE INTO products (
      category_id, title, slug, brand, sku, description, highlights_json, specs_json,
      price, mrp, stock, rating, review_count, image_url, gallery_json, is_featured
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const checkProd = db.prepare('SELECT id FROM products WHERE title = ?');

  db.exec('BEGIN');
  try {
    const catMap = {};
    for (const c of categories) {
      insertCat.run(c.name, c.slug, c.description, c.image_url);
      const row = getCatBySlug.get(c.slug) || getCatByName.get(c.name);
      if (row) catMap[c.slug] = row.id;
    }

    let insertedProducts = 0;
    for (const p of products) {
      const existing = checkProd.get(p.title);
      if (!existing && catMap[p.catSlug]) {
        const res = insertProd.run(
          catMap[p.catSlug],
          p.title,
          p.slug,
          p.brand,
          p.sku,
          p.description,
          JSON.stringify(p.highlights),
          JSON.stringify(p.specs),
          p.price,
          p.mrp,
          p.stock,
          p.rating,
          p.review_count,
          p.image_url,
          JSON.stringify(p.gallery),
          p.is_featured
        );
        if (res.changes > 0) insertedProducts += 1;
      }
    }
    db.exec('COMMIT');
    return { categoriesCount: categories.length, insertedProducts };
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

function ensureAdminAccount() {
  const adminEmail = 'admin@shopsphere.in';
  const existingAdmin = db.prepare('SELECT id, role, is_active FROM users WHERE email = ?').get(adminEmail);
  const adminHash = bcrypt.hashSync('Admin@123', 10);

  if (!existingAdmin) {
    db.prepare(
      'INSERT INTO users (name, email, password_hash, phone, role, is_active) VALUES (?, ?, ?, ?, ?, 1)'
    ).run('ShopSphere Admin', adminEmail, adminHash, '+91 80 4568 9200', 'admin');
  } else {
    db.prepare('UPDATE users SET role = ?, is_active = 1 WHERE id = ?').run('admin', existingAdmin.id);
  }
}

function ensureSeeded() {
  initSchema();
  ensureAdminAccount();

  const catCount = db.prepare('SELECT COUNT(*) as count FROM categories').get().count;
  const prodCount = db.prepare('SELECT COUNT(*) as count FROM products').get().count;

  if (catCount < 82 || prodCount < 410) {
    const syncResult = syncCatalogData();
    return {
      seeded: true,
      message: `Catalog ready (${syncResult.categoriesCount} categories, +${syncResult.insertedProducts} products). No dummy orders/customers.`,
    };
  }
  return { seeded: false, message: 'Catalog and admin account already ready.' };
}

function resetCleanDatabase() {
  initSchema();
  db.exec(`
    DELETE FROM refunds;
    DELETE FROM payments;
    DELETE FROM order_items;
    DELETE FROM orders;
    DELETE FROM cart_items;
    DELETE FROM wishlist;
    DELETE FROM reviews;
    DELETE FROM addresses;
    DELETE FROM email_logs;
    DELETE FROM contact_messages;
    DELETE FROM products;
    DELETE FROM categories;
    DELETE FROM users;
  `);
  ensureAdminAccount();
  const syncResult = syncCatalogData();
  return {
    message: `Clean database initialized: Admin account + ${syncResult.categoriesCount} categories + ${syncResult.insertedProducts} products (0 default dummy orders/customers).`,
  };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  if (args.includes('--reset')) {
    console.log(resetCleanDatabase().message);
  } else {
    console.log(ensureSeeded().message);
  }
}

module.exports = { ensureSeeded, syncCatalogData, resetCleanDatabase };
