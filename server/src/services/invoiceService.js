const PDFDocument = require('pdfkit');

function money(val) {
  return `Rs. ${Number(val || 0).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function generateInvoicePDF(res, { order, items, payment, customer }) {
  const doc = new PDFDocument({ margin: 45, size: 'A4' });
  const address = JSON.parse(order.shipping_address_json || '{}');

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader(
    'Content-Disposition',
    `attachment; filename="ShopSphere-Invoice-${order.order_number}.pdf"`
  );

  doc.pipe(res);

  // Header Banner
  doc.rect(0, 0, doc.page.width, 95).fill('#0f172a');
  doc
    .fillColor('#ffffff')
    .fontSize(22)
    .font('Helvetica-Bold')
    .text('ShopSphere', 45, 28);
  doc
    .fontSize(10)
    .font('Helvetica')
    .fillColor('#cbd5e1')
    .text('ShopSphere Retail Technologies Pvt. Ltd.', 45, 56)
    .text('GSTIN: 27AABCS1429B1Z5 | support@shopsphere.in', 45, 70);

  doc
    .fillColor('#f59e0b')
    .fontSize(16)
    .font('Helvetica-Bold')
    .text('TAX INVOICE', 390, 32, { align: 'right', width: 160 });
  doc
    .fillColor('#ffffff')
    .fontSize(10)
    .font('Helvetica')
    .text(`Invoice #: INV-${order.order_number}`, 350, 56, { align: 'right', width: 200 })
    .text(`Date: ${new Date(order.created_at).toLocaleDateString('en-IN')}`, 350, 70, {
      align: 'right',
      width: 200,
    });

  doc.moveDown(3);
  doc.fillColor('#0f172a');

  // Billing / Order Info Grid
  const infoTop = 120;
  doc.fontSize(10).font('Helvetica-Bold').text('BILLED & SHIPPED TO:', 45, infoTop);
  doc
    .font('Helvetica')
    .fontSize(10)
    .text(address.full_name || customer.name, 45, infoTop + 16)
    .text(address.line1 || '', 45, infoTop + 30)
    .text(
      [address.line2, address.city, address.state, address.pincode].filter(Boolean).join(', '),
      45,
      infoTop + 44,
      { width: 250 }
    )
    .text(`Phone: ${address.phone || customer.phone || 'N/A'}`, 45, infoTop + 72)
    .text(`Email: ${customer.email}`, 45, infoTop + 86);

  doc.fontSize(10).font('Helvetica-Bold').text('ORDER & PAYMENT DETAILS:', 320, infoTop);
  doc
    .font('Helvetica')
    .text(`Order Number: ${order.order_number}`, 320, infoTop + 16)
    .text(`Order Status: ${order.order_status.toUpperCase()}`, 320, infoTop + 30)
    .text(`Payment Status: ${order.payment_status.toUpperCase()}`, 320, infoTop + 44)
    .text(
      `Payment Method: ${(payment?.method || order.payment_method || 'Razorpay').toUpperCase()}`,
      320,
      infoTop + 58
    )
    .text(
      `Transaction ID: ${payment?.razorpay_payment_id || 'Pending / COD'}`,
      320,
      infoTop + 72,
      { width: 230 }
    )
    .text(`Tracking #: ${order.tracking_number || 'Assigned soon'}`, 320, infoTop + 86);

  // Table Header
  const tableTop = 240;
  doc.rect(45, tableTop, 505, 24).fill('#f1f5f9');
  doc
    .fillColor('#0f172a')
    .font('Helvetica-Bold')
    .fontSize(9)
    .text('#', 52, tableTop + 7)
    .text('PRODUCT DESCRIPTION', 75, tableTop + 7)
    .text('SKU', 305, tableTop + 7)
    .text('QTY', 385, tableTop + 7, { width: 30, align: 'right' })
    .text('PRICE', 420, tableTop + 7, { width: 60, align: 'right' })
    .text('TOTAL', 485, tableTop + 7, { width: 58, align: 'right' });

  let y = tableTop + 32;
  doc.font('Helvetica').fontSize(9);

  items.forEach((item, index) => {
    if (y > 680) {
      doc.addPage();
      y = 50;
    }
    const lineTotal = Number(item.price) * Number(item.quantity);
    doc
      .fillColor('#334155')
      .text(String(index + 1), 52, y)
      .text(item.title, 75, y, { width: 220 })
      .text(item.sku, 305, y, { width: 75 })
      .text(String(item.quantity), 385, y, { width: 30, align: 'right' })
      .text(money(item.price), 420, y, { width: 60, align: 'right' })
      .text(money(lineTotal), 485, y, { width: 58, align: 'right' });

    y += 28;
    doc
      .moveTo(45, y - 6)
      .lineTo(550, y - 6)
      .strokeColor('#e2e8f0')
      .lineWidth(0.5)
      .stroke();
  });

  // Summary Block
  const summaryTop = Math.max(y + 16, 400);
  const labelX = 360;
  const valX = 460;

  doc.font('Helvetica').fontSize(10).fillColor('#334155');
  doc.text('Taxable Subtotal:', labelX, summaryTop);
  doc.text(money(order.subtotal), valX, summaryTop, { width: 85, align: 'right' });

  doc.text('GST (18%):', labelX, summaryTop + 18);
  doc.text(money(order.gst_amount), valX, summaryTop + 18, { width: 85, align: 'right' });

  doc.text('Shipping Charges:', labelX, summaryTop + 36);
  doc.text(
    order.shipping_fee === 0 ? 'FREE' : money(order.shipping_fee),
    valX,
    summaryTop + 36,
    { width: 85, align: 'right' }
  );

  let offset = 54;
  if (order.discount_amount > 0) {
    doc.fillColor('#16a34a').text('Promo Discount:', labelX, summaryTop + offset);
    doc.text(`-${money(order.discount_amount)}`, valX, summaryTop + offset, {
      width: 85,
      align: 'right',
    });
    offset += 18;
  }

  doc
    .rect(350, summaryTop + offset + 4, 200, 28)
    .fill('#0f172a');
  doc
    .fillColor('#ffffff')
    .font('Helvetica-Bold')
    .fontSize(11)
    .text('Grand Total:', 360, summaryTop + offset + 12)
    .text(money(order.total_amount), 455, summaryTop + offset + 12, {
      width: 88,
      align: 'right',
    });

  // Footer
  doc
    .fillColor('#64748b')
    .font('Helvetica')
    .fontSize(8)
    .text(
      'This is a computer-generated GST tax invoice and does not require a physical signature. Returns & refunds are governed by ShopSphere Return & Refund Policy.',
      45,
      760,
      { width: 505, align: 'center' }
    );

  doc.end();
}

module.exports = { generateInvoicePDF };
