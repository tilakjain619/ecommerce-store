const express = require('express');
const router = express.Router();
const pool = require('../db');
const { sendOrderConfirmation, sendOtpEmail } = require('../email');

// Create order: expects { customer: { name, email }, items: [{product_id, quantity}] }
router.post('/', async (req, res, next) => {
  const payload = req.body;
  if (!payload || !payload.customer || !payload.items || !payload.items.length) {
    return res.status(400).json({ message: 'Invalid payload' });
  }

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    // Calculate total and check stock
    let total = 0;
    for (const it of payload.items) {
      const [pRows] = await conn.query('SELECT id, price, stock, name FROM products WHERE id = ? FOR UPDATE', [it.product_id]);
      if (!pRows.length) throw new Error(`Product ${it.product_id} not found`);
      const p = pRows[0];
      if (p.stock < it.quantity) throw new Error(`Not enough stock for product ${p.name}`);
      total += Number(p.price) * Number(it.quantity);
    }

    // Insert order
    const [orderRes] = await conn.query('INSERT INTO orders (customer_name, customer_email, total) VALUES (?,?,?)', [payload.customer.name, payload.customer.email, total]);
    const orderId = orderRes.insertId;

    // Insert order items and decrement stock
    for (const it of payload.items) {
      const [pRows] = await conn.query('SELECT id, price FROM products WHERE id = ?', [it.product_id]);
      const price = pRows[0].price;
      await conn.query('INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES (?,?,?,?)', [orderId, it.product_id, it.quantity, price]);
      await conn.query('UPDATE products SET stock = stock - ? WHERE id = ?', [it.quantity, it.product_id]);
    }

    await conn.commit();

    // Send confirmation email (best-effort)
    const itemsHtml = payload.items.map(i => `<li>Product ${i.product_id} x ${i.quantity}</li>`).join('');
    const html = `Hello ${payload.customer.name},

Thank you for your order #${orderId}!

Items Ordered:
${itemsText}

Total Amount: $${total.toFixed(2)}

We appreciate your business and hope you enjoy your purchase. If you have any questions or need support, feel free to reach out.

Best regards,  
The Foodzy Team`;
    try {
      await sendOrderConfirmation(payload.customer.email, `Order #${orderId} confirmation`, html);
    } catch (mailErr) {
      console.error('Failed to send order email', mailErr);
    }

    res.status(201).json({ orderId, total });
  } catch (err) {
    await conn.rollback();
    next(err);
  } finally {
    conn.release();
  }
});

module.exports = router;

// Send OTP for order verification. Expects full order payload: { customer: { name, email }, items: [...] }
router.post('/send-otp', async (req, res, next) => {
  const payload = req.body;
  if (!payload || !payload.customer || !payload.customer.email || !payload.items || !payload.items.length) {
    return res.status(400).json({ message: 'Invalid payload for OTP' });
  }

  try {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    const [resInsert] = await pool.query('INSERT INTO otps (email, code, payload, expires_at) VALUES (?,?,?,?)', [payload.customer.email, code, JSON.stringify(payload), expiresAt]);

    // send code by email (best-effort)
    try {
      await sendOtpEmail(payload.customer.email, code);
    } catch (mailErr) {
      console.error('Failed to send OTP email', mailErr);
    }

    res.status(201).json({ otpId: resInsert.insertId });
  } catch (err) {
    next(err);
  }
});

// Verify OTP and create order. Expects { otpId, code }
router.post('/verify-otp', async (req, res, next) => {
  const { otpId, code } = req.body || {};
  if (!otpId || !code) return res.status(400).json({ message: 'otpId and code required' });

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const [rows] = await conn.query('SELECT * FROM otps WHERE id = ? FOR UPDATE', [otpId]);
    if (!rows.length) throw new Error('OTP not found');
    const otp = rows[0];
    if (otp.used) throw new Error('OTP already used');
    if (new Date(otp.expires_at) < new Date()) throw new Error('OTP expired');
    if (String(otp.code) !== String(code)) throw new Error('Invalid OTP code');

    // mark used
    await conn.query('UPDATE otps SET used = 1 WHERE id = ?', [otpId]);

    // payload stored as JSON
    const payload = typeof otp.payload === 'string' ? JSON.parse(otp.payload) : otp.payload;

    // validate payload shape again
    if (!payload || !payload.customer || !payload.items || !payload.items.length) throw new Error('Invalid stored payload');

    // Calculate total and check stock
    let total = 0;
    for (const it of payload.items) {
      const [pRows] = await conn.query('SELECT id, price, stock, name FROM products WHERE id = ? FOR UPDATE', [it.product_id]);
      if (!pRows.length) throw new Error(`Product ${it.product_id} not found`);
      const p = pRows[0];
      if (p.stock < it.quantity) throw new Error(`Not enough stock for product ${p.name}`);
      total += Number(p.price) * Number(it.quantity);
    }

    // Insert order
    const [orderRes] = await conn.query('INSERT INTO orders (customer_name, customer_email, total) VALUES (?,?,?)', [payload.customer.name, payload.customer.email, total]);
    const orderId = orderRes.insertId;

    // Insert order items and decrement stock
    for (const it of payload.items) {
      const [pRows] = await conn.query('SELECT id, price FROM products WHERE id = ?', [it.product_id]);
      const price = pRows[0].price;
      await conn.query('INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES (?,?,?,?)', [orderId, it.product_id, it.quantity, price]);
      await conn.query('UPDATE products SET stock = stock - ? WHERE id = ?', [it.quantity, it.product_id]);
    }

    await conn.commit();

    // Send confirmation email (best-effort)
    const itemsHtml = payload.items.map(i => `<li>Product ${i.product_id} x ${i.quantity}</li>`).join('');
    const html = `<p>Thank you ${payload.customer.name} for your order #${orderId}.</p><p>Items:</p><ul>${itemsHtml}</ul><p>Total: $${total.toFixed(2)}</p>`;
    try {
      await sendOrderConfirmation(payload.customer.email, `Order #${orderId} confirmation`, html);
    } catch (mailErr) {
      console.error('Failed to send order email', mailErr);
    }

    res.status(201).json({ orderId, total });
  } catch (err) {
    await conn.rollback();
    next(err);
  } finally {
    conn.release();
  }
});
