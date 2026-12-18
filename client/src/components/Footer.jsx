import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, CreditCard, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white text-slate-600 mt-16 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand Info */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-blue-700 flex items-center justify-center text-white font-extrabold">
              S
            </div>
            <span className="text-lg font-extrabold text-slate-900">
              Shop<span className="text-blue-700">Sphere</span>
            </span>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed mb-4">
            ShopSphere Retail Technologies Pvt. Ltd. — India&apos;s trusted multi-category e-commerce marketplace with verified products across 80+ categories.
          </p>
          <div className="space-y-2 text-xs text-slate-600">
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-blue-700 shrink-0 mt-0.5" />
              <span>14th Floor, Prestige Trade Tower, Palace Road, Bengaluru 560001</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-blue-700 shrink-0" />
              <span>support@shopsphere.in</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-blue-700 shrink-0" />
              <span>+91 80 4568 9200 (Mon–Sat, 9 AM – 7 PM)</span>
            </div>
          </div>
        </div>

        {/* Shop & Account */}
        <div>
          <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-3">
            Customer Care
          </h4>
          <ul className="space-y-2 text-xs">
            <li><Link to="/" className="hover:text-blue-700 font-medium transition">Browse Catalog</Link></li>
            <li><Link to="/cart" className="hover:text-blue-700 font-medium transition">Shopping Cart</Link></li>
            <li><Link to="/wishlist" className="hover:text-blue-700 font-medium transition">My Wishlist</Link></li>
            <li><Link to="/orders" className="hover:text-blue-700 font-medium transition">Track Order &amp; Invoices</Link></li>
            <li><Link to="/profile" className="hover:text-blue-700 font-medium transition">Profile &amp; Saved Addresses</Link></li>
            <li><Link to="/auth" className="hover:text-blue-700 font-medium transition">Sign In / Register</Link></li>
          </ul>
        </div>

        {/* Razorpay Mandatory Compliance & Policy Pages */}
        <div>
          <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-3">
            Policies &amp; Compliance
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <Link to="/return-refund-policy" className="hover:text-blue-700 font-medium transition">
                Return &amp; Refund Policy
              </Link>
            </li>
            <li>
              <Link to="/privacy-policy" className="hover:text-blue-700 font-medium transition">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/disclaimer" className="hover:text-blue-700 font-medium transition">
                Disclaimer
              </Link>
            </li>
            <li>
              <Link to="/about-us" className="hover:text-blue-700 font-medium transition">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/contact-us" className="hover:text-blue-700 font-medium transition">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Payment Gateway Security */}
        <div>
          <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-3">
            Razorpay Verified Payments
          </h4>
          <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-4 space-y-3 text-xs">
            <div className="flex items-center gap-2 text-emerald-700 font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>100% Payment Protection</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Powered by Razorpay (PCI-DSS Level 1 Compliant). Supports UPI, Visa, Mastercard, RuPay, and 50+ Net Banking partners.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {['UPI', 'VISA', 'Mastercard', 'RuPay', 'NetBanking'].map((badge) => (
                <span
                  key={badge}
                  className="px-2 py-0.5 bg-white border border-blue-200 rounded text-[10px] font-bold text-blue-800"
                >
                  {badge}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-blue-700 font-semibold pt-1">
              <Lock className="w-3.5 h-3.5" />
              <span>Razorpay Test Mode Enabled</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-50 border-t border-slate-200 py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} ShopSphere Retail Technologies Pvt. Ltd. | GSTIN: 27AABCS1429B1Z5 | CIN: U52609KA2024PTC184210
          </div>
          <div className="flex items-center gap-2 font-medium text-slate-600">
            <CreditCard className="w-4 h-4 text-blue-700" />
            <span>256-bit SSL Encrypted Checkout</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
