import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Package,
  FileText,
  Truck,
  CheckCircle2,
  XCircle,
  RefreshCw,
  CreditCard,
  Clock,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import { apiRequest, formatINRDecimal, getToken } from '../utils/api';
import RazorpayModal from '../components/RazorpayModal';

const TRACKING_STEPS = ['placed', 'confirmed', 'packed', 'shipped', 'out_for_delivery', 'delivered'];

const STATUS_BADGE = {
  placed: 'bg-slate-100 text-slate-700',
  confirmed: 'bg-blue-100 text-blue-700',
  packed: 'bg-indigo-100 text-indigo-700',
  shipped: 'bg-amber-100 text-amber-800',
  out_for_delivery: 'bg-orange-100 text-orange-800',
  delivered: 'bg-emerald-100 text-emerald-700',
  cancelled: 'bg-rose-100 text-rose-700',
  returned: 'bg-purple-100 text-purple-700',
};

export default function OrdersPage() {
  const { user, loading: authLoading } = useAuth();
  const { notify } = useStore();
  const navigate = useNavigate();

  const [tab, setTab] = useState('orders');
  const [orders, setOrders] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const [retryOrder, setRetryOrder] = useState(null);
  const [retryRzp, setRetryRzp] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const [ordData, txData] = await Promise.all([
        apiRequest('/orders'),
        apiRequest('/orders/transactions/me'),
      ]);
      setOrders(ordData.orders || []);
      setTransactions(txData.transactions || []);
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      navigate('/auth');
      return;
    }
    loadData();
  }, [user, authLoading, navigate]);

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm('Cancel this order?')) return;
    try {
      await apiRequest(`/orders/${orderId}/cancel`, {
        method: 'POST',
        body: JSON.stringify({ reason: 'Cancelled by customer' }),
      });
      notify('Order cancelled.');
      loadData();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleRetryPayment = async (orderId) => {
    try {
      const data = await apiRequest(`/orders/${orderId}/retry-payment`, { method: 'POST' });
      setRetryOrder(data.order);
      setRetryRzp(data.razorpay);
      setModalOpen(true);
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleRetrySuccess = async (payload) => {
    try {
      await apiRequest(`/orders/${retryOrder.id}/verify-payment`, {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      setModalOpen(false);
      notify('Payment verified! Order confirmed.');
      loadData();
    } catch (err) {
      setModalOpen(false);
      notify(err.message, 'error');
    }
  };

  const handleRetryFailure = async (failPayload) => {
    await apiRequest(`/orders/${retryOrder.id}/payment-failed`, {
      method: 'POST',
      body: JSON.stringify(failPayload),
    });
    setModalOpen(false);
    notify('Payment attempt failed.', 'error');
    loadData();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Orders &amp; Transactions</h1>
          <p className="text-xs text-slate-500">Track shipments, download GST tax invoices, and review Razorpay payments.</p>
        </div>

        <div className="inline-flex bg-white border border-slate-200 rounded-xl p-1 text-xs font-bold">
          <button
            onClick={() => setTab('orders')}
            className={`px-4 py-2 rounded-lg transition ${
              tab === 'orders' ? 'bg-blue-700 text-white' : 'text-slate-600'
            }`}
          >
            Order History ({orders.length})
          </button>
          <button
            onClick={() => setTab('transactions')}
            className={`px-4 py-2 rounded-lg transition ${
              tab === 'transactions' ? 'bg-blue-700 text-white' : 'text-slate-600'
            }`}
          >
            Transaction History ({transactions.length})
          </button>
        </div>
      </div>

      {loading ? (
        <div className="h-64 bg-white rounded-3xl border border-slate-200 animate-pulse" />
      ) : tab === 'orders' ? (
        orders.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center">
            <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h2 className="text-lg font-bold text-slate-900 mb-1">No orders yet</h2>
            <p className="text-sm text-slate-500 mb-5">Your placed orders and live tracking updates will appear here.</p>
            <Link to="/" className="bg-blue-700 hover:bg-blue-800 text-white font-bold text-sm px-5 py-2.5 rounded-xl">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => {
              const currentStepIdx = TRACKING_STEPS.indexOf(order.order_status);
              const isTerminalBad = ['cancelled', 'returned'].includes(order.order_status);

              return (
                <div
                  key={order.id}
                  className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm"
                >
                  {/* Header */}
                  <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs">
                    <div className="flex flex-wrap gap-6">
                      <div>
                        <span className="text-slate-500 block">ORDER PLACED</span>
                        <span className="font-bold text-slate-900">
                          {new Date(order.created_at).toLocaleDateString('en-IN')}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">TOTAL</span>
                        <span className="font-bold text-slate-900">
                          {formatINRDecimal(order.total_amount)}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">PAYMENT</span>
                        <span
                          className={`font-bold uppercase ${
                            order.payment_status === 'paid'
                              ? 'text-emerald-600'
                              : order.payment_status === 'failed'
                              ? 'text-rose-600'
                              : 'text-amber-600'
                          }`}
                        >
                          {order.payment_status.replace('_', ' ')}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-slate-800">{order.order_number}</span>
                      <span
                        className={`px-2.5 py-1 rounded-full font-bold uppercase text-[10px] ${
                          STATUS_BADGE[order.order_status] || 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {order.order_status.replace(/_/g, ' ')}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 space-y-6">
                    {/* Tracking Stepper */}
                    {!isTerminalBad && (
                      <div>
                        <div className="flex items-center justify-between text-xs mb-3">
                          <span className="font-bold text-slate-800 flex items-center gap-1.5">
                            <Truck className="w-4 h-4 text-indigo-600" />
                            Tracking #: <span className="font-mono">{order.tracking_number}</span>
                          </span>
                          <span className="text-slate-500">
                            Est. Delivery: <strong>{order.estimated_delivery}</strong>
                          </span>
                        </div>
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                          {TRACKING_STEPS.map((step, idx) => {
                            const done = currentStepIdx >= idx;
                            return (
                              <div key={step} className="text-center">
                                <div
                                  className={`h-2 rounded-full mb-1.5 ${
                                    done ? 'bg-emerald-500' : 'bg-slate-200'
                                  }`}
                                />
                                <span
                                  className={`text-[10px] font-bold uppercase ${
                                    done ? 'text-emerald-700' : 'text-slate-400'
                                  }`}
                                >
                                  {step.replace(/_/g, ' ')}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Order Items */}
                    <div className="divide-y divide-slate-100">
                      {order.items?.map((item) => (
                        <div key={item.id} className="py-3 flex items-center gap-4">
                          <img
                            src={item.image_url}
                            alt={item.title}
                            className="w-16 h-14 object-cover rounded-xl bg-slate-100"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="font-bold text-sm text-slate-900 truncate">{item.title}</div>
                            <div className="text-xs text-slate-500">
                              SKU: {item.sku} • Qty: {item.quantity} × {formatINRDecimal(item.price)}
                            </div>
                          </div>
                          <div className="font-bold text-sm text-slate-900">
                            {formatINRDecimal(item.price * item.quantity)}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Refunds if any */}
                    {order.refunds?.length > 0 && (
                      <div className="bg-purple-50 border border-purple-200 rounded-2xl p-3 text-xs text-purple-900">
                        <strong>Refund Processed:</strong>{' '}
                        {order.refunds.map((r) => (
                          <span key={r.id}>
                            {formatINRDecimal(r.amount)} ({r.razorpay_refund_id}) — {r.reason}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Actions Footer */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                      <div className="text-xs text-slate-500 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        Latest: {order.status_history?.[order.status_history.length - 1]?.note || 'Order recorded'}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {order.payment_status !== 'paid' &&
                          order.payment_status !== 'refunded' &&
                          order.order_status !== 'cancelled' && (
                            <button
                              onClick={() => handleRetryPayment(order.id)}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold"
                            >
                              <RefreshCw className="w-3.5 h-3.5" /> Pay Now / Retry
                            </button>
                          )}

                        <a
                          href={`/api/orders/${order.id}/invoice?token=${encodeURIComponent(getToken())}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-800 hover:text-blue-700 border border-slate-200 text-xs font-bold"
                        >
                          <FileText className="w-3.5 h-3.5" /> Invoice PDF
                        </a>

                        {['placed', 'confirmed'].includes(order.order_status) && (
                          <button
                            onClick={() => handleCancelOrder(order.id)}
                            className="px-3.5 py-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-bold"
                          >
                            Cancel Order
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )
      ) : (
        /* Transaction History Table */
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase">
                <tr>
                  <th className="px-5 py-3.5">Date</th>
                  <th className="px-5 py-3.5">Order #</th>
                  <th className="px-5 py-3.5">Razorpay Order / Payment ID</th>
                  <th className="px-5 py-3.5">Method</th>
                  <th className="px-5 py-3.5">Amount</th>
                  <th className="px-5 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50">
                    <td className="px-5 py-3.5 text-slate-600">
                      {new Date(tx.created_at).toLocaleString('en-IN')}
                    </td>
                    <td className="px-5 py-3.5 font-mono font-bold text-slate-900">{tx.order_number}</td>
                    <td className="px-5 py-3.5 font-mono">
                      <div className="text-slate-900">{tx.razorpay_payment_id || '—'}</div>
                      <div className="text-[11px] text-slate-400">{tx.razorpay_order_id}</div>
                      {tx.failure_reason && (
                        <div className="text-[11px] text-rose-600 mt-0.5">{tx.failure_reason}</div>
                      )}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="inline-flex items-center gap-1 font-semibold uppercase text-slate-700">
                        <CreditCard className="w-3.5 h-3.5" /> {tx.method || 'online'}
                      </span>
                      {tx.method_details && (
                        <div className="text-[11px] text-slate-500">{tx.method_details}</div>
                      )}
                    </td>
                    <td className="px-5 py-3.5 font-bold text-slate-900">
                      {formatINRDecimal(tx.amount)}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-bold uppercase text-[10px] ${
                          tx.status === 'captured'
                            ? 'bg-emerald-100 text-emerald-700'
                            : tx.status === 'failed'
                            ? 'bg-rose-100 text-rose-700'
                            : tx.status.includes('refund')
                            ? 'bg-purple-100 text-purple-700'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {tx.status === 'captured' ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : tx.status === 'failed' ? (
                          <XCircle className="w-3 h-3" />
                        ) : null}
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <RazorpayModal
        isOpen={modalOpen}
        order={retryOrder}
        razorpayData={retryRzp}
        customer={user}
        onSuccess={handleRetrySuccess}
        onFailure={handleRetryFailure}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
