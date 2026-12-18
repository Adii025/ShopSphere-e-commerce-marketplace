import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, ShieldCheck, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import { formatINR, formatINRDecimal } from '../utils/api';

export default function CartPage() {
  const { user } = useAuth();
  const { cart, updateCartQty, removeFromCart } = useStore();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center bg-white rounded-3xl border border-slate-200 my-10">
        <ShoppingBag className="w-14 h-14 text-amber-500 mx-auto mb-3" />
        <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Your ShopSphere Cart</h2>
        <p className="text-sm text-slate-600 mb-6">
          Sign in to view your saved cart items, apply coupons, and checkout securely with Razorpay.
        </p>
        <Link
          to="/auth"
          className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-xl text-sm font-bold"
        >
          Sign In to Continue <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  const { items, summary } = cart;

  if (!items || items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center bg-white rounded-3xl border border-slate-200 my-10">
        <ShoppingBag className="w-14 h-14 text-slate-300 mx-auto mb-3" />
        <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Your cart is empty</h2>
        <p className="text-sm text-slate-500 mb-6">
          Explore thousands of products across Electronics, Mobiles, Fashion &amp; Home.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-xl text-sm font-bold"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-extrabold text-slate-900 mb-6">
        Shopping Cart ({summary.itemCount} items)
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-4">
          {summary.grossTotal < 999 ? (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center gap-3 text-xs text-amber-900">
              <Truck className="w-5 h-5 text-amber-600 shrink-0" />
              <span>
                Add <strong>{formatINR(999 - summary.grossTotal)}</strong> more to unlock{' '}
                <strong>FREE Express Delivery!</strong>
              </span>
            </div>
          ) : (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center gap-3 text-xs text-emerald-900">
              <Truck className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Your order qualifies for <strong>FREE Express Pan-India Delivery!</strong></span>
            </div>
          )}

          {items.map((item) => (
            <div
              key={item.product_id}
              className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col sm:flex-row gap-4 items-center"
            >
              <Link to={`/product/${item.slug}`} className="w-28 h-24 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                <img
                  src={item.image_url}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </Link>
              <div className="flex-1 min-w-0">
                <div className="text-[11px] font-bold text-indigo-600 uppercase">{item.brand}</div>
                <Link
                  to={`/product/${item.slug}`}
                  className="font-bold text-sm text-slate-900 hover:text-indigo-700 line-clamp-2"
                >
                  {item.title}
                </Link>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="font-extrabold text-base text-slate-900">
                    {formatINR(item.price)}
                  </span>
                  {item.mrp > item.price && (
                    <span className="text-xs text-slate-400 line-through">
                      {formatINR(item.mrp)}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden">
                  <button
                    onClick={() => updateCartQty(item.product_id, item.quantity - 1)}
                    className="px-3 py-1.5 text-sm font-bold hover:bg-slate-100"
                  >
                    -
                  </button>
                  <span className="px-3 py-1.5 text-sm font-bold">{item.quantity}</span>
                  <button
                    onClick={() => updateCartQty(item.product_id, item.quantity + 1)}
                    className="px-3 py-1.5 text-sm font-bold hover:bg-slate-100"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() => removeFromCart(item.product_id)}
                  className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl"
                  title="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Card */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200 p-6 space-y-4 sticky top-24">
          <h2 className="text-lg font-extrabold text-slate-900">Price Summary</h2>
          <div className="space-y-2.5 text-sm border-b border-slate-100 pb-4">
            <div className="flex justify-between text-slate-600">
              <span>Taxable Subtotal</span>
              <span>{formatINRDecimal(summary.taxableSubtotal)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>GST (18% Included)</span>
              <span>{formatINRDecimal(summary.gstAmount)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Delivery Fee</span>
              <span className={summary.shippingFee === 0 ? 'text-emerald-600 font-semibold' : ''}>
                {summary.shippingFee === 0 ? 'FREE' : formatINRDecimal(summary.shippingFee)}
              </span>
            </div>
            {summary.totalSavings > 0 && (
              <div className="flex justify-between text-emerald-600 font-semibold">
                <span>MRP Savings</span>
                <span>-{formatINR(summary.totalSavings)}</span>
              </div>
            )}
          </div>

          <div className="flex justify-between items-center text-lg font-extrabold text-slate-900">
            <span>Total Payable</span>
            <span>{formatINRDecimal(summary.totalAmount)}</span>
          </div>

          <button
            onClick={() => navigate('/checkout')}
            className="w-full py-3.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-sm transition"
          >
            Proceed to Checkout <ArrowRight className="w-4 h-4" />
          </button>

          <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500 pt-1">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Safe &amp; Secure Razorpay Checkout</span>
          </div>
        </div>
      </div>
    </div>
  );
}
