import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Plus,
  Smartphone,
  CreditCard,
  Landmark,
  ShieldCheck,
  Tag,
  CheckCircle2,
  XCircle,
  FileText,
  RefreshCw,
  Mail,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import { apiRequest, formatINRDecimal, getToken } from '../utils/api';
import RazorpayModal from '../components/RazorpayModal';

export default function CheckoutPage() {
  const { user, addresses, loading: authLoading, refreshProfile } = useAuth();
  const { cart, refreshCart, notify } = useStore();
  const navigate = useNavigate();

  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [showNewAddr, setShowNewAddr] = useState(false);
  const [newAddr, setNewAddr] = useState({
    label: 'Home',
    full_name: '',
    phone: '',
    line1: '',
    line2: '',
    city: '',
    state: '',
    pincode: '',
  });

  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState({ code: '', discount: 0 });
  const [placingOrder, setPlacingOrder] = useState(false);

  // Payment Gateway Modal & Outcome state
  const [activeOrder, setActiveOrder] = useState(null);
  const [razorpayData, setRazorpayData] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [outcome, setOutcome] = useState(null); // { status: 'paid' | 'failed', order, payment, emailLog, reason }

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      navigate('/auth');
      return;
    }
    if (addresses.length > 0 && !selectedAddressId) {
      const def = addresses.find((a) => a.is_default) || addresses[0];
      setSelectedAddressId(def.id);
    } else if (addresses.length === 0) {
      setShowNewAddr(true);
      setNewAddr((prev) => ({ ...prev, full_name: user.name, phone: user.phone || '' }));
    }
  }, [user, authLoading, addresses, selectedAddressId, navigate]);

  const handleSaveAddress = async (e) => {
    e.preventDefault();
    try {
      const data = await apiRequest('/auth/addresses', {
        method: 'POST',
        body: JSON.stringify({ ...newAddr, is_default: true }),
      });
      await refreshProfile();
      setSelectedAddressId(data.address.id);
      setShowNewAddr(false);
      notify('Address saved!');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleApplyCoupon = async () => {
    if (!couponInput.trim()) return;
    try {
      const data = await apiRequest('/orders/validate-coupon', {
        method: 'POST',
        body: JSON.stringify({
          couponCode: couponInput,
          grossTotal: cart.summary.grossTotal,
        }),
      });
      setAppliedCoupon({ code: data.couponCode, discount: data.discount });
      notify(`Coupon ${data.couponCode} applied! Saved ${formatINRDecimal(data.discount)}`);
    } catch (err) {
      setAppliedCoupon({ code: '', discount: 0 });
      notify(err.message, 'error');
    }
  };

  const handlePlaceAndPay = async () => {
    const addr = addresses.find((a) => a.id === selectedAddressId);
    if (!addr) {
      notify('Please select or save a delivery address.', 'error');
      return;
    }

    setPlacingOrder(true);
    try {
      const data = await apiRequest('/orders/checkout', {
        method: 'POST',
        body: JSON.stringify({
          shippingAddress: addr,
          couponCode: appliedCoupon.code,
          paymentMethod: `razorpay_${paymentMethod}`,
        }),
      });

      setActiveOrder(data.order);
      setRazorpayData(data.razorpay);
      setModalOpen(true);
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setPlacingOrder(false);
    }
  };

  const handlePaymentSuccess = async (rzpPayload) => {
    try {
      const data = await apiRequest(`/orders/${activeOrder.id}/verify-payment`, {
        method: 'POST',
        body: JSON.stringify(rzpPayload),
      });
      setModalOpen(false);
      await refreshCart();
      setOutcome({
        status: 'paid',
        order: data.order,
        payment: data.payment,
        emailLog: data.emailLog,
      });
      notify('Payment verified and order confirmed!');
    } catch (err) {
      setModalOpen(false);
      setOutcome({
        status: 'failed',
        order: activeOrder,
        reason: err.message,
      });
      notify(err.message, 'error');
    }
  };

  const handlePaymentFailure = async (failPayload) => {
    try {
      const data = await apiRequest(`/orders/${activeOrder.id}/payment-failed`, {
        method: 'POST',
        body: JSON.stringify(failPayload),
      });
      setModalOpen(false);
      setOutcome({
        status: 'failed',
        order: data.order,
        reason: failPayload.reason,
      });
      notify('Payment failed. You can retry anytime.', 'error');
    } catch (err) {
      setModalOpen(false);
      notify(err.message, 'error');
    }
  };

  const handleRetryPayment = async () => {
    if (!outcome?.order) return;
    try {
      const data = await apiRequest(`/orders/${outcome.order.id}/retry-payment`, {
        method: 'POST',
      });
      setActiveOrder(data.order);
      setRazorpayData(data.razorpay);
      setOutcome(null);
      setModalOpen(true);
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  // Outcome View (Payment Verified or Payment Failed)
  if (outcome) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center shadow-sm">
          {outcome.status === 'paid' ? (
            <>
              <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
              <h1 className="text-2xl font-extrabold text-slate-900 mb-2">
                Payment Verified &amp; Order Confirmed!
              </h1>
              <p className="text-sm text-slate-600 mb-6">
                Order <strong>{outcome.order.order_number}</strong> has been confirmed via Razorpay.
              </p>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left text-xs space-y-2 mb-6">
                <div className="flex justify-between">
                  <span className="text-slate-500">Razorpay Payment ID</span>
                  <span className="font-mono font-bold text-slate-900">
                    {outcome.payment?.razorpay_payment_id}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Payment Method</span>
                  <span className="font-semibold uppercase">
                    {outcome.payment?.method} ({outcome.payment?.method_details})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Amount Paid</span>
                  <span className="font-bold text-emerald-700">
                    {formatINRDecimal(outcome.order.total_amount)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Tracking Number</span>
                  <span className="font-mono font-semibold">{outcome.order.tracking_number}</span>
                </div>
                <div className="flex items-center gap-2 text-emerald-700 pt-2 border-t border-slate-200">
                  <Mail className="w-4 h-4" />
                  <span>
                    Confirmation email sent to <strong>{user?.email}</strong>
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href={`/api/orders/${outcome.order.id}/invoice?token=${encodeURIComponent(getToken())}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-700 text-white text-sm font-bold hover:bg-blue-800"
                >
                  <FileText className="w-4 h-4" /> Download GST Invoice (PDF)
                </a>
                <Link
                  to="/orders"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold"
                >
                  Track Order
                </Link>
              </div>
            </>
          ) : (
            <>
              <XCircle className="w-16 h-16 text-rose-500 mx-auto mb-4" />
              <h1 className="text-2xl font-extrabold text-slate-900 mb-2">
                Payment Failed or Cancelled
              </h1>
              <p className="text-sm text-rose-600 font-medium mb-4">{outcome.reason}</p>
              <p className="text-xs text-slate-500 mb-6">
                No amount has been deducted. Order <strong>{outcome.order?.order_number}</strong> is saved and ready for retry.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={handleRetryPayment}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold"
                >
                  <RefreshCw className="w-4 h-4" /> Retry Razorpay Payment
                </button>
                <Link
                  to="/orders"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 text-slate-700 text-sm font-bold"
                >
                  View in My Orders
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  const finalTotal = Math.max(0, cart.summary.totalAmount - appliedCoupon.discount);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-extrabold text-slate-900 mb-6">Secure Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6">
          {/* Step 1: Delivery Address */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-amber-500" /> 1. Delivery Address
              </h2>
              <button
                onClick={() => setShowNewAddr((s) => !s)}
                className="text-xs font-bold text-indigo-600 hover:underline flex items-center gap-1"
              >
                <Plus className="w-4 h-4" /> Add New Address
              </button>
            </div>

            {addresses.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                {addresses.map((addr) => (
                  <label
                    key={addr.id}
                    className={`p-4 rounded-2xl border-2 cursor-pointer transition ${
                      selectedAddressId === addr.id
                        ? 'border-blue-700 bg-blue-50/50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold uppercase bg-slate-200 px-2 py-0.5 rounded">
                        {addr.label}
                      </span>
                      <input
                        type="radio"
                        name="address"
                        checked={selectedAddressId === addr.id}
                        onChange={() => setSelectedAddressId(addr.id)}
                        className="accent-blue-700"
                      />
                    </div>
                    <div className="font-bold text-sm text-slate-900">{addr.full_name}</div>
                    <div className="text-xs text-slate-600 mt-0.5">
                      {addr.line1}, {addr.line2 ? `${addr.line2}, ` : ''}
                      {addr.city}, {addr.state} - {addr.pincode}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">Phone: {addr.phone}</div>
                  </label>
                ))}
              </div>
            )}

            {showNewAddr && (
              <form onSubmit={handleSaveAddress} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    required
                    placeholder="Full Name"
                    value={newAddr.full_name}
                    onChange={(e) => setNewAddr({ ...newAddr, full_name: e.target.value })}
                    className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl"
                  />
                  <input
                    required
                    placeholder="Phone (+91...)"
                    value={newAddr.phone}
                    onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })}
                    className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl"
                  />
                  <input
                    placeholder="Label (Home / Work)"
                    value={newAddr.label}
                    onChange={(e) => setNewAddr({ ...newAddr, label: e.target.value })}
                    className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl"
                  />
                </div>
                <input
                  required
                  placeholder="House / Flat / Street Address"
                  value={newAddr.line1}
                  onChange={(e) => setNewAddr({ ...newAddr, line1: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl"
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    required
                    placeholder="City"
                    value={newAddr.city}
                    onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                    className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl"
                  />
                  <input
                    required
                    placeholder="State"
                    value={newAddr.state}
                    onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })}
                    className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl"
                  />
                  <input
                    required
                    placeholder="PIN Code"
                    value={newAddr.pincode}
                    onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })}
                    className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold px-4 py-2 rounded-xl"
                >
                  Save &amp; Select Address
                </button>
              </form>
            )}
          </div>

          {/* Step 2: Razorpay Payment Method */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" /> 2. Payment Method (Razorpay Test Mode)
              </h2>
              <span className="text-[11px] font-bold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full">
                Simulated Safe Mode
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                {
                  id: 'upi',
                  title: 'UPI',
                  desc: 'GPay, PhonePe, Paytm, BHIM',
                  icon: Smartphone,
                },
                {
                  id: 'card',
                  title: 'Credit / Debit Card',
                  desc: 'Visa, Mastercard, RuPay',
                  icon: CreditCard,
                },
                {
                  id: 'netbanking',
                  title: 'Net Banking',
                  desc: 'HDFC, SBI, ICICI, Axis & 50+',
                  icon: Landmark,
                },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setPaymentMethod(m.id)}
                  className={`p-4 rounded-2xl border-2 text-left transition ${
                    paymentMethod === m.id
                      ? 'border-blue-600 bg-blue-50/70'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <m.icon className="w-5 h-5 text-blue-600 mb-2" />
                  <div className="font-bold text-sm text-slate-900">{m.title}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{m.desc}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200 p-6 space-y-4 sticky top-24">
          <h2 className="text-lg font-extrabold text-slate-900">Order Summary</h2>

          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {cart.items.map((item) => (
              <div key={item.product_id} className="flex justify-between text-xs gap-2">
                <span className="text-slate-700 line-clamp-1">
                  {item.title} × {item.quantity}
                </span>
                <span className="font-semibold text-slate-900 shrink-0">
                  {formatINRDecimal(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          {/* Coupon Input */}
          <div className="flex gap-2 pt-2 border-t border-slate-100">
            <div className="relative flex-1">
              <Tag className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="WELCOME10 or SPHERE500"
                className="w-full pl-8 pr-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
            </div>
            <button
              type="button"
              onClick={handleApplyCoupon}
              className="px-3.5 py-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold rounded-xl"
            >
              Apply
            </button>
          </div>

          <div className="space-y-2 text-xs border-t border-slate-100 pt-3">
            <div className="flex justify-between text-slate-600">
              <span>Taxable Subtotal</span>
              <span>{formatINRDecimal(cart.summary.taxableSubtotal)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>GST (18%)</span>
              <span>{formatINRDecimal(cart.summary.gstAmount)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Delivery</span>
              <span>{cart.summary.shippingFee === 0 ? 'FREE' : formatINRDecimal(cart.summary.shippingFee)}</span>
            </div>
            {appliedCoupon.discount > 0 && (
              <div className="flex justify-between text-emerald-600 font-bold">
                <span>Coupon ({appliedCoupon.code})</span>
                <span>-{formatINRDecimal(appliedCoupon.discount)}</span>
              </div>
            )}
          </div>

          <div className="flex justify-between items-center text-lg font-extrabold text-slate-900 pt-2 border-t border-slate-200">
            <span>Grand Total</span>
            <span>{formatINRDecimal(finalTotal)}</span>
          </div>

          <button
            onClick={handlePlaceAndPay}
            disabled={placingOrder || cart.items.length === 0}
            className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm shadow-lg transition disabled:opacity-50"
          >
            {placingOrder ? 'Creating Razorpay Order...' : `Pay ${formatINRDecimal(finalTotal)} with Razorpay`}
          </button>

          <p className="text-[11px] text-slate-500 text-center">
            By placing this order, you agree to our{' '}
            <Link to="/return-refund-policy" className="underline text-slate-700">
              Return &amp; Refund Policy
            </Link>{' '}
            and{' '}
            <Link to="/privacy-policy" className="underline text-slate-700">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>

      <RazorpayModal
        isOpen={modalOpen}
        order={activeOrder}
        razorpayData={razorpayData}
        customer={user}
        initialMethod={paymentMethod}
        onSuccess={handlePaymentSuccess}
        onFailure={handlePaymentFailure}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
