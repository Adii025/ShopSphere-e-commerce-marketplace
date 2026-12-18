import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  RotateCcw,
  ShieldCheck,
  AlertCircle,
  Building2,
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { apiRequest } from '../utils/api';
import { useStore } from '../context/StoreContext';

function PolicyShell({ icon: Icon, title, updated, children }) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white p-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/30 flex items-center justify-center text-white">
              <Icon className="w-5 h-5" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold">{title}</h1>
          </div>
          {updated && (
            <p className="text-xs text-blue-100">
              Effective Date: {updated} • ShopSphere Retail Technologies Pvt. Ltd.
            </p>
          )}
        </div>
        <div className="p-8 space-y-6 text-sm text-slate-700 leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

export function ReturnRefundPolicyPage() {
  return (
    <PolicyShell icon={RotateCcw} title="Return & Refund Policy" updated="December 2026">
      <p>
        At <strong>ShopSphere Retail Technologies Pvt. Ltd.</strong>, customer satisfaction is our top priority. Every purchase processed through our platform and Razorpay Payment Gateway is covered by a transparent return, replacement, and refund policy.
      </p>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">1. Eligibility &amp; Return Window</h2>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>7-Day Return / Replacement Window:</strong> Most Electronics, Mobiles, Fashion, Home &amp; Kitchen, and Fitness products can be returned or replaced within <strong>7 calendar days</strong> from the date of delivery.
          </li>
          <li>
            Items must be unused, undamaged, and returned in their original manufacturer packaging with all accessories, warranty cards, serial/IMEI labels, and invoice intact.
          </li>
          <li>
            Damaged, defective, or wrong items delivered are eligible for a <strong>100% free pickup and immediate replacement or full refund</strong>.
          </li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">2. Non-Returnable Categories</h2>
        <p>
          For hygiene and safety reasons, opened personal grooming/skincare products (Beauty &amp; Grooming), digital software licenses, and items marked "Final Sale" are non-returnable unless received damaged or defective.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">3. Order Cancellation Policy</h2>
        <p>
          Orders can be cancelled directly from your <Link to="/orders" className="text-indigo-600 font-semibold underline">My Orders</Link> page anytime before the shipment is packed or dispatched. Prepaid orders cancelled prior to dispatch receive an automatic 100% refund.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">4. Razorpay Refund Processing &amp; Timelines</h2>
        <p>
          Once a return is picked up and passes quality inspection (or an eligible cancellation/refund is approved by our Admin team), the refund is initiated immediately via Razorpay to the original payment method:
        </p>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <div className="font-bold text-slate-900">UPI / Wallets</div>
            <div className="text-slate-600 mt-0.5">2–4 business days</div>
          </div>
          <div>
            <div className="font-bold text-slate-900">Debit / Credit Cards</div>
            <div className="text-slate-600 mt-0.5">5–7 business days</div>
          </div>
          <div>
            <div className="font-bold text-slate-900">Net Banking</div>
            <div className="text-slate-600 mt-0.5">5–7 business days</div>
          </div>
        </div>
        <p className="text-xs text-slate-500">
          You will receive an email confirmation with your Razorpay Refund Reference ID (`rfnd_*`) as soon as the refund is processed.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">5. How to Request a Return or Refund</h2>
        <p>
          Email us at <strong>support@shopsphere.in</strong> or submit a request on our{' '}
          <Link to="/contact-us" className="text-indigo-600 font-semibold underline">Contact Us</Link> page with your Order Number (`SS-YYYY-XXXXXX`) and reason.
        </p>
      </section>
    </PolicyShell>
  );
}

export function PrivacyPolicyPage() {
  return (
    <PolicyShell icon={ShieldCheck} title="Privacy Policy" updated="December 2026">
      <p>
        ShopSphere Retail Technologies Pvt. Ltd. ("ShopSphere", "we", "our") respects your privacy and is committed to protecting your personal data in accordance with the Information Technology Act, 2000 and India's Digital Personal Data Protection (DPDP) Act.
      </p>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">1. Information We Collect</h2>
        <ul className="list-disc pl-5 space-y-1.5">
          <li><strong>Account Information:</strong> Name, email address, phone number, and encrypted password hash (bcrypt).</li>
          <li><strong>Delivery Information:</strong> Shipping addresses, PIN code, and order preferences.</li>
          <li><strong>Transaction Metadata:</strong> Order numbers, Razorpay Order/Payment/Refund IDs, and payment method type (UPI/Card/NetBanking).</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">2. Payment Security &amp; Razorpay Compliance</h2>
        <p>
          All online payments on ShopSphere are processed securely through <strong>Razorpay Software Pvt. Ltd.</strong> (PCI-DSS Level 1 compliant). ShopSphere <strong>never stores</strong> your full Credit/Debit card numbers, CVV, ATM PIN, or Net Banking passwords on our servers. All payment verifications use cryptographic HMAC-SHA256 signatures.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">3. How We Use Your Data</h2>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>To authenticate your session securely using JSON Web Tokens (JWT).</li>
          <li>To fulfill orders, generate GST tax invoices, and provide shipment tracking updates.</li>
          <li>To send transactional payment confirmation and refund notification emails.</li>
          <li>To prevent fraud and comply with applicable Indian tax and statutory laws.</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">4. Data Sharing &amp; Retention</h2>
        <p>
          We do not sell or rent customer personal information to third parties. Data is shared strictly on a need-to-know basis with payment processors (Razorpay) and logistics partners (Delhivery, BlueDart, Ecom Express) solely to complete your order.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">5. Grievance Officer</h2>
        <p>
          For data access, correction, or deletion requests, contact our Data Protection &amp; Grievance Officer: <strong>Ananya Deshmukh</strong> at <strong>privacy@shopsphere.in</strong> or +91 80 4568 9200.
        </p>
      </section>
    </PolicyShell>
  );
}

export function DisclaimerPage() {
  return (
    <PolicyShell icon={AlertCircle} title="Disclaimer" updated="December 2026">
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">1. General Information</h2>
        <p>
          The information, product descriptions, specifications, and pricing displayed on ShopSphere are provided in good faith for general e-commerce purposes. While we strive to keep catalog details accurate and up-to-date, occasional typographical errors or manufacturer specification updates may occur.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">2. Product Representation &amp; Pricing</h2>
        <p>
          Product images are for illustrative purposes; actual product colors or packaging may vary slightly due to screen calibration or manufacturer revisions. All prices listed are in Indian Rupees (INR) and inclusive of applicable GST unless specified otherwise.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">3. Razorpay Test Mode &amp; Simulated Payments Notice</h2>
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-amber-900 text-xs">
          <strong>Important Notice:</strong> ShopSphere currently operates with <strong>Razorpay Test Mode</strong> enabled for verification and demonstration purposes. Transactions executed in Test/Simulator Mode do not deduct real funds from customer bank accounts, cards, or UPI handles.
        </div>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">4. Manufacturer Warranty &amp; Liability</h2>
        <p>
          All branded electronics and appliances carry official manufacturer warranties subject to the respective brand's service terms. ShopSphere's maximum aggregate liability for any order shall not exceed the total amount paid by the customer for that specific order.
        </p>
      </section>
    </PolicyShell>
  );
}

export function AboutUsPage() {
  return (
    <PolicyShell icon={Building2} title="About ShopSphere" updated="December 2026">
      <p className="text-base font-medium text-slate-900">
        <strong>ShopSphere</strong> is India's next-generation online shopping destination built to deliver authentic products, transparent GST invoicing, fast logistics, and frictionless digital payments.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-2">
        {[
          { stat: '100%', label: 'Verified Brand Products' },
          { stat: '28+ States', label: 'Pan-India Express Delivery' },
          { stat: 'PCI-DSS', label: 'Razorpay Secured Checkout' },
        ].map((item) => (
          <div key={item.label} className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-center">
            <div className="text-2xl font-extrabold text-indigo-600">{item.stat}</div>
            <div className="text-xs font-semibold text-slate-600 mt-1">{item.label}</div>
          </div>
        ))}
      </div>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">Our Mission</h2>
        <p>
          We bridge the gap between top global brands and Indian households by combining curated quality, real-time inventory transparency, automated tax invoicing, and reliable Razorpay UPI, Card, and Net Banking payments.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">Registered Corporate Entity</h2>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs space-y-1.5">
          <div><strong>Legal Name:</strong> ShopSphere Retail Technologies Pvt. Ltd.</div>
          <div><strong>CIN:</strong> U52609KA2024PTC184210</div>
          <div><strong>GSTIN:</strong> 27AABCS1429B1Z5</div>
          <div><strong>Registered Office:</strong> 14th Floor, Prestige Trade Tower, Palace Road, Bengaluru, Karnataka - 560001</div>
          <div><strong>Support Email:</strong> support@shopsphere.in</div>
        </div>
      </section>
    </PolicyShell>
  );
}

export function ContactUsPage() {
  const { notify } = useStore();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Order & Payment Inquiry',
    order_number: '',
    message: '',
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await apiRequest('/contact', {
        method: 'POST',
        body: JSON.stringify(form),
      });
      setSent(true);
      notify('Message sent! Our team will reply shortly.');
      setForm({
        name: '',
        email: '',
        phone: '',
        subject: 'Order & Payment Inquiry',
        order_number: '',
        message: '',
      });
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Contact Details Card (Razorpay Verification Ready) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-blue-700 to-indigo-800 text-white rounded-3xl p-8 space-y-6 shadow-md">
          <div>
            <h1 className="text-2xl font-extrabold mb-2">Contact ShopSphere</h1>
            <p className="text-xs text-blue-100 leading-relaxed">
              Have questions about an order, Razorpay transaction, GST invoice, or return request? Reach out to our dedicated India support desk.
            </p>
          </div>

          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-blue-200 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-white">Registered Business Address</div>
                <div className="text-xs text-blue-100 mt-0.5">
                  ShopSphere Retail Technologies Pvt. Ltd.<br />
                  14th Floor, Prestige Trade Tower, Palace Road,<br />
                  Bengaluru, Karnataka - 560001, India
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <PhoneCall className="w-5 h-5 text-blue-200 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-white">Customer Care Helpline</div>
                <div className="text-xs text-blue-100 mt-0.5">+91 80 4568 9200 / +91 1800-120-7467</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-blue-200 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-white">Official Email Channels</div>
                <div className="text-xs text-blue-100 mt-0.5">
                  Support &amp; Refunds: support@shopsphere.in<br />
                  Grievance Officer: grievance@shopsphere.in
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-blue-200 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-white">Operating Hours</div>
                <div className="text-xs text-blue-100 mt-0.5">
                  Monday – Saturday: 9:00 AM to 7:00 PM IST
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
          <h2 className="text-xl font-extrabold text-slate-900 mb-1">Send Us a Message</h2>
          <p className="text-xs text-slate-500 mb-6">
            Average response time: within 24 business hours.
          </p>

          {sent && (
            <div className="mb-5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl p-4 flex items-center gap-2 text-xs font-semibold">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Thank you! Your ticket has been logged and our support team will reach out shortly.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
                <input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Order Number (Optional)</label>
                <input
                  placeholder="SS-2026-..."
                  value={form.order_number}
                  onChange={(e) => setForm({ ...form, order_number: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Subject *</label>
              <select
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl bg-white"
              >
                <option>Order &amp; Payment Inquiry</option>
                <option>Return &amp; Refund Request</option>
                <option>Razorpay Failed Transaction Support</option>
                <option>Bulk / Corporate Order</option>
                <option>Other Feedback</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Message *</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Describe how we can assist you..."
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="px-6 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-sm inline-flex items-center gap-2 transition shadow-sm"
            >
              <Send className="w-4 h-4" />
              {sending ? 'Sending...' : 'Submit Inquiry'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
