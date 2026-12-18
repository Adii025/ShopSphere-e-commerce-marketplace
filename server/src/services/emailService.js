const nodemailer = require('nodemailer');
const { db } = require('../db');

let transporter = null;

async function getTransporter() {
  if (transporter) return transporter;

  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT || 587) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
    return transporter;
  }

  // Fallback to JSON transport so emails always succeed cleanly offline/in test mode
  // and are logged into email_logs for instant inspection.
  transporter = nodemailer.createTransport({
    jsonTransport: true,
  });
  return transporter;
}

function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount);
}

async function sendEmail({ userId, to, subject, html }) {
  const from = process.env.SMTP_FROM || 'ShopSphere Support <support@shopsphere.in>';
  let status = 'sent';
  let previewUrl = '';

  try {
    const mailer = await getTransporter();
    const info = await mailer.sendMail({ from, to, subject, html });
    if (nodemailer.getTestMessageUrl && info && info.messageId) {
      previewUrl = nodemailer.getTestMessageUrl(info) || '';
    }
  } catch (err) {
    status = 'logged_fallback';
    console.warn('Email transport fallback:', err.message);
  }

  const stmt = db.prepare(
    'INSERT INTO email_logs (user_id, to_email, subject, body_html, status, preview_url) VALUES (?, ?, ?, ?, ?, ?)'
  );
  const result = stmt.run(userId || null, to, subject, html, status, previewUrl);

  return {
    id: Number(result.lastInsertRowid),
    to,
    subject,
    status,
    previewUrl,
  };
}

async function sendPaymentConfirmationEmail({ user, order, payment, items }) {
  const itemRows = items
    .map(
      (item) => `
      <tr>
        <td style="padding:10px;border-bottom:1px solid #e2e8f0;">${item.title} (x${item.quantity})</td>
        <td style="padding:10px;border-bottom:1px solid #e2e8f0;text-align:right;">${formatINR(item.price * item.quantity)}</td>
      </tr>`
    )
    .join('');

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
      <div style="background:#0f172a;color:#ffffff;padding:24px;">
        <h1 style="margin:0;font-size:22px;">ShopSphere</h1>
        <p style="margin:6px 0 0;color:#94a3b8;font-size:14px;">Payment &amp; Order Confirmation</p>
      </div>
      <div style="padding:24px;color:#1e293b;">
        <p>Hi <strong>${user.name}</strong>,</p>
        <p>Thank you for shopping with ShopSphere! Your payment of <strong>${formatINR(order.total_amount)}</strong> has been verified successfully.</p>
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:14px;margin:16px 0;font-size:13px;">
          <div><strong>Order Number:</strong> ${order.order_number}</div>
          <div><strong>Payment ID:</strong> ${payment.razorpay_payment_id}</div>
          <div><strong>Payment Method:</strong> ${(payment.method || 'Online').toUpperCase()} ${payment.method_details ? `(${payment.method_details})` : ''}</div>
          <div><strong>Estimated Delivery:</strong> ${order.estimated_delivery}</div>
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <thead>
            <tr style="background:#f1f5f9;">
              <th style="padding:10px;text-align:left;">Item</th>
              <th style="padding:10px;text-align:right;">Total</th>
            </tr>
          </thead>
          <tbody>${itemRows}</tbody>
        </table>
        <div style="margin-top:16px;text-align:right;font-size:14px;">
          <div>Subtotal: ${formatINR(order.subtotal)}</div>
          <div>GST (Included/Tax): ${formatINR(order.gst_amount)}</div>
          <div>Shipping: ${order.shipping_fee === 0 ? 'FREE' : formatINR(order.shipping_fee)}</div>
          ${order.discount_amount > 0 ? `<div style="color:#16a34a;">Discount: -${formatINR(order.discount_amount)}</div>` : ''}
          <div style="font-size:18px;font-weight:700;margin-top:6px;">Grand Total: ${formatINR(order.total_amount)}</div>
        </div>
        <p style="margin-top:24px;font-size:12px;color:#64748b;">Need help? Contact us at support@shopsphere.in or visit our Return &amp; Refund Policy page.</p>
      </div>
    </div>
  `;

  return sendEmail({
    userId: user.id,
    to: user.email,
    subject: `Order Confirmed ${order.order_number} — Payment Verified (${formatINR(order.total_amount)})`,
    html,
  });
}

async function sendRefundConfirmationEmail({ user, order, refund }) {
  const html = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
      <div style="background:#0f172a;color:#fff;padding:20px;">
        <h2 style="margin:0;">ShopSphere — Refund Processed</h2>
      </div>
      <div style="padding:24px;color:#1e293b;">
        <p>Hi <strong>${user.name}</strong>,</p>
        <p>A refund of <strong>${formatINR(refund.amount)}</strong> has been initiated for your order <strong>${order.order_number}</strong>.</p>
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:14px;margin:16px 0;font-size:13px;">
          <div><strong>Refund ID:</strong> ${refund.razorpay_refund_id}</div>
          <div><strong>Reason:</strong> ${refund.reason}</div>
          <div><strong>Timeline:</strong> 5–7 business days to original payment source</div>
        </div>
        <p style="font-size:12px;color:#64748b;">Thank you for choosing ShopSphere.</p>
      </div>
    </div>
  `;

  return sendEmail({
    userId: user.id,
    to: user.email,
    subject: `Refund Initiated for Order ${order.order_number} (${formatINR(refund.amount)})`,
    html,
  });
}

module.exports = {
  sendEmail,
  sendPaymentConfirmationEmail,
  sendRefundConfirmationEmail,
};
