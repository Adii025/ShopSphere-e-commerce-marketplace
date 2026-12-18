import React, { useEffect, useState } from 'react';
import {
  ShieldCheck,
  Smartphone,
  CreditCard,
  Landmark,
  X,
  CheckCircle2,
  AlertTriangle,
  Lock,
} from 'lucide-react';
import { formatINRDecimal } from '../utils/api';

export default function RazorpayModal({
  isOpen,
  order,
  razorpayData,
  customer,
  initialMethod = 'upi',
  onSuccess,
  onFailure,
  onClose,
}) {
  const [tab, setTab] = useState(initialMethod);
  const [upiId, setUpiId] = useState('success@razorpay');
  const [cardNumber, setCardNumber] = useState('4111 1111 1111 1111');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('123');
  const [bank, setBank] = useState('HDFC Bank');
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    setTab(initialMethod || 'upi');
  }, [initialMethod]);

  useEffect(() => {
    if (!isOpen || !razorpayData || razorpayData.mode !== 'razorpay_test') return;
    if (typeof window.Razorpay !== 'function') return;

    const options = {
      key: razorpayData.keyId,
      amount: razorpayData.amount,
      currency: razorpayData.currency || 'INR',
      name: 'ShopSphere',
      description: `Order ${order?.order_number}`,
      order_id: razorpayData.razorpayOrderId,
      prefill: {
        name: customer?.name || '',
        email: customer?.email || '',
        contact: customer?.phone || '',
      },
      theme: { color: '#1d4ed8' },
      handler: (response) => {
        onSuccess({
          razorpay_order_id: response.razorpay_order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_signature: response.razorpay_signature,
          method: tab,
          method_details: 'Razorpay Checkout',
          simulate: false,
        });
      },
      modal: {
        ondismiss: () => {
          onFailure({
            razorpay_order_id: razorpayData.razorpayOrderId,
            reason: 'Payment cancelled by customer in Razorpay Checkout',
            method: tab,
          });
        },
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.on('payment.failed', (resp) => {
      onFailure({
        razorpay_order_id: razorpayData.razorpayOrderId,
        reason: resp?.error?.description || 'Payment declined by Razorpay',
        method: tab,
      });
    });
    rzp.open();
  }, [isOpen, razorpayData]);

  if (!isOpen || !order || !razorpayData) return null;

  if (razorpayData.mode === 'razorpay_test' && typeof window.Razorpay === 'function') {
    return null;
  }

  const getMethodDetails = () => {
    if (tab === 'upi') return upiId || 'upi@razorpay';
    if (tab === 'card') {
      const last4 = cardNumber.replace(/\s+/g, '').slice(-4) || '1111';
      return `Visa •••• ${last4}`;
    }
    return `${bank} NetBanking`;
  };

  const handleSimulateSuccess = async () => {
    setProcessing(true);
    try {
      await onSuccess({
        razorpay_order_id: razorpayData.razorpayOrderId,
        method: tab,
        method_details: getMethodDetails(),
        simulate: true,
      });
    } finally {
      setProcessing(false);
    }
  };

  const handleSimulateFailure = async () => {
    setProcessing(true);
    try {
      await onFailure({
        razorpay_order_id: razorpayData.razorpayOrderId,
        reason: `Simulated ${tab.toUpperCase()} failure: Bank authorization declined`,
        method: tab,
      });
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
        {/* Clean Blue Razorpay Header */}
        <div className="bg-gradient-to-r from-blue-700 to-blue-600 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white text-blue-700 flex items-center justify-center font-extrabold text-lg shadow-sm">
              R
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base">ShopSphere</h3>
                <span className="bg-white/20 text-white text-[10px] font-extrabold px-2 py-0.5 rounded uppercase">
                  Test Mode
                </span>
              </div>
              <p className="text-xs text-blue-100">Order {order.order_number}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-lg font-extrabold text-white">
              {formatINRDecimal(order.total_amount)}
            </div>
            <button
              onClick={onClose}
              className="text-xs text-blue-100 hover:text-white inline-flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" /> Close
            </button>
          </div>
        </div>

        <div className="bg-blue-50 border-b border-blue-100 px-4 py-2 text-[11px] text-blue-800 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-blue-700 shrink-0" />
          <span>
            Razorpay Test Mode Simulator — No real money is deducted. Verified via HMAC-SHA256.
          </span>
        </div>

        {/* Method Tabs */}
        <div className="grid grid-cols-3 border-b border-slate-200 bg-slate-50 text-xs font-semibold">
          <button
            onClick={() => setTab('upi')}
            className={`py-3 flex items-center justify-center gap-1.5 border-b-2 transition ${
              tab === 'upi'
                ? 'border-blue-700 text-blue-700 bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Smartphone className="w-4 h-4" /> UPI
          </button>
          <button
            onClick={() => setTab('card')}
            className={`py-3 flex items-center justify-center gap-1.5 border-b-2 transition ${
              tab === 'card'
                ? 'border-blue-700 text-blue-700 bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <CreditCard className="w-4 h-4" /> Cards
          </button>
          <button
            onClick={() => setTab('netbanking')}
            className={`py-3 flex items-center justify-center gap-1.5 border-b-2 transition ${
              tab === 'netbanking'
                ? 'border-blue-700 text-blue-700 bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Landmark className="w-4 h-4" /> NetBanking
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          {tab === 'upi' && (
            <div className="space-y-3">
              <label className="block text-xs font-semibold text-slate-700">
                Enter UPI ID / VPA (Google Pay, PhonePe, Paytm, BHIM)
              </label>
              <input
                type="text"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                placeholder="example@okicici or success@razorpay"
                className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="flex flex-wrap gap-2 text-[11px]">
                {['success@razorpay', 'arjun@okicici', 'paytm@ptyes'].map((vpa) => (
                  <button
                    key={vpa}
                    type="button"
                    onClick={() => setUpiId(vpa)}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-700 font-medium"
                  >
                    {vpa}
                  </button>
                ))}
              </div>
            </div>
          )}

          {tab === 'card' && (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Card Number (Test Visa / Mastercard / RuPay)
                </label>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Expiry</label>
                  <input
                    type="text"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">CVV</label>
                  <input
                    type="password"
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>
          )}

          {tab === 'netbanking' && (
            <div className="space-y-3">
              <label className="block text-xs font-semibold text-slate-700">
                Select Your Bank
              </label>
              <div className="grid grid-cols-2 gap-2">
                {['HDFC Bank', 'State Bank of India', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra', 'Punjab National Bank'].map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBank(b)}
                    className={`p-2.5 rounded-xl border text-xs font-semibold text-left transition ${
                      bank === b
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="pt-2 space-y-2.5">
            <button
              onClick={handleSimulateSuccess}
              disabled={processing}
              className="w-full py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition disabled:opacity-60"
            >
              <CheckCircle2 className="w-4 h-4" />
              {processing
                ? 'Verifying Payment...'
                : `Pay ${formatINRDecimal(order.total_amount)} (Simulate Success)`}
            </button>

            <button
              onClick={handleSimulateFailure}
              disabled={processing}
              className="w-full py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-semibold text-xs flex items-center justify-center gap-2 transition disabled:opacity-60"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              Simulate Payment Failure (Test Error Handling)
            </button>
          </div>

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 pt-1">
            <Lock className="w-3 h-3" />
            <span>Secured by Razorpay • Test Order ID: {razorpayData.razorpayOrderId}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
