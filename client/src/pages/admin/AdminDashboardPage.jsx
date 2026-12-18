import React, { useCallback, useEffect, useState } from 'react';
import {
  LayoutDashboard,
  Package,
  Tags,
  ShoppingBag,
  Users,
  CreditCard,
  RotateCcw,
  Download,
  Plus,
  Pencil,
  Trash2,
  Mail,
  MessageSquare,
  AlertTriangle,
  TrendingUp,
  IndianRupee,
  FileText,
  RefreshCw,
  ShieldCheck,
  Lock,
  Radio,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import { apiRequest, formatINR, formatINRDecimal, getToken } from '../../utils/api';

const TABS = [
  { id: 'overview', label: 'Analytics & Reports', icon: LayoutDashboard },
  { id: 'products', label: 'Products & Inventory', icon: Package },
  { id: 'categories', label: 'Categories', icon: Tags },
  { id: 'orders', label: 'Orders & Tracking', icon: ShoppingBag },
  { id: 'transactions', label: 'Razorpay & Refunds', icon: CreditCard },
  { id: 'customers', label: 'Customers & Emails', icon: Users },
];

export default function AdminDashboardPage() {
  const { user, loading: authLoading, login, logout } = useAuth();
  const { notify, loadCategories } = useStore();

  const [tab, setTab] = useState('overview');
  const [dashboard, setDashboard] = useState(null);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [refunds, setRefunds] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [emails, setEmails] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [liveConnected, setLiveConnected] = useState(false);
  const [lastSynced, setLastSynced] = useState(null);

  // Inline Admin Sign-In state
  const [adminEmail, setAdminEmail] = useState('admin@shopsphere.in');
  const [adminPassword, setAdminPassword] = useState('Admin@123');
  const [signingIn, setSigningIn] = useState(false);

  // Product Form Modal
  const [prodModal, setProdModal] = useState(false);
  const [editingProd, setEditingProd] = useState(null);
  const [prodForm, setProdForm] = useState({
    category_id: '',
    title: '',
    brand: '',
    sku: '',
    description: '',
    price: '',
    mrp: '',
    stock: '10',
    image_url: '',
    is_featured: false,
  });

  // Category Form
  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');
  const [catImg, setCatImg] = useState('');

  // Refund Modal
  const [refundModal, setRefundModal] = useState(null);
  const [refundAmount, setRefundAmount] = useState('');
  const [refundReason, setRefundReason] = useState('Customer requested refund');

  // Report date range
  const [reportFrom, setReportFrom] = useState('');
  const [reportTo, setReportTo] = useState('');

  const loadAll = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const [dash, prodRes, catRes, ordRes, txRes, custRes, emailRes, msgRes] = await Promise.all([
        apiRequest('/admin/dashboard'),
        apiRequest('/admin/products'),
        apiRequest('/categories'),
        apiRequest('/admin/orders'),
        apiRequest('/admin/transactions'),
        apiRequest('/admin/customers'),
        apiRequest('/admin/emails'),
        apiRequest('/admin/messages'),
      ]);
      setDashboard(dash);
      setProducts(prodRes.products || []);
      setCategories(catRes.categories || []);
      setOrders(ordRes.orders || []);
      setTransactions(txRes.transactions || []);
      setRefunds(txRes.refunds || []);
      setCustomers(custRes.customers || []);
      setEmails(emailRes.emails || []);
      setMessages(msgRes.messages || []);
      setLastSynced(new Date());
    } catch (err) {
      if (!silent) notify(err.message, 'error');
    } finally {
      if (!silent) setLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    if (authLoading) return;
    if (!user || user.role !== 'admin') return;

    loadAll();

    // Real-time Server-Sent Events subscription
    const token = getToken();
    let es = null;
    if (token && typeof EventSource !== 'undefined') {
      es = new EventSource(`/api/admin/stream?token=${encodeURIComponent(token)}`);
      es.onopen = () => setLiveConnected(true);
      es.onmessage = (evt) => {
        try {
          const parsed = JSON.parse(evt.data);
          if (parsed.type === 'connected') {
            setLiveConnected(true);
          } else {
            loadAll(true);
          }
        } catch {
          // ignore keepalive
        }
      };
      es.onerror = () => setLiveConnected(false);
    }

    // Backup live sync every 5 seconds
    const timer = setInterval(() => loadAll(true), 5000);
    return () => {
      clearInterval(timer);
      if (es) es.close();
    };
  }, [user, authLoading, loadAll]);

  const openAddProduct = () => {
    setEditingProd(null);
    setProdForm({
      category_id: categories[0]?.id || '',
      title: '',
      brand: '',
      sku: `SS-${Math.floor(1000 + Math.random() * 9000)}`,
      description: '',
      price: '',
      mrp: '',
      stock: '20',
      image_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
      is_featured: false,
    });
    setProdModal(true);
  };

  const openEditProduct = (p) => {
    setEditingProd(p);
    setProdForm({
      category_id: p.category_id || '',
      title: p.title,
      brand: p.brand,
      sku: p.sku,
      description: p.description,
      price: String(p.price),
      mrp: String(p.mrp),
      stock: String(p.stock),
      image_url: p.image_url,
      is_featured: Boolean(p.is_featured),
    });
    setProdModal(true);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    try {
      if (editingProd) {
        await apiRequest(`/admin/products/${editingProd.id}`, {
          method: 'PUT',
          body: JSON.stringify(prodForm),
        });
        notify('Product updated!');
      } else {
        await apiRequest('/admin/products', {
          method: 'POST',
          body: JSON.stringify(prodForm),
        });
        notify('Product added!');
      }
      setProdModal(false);
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Archive this product?')) return;
    await apiRequest(`/admin/products/${id}`, { method: 'DELETE' });
    notify('Product archived.');
    loadAll();
  };

  const handleQuickStock = async (id, stock) => {
    await apiRequest(`/admin/inventory/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ stock: Number(stock) }),
    });
    notify('Inventory stock updated!');
    loadAll();
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/admin/categories', {
        method: 'POST',
        body: JSON.stringify({ name: catName, description: catDesc, image_url: catImg }),
      });
      setCatName('');
      setCatDesc('');
      setCatImg('');
      notify('Category created!');
      loadAll();
      loadCategories();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleDeleteCategory = async (id) => {
    if (!window.confirm('Delete this category?')) return;
    await apiRequest(`/admin/categories/${id}`, { method: 'DELETE' });
    notify('Category deleted.');
    loadAll();
    loadCategories();
  };

  const handleOrderStatusChange = async (orderId, nextStatus, trackingNumber) => {
    try {
      await apiRequest(`/admin/orders/${orderId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ order_status: nextStatus, tracking_number: trackingNumber }),
      });
      notify(`Order updated to ${nextStatus.replace(/_/g, ' ')}`);
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleIssueRefund = async (e) => {
    e.preventDefault();
    if (!refundModal) return;
    try {
      await apiRequest('/admin/refunds', {
        method: 'POST',
        body: JSON.stringify({
          paymentId: refundModal.id,
          amount: Number(refundAmount),
          reason: refundReason,
        }),
      });
      setRefundModal(null);
      notify('Razorpay refund processed & customer emailed!');
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleToggleCustomer = async (id) => {
    try {
      await apiRequest(`/admin/customers/${id}/toggle`, { method: 'PATCH' });
      notify('Customer account status updated.');
      loadAll();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleAdminSignIn = async (e) => {
    e.preventDefault();
    setSigningIn(true);
    try {
      const logged = await login(adminEmail, adminPassword);
      if (logged.role !== 'admin') {
        notify('This account does not have Admin privileges.', 'error');
      } else {
        notify('Signed in to ShopSphere Admin Console!');
      }
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSigningIn(false);
    }
  };

  if (authLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="h-64 bg-white rounded-3xl border border-slate-200 animate-pulse" />
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    return (
      <div className="max-w-md mx-auto px-4 py-14">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white p-6 text-center">
            <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/30 flex items-center justify-center mx-auto mb-3">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-extrabold">ShopSphere Admin Login</h1>
            <p className="text-xs text-blue-100 mt-1">
              Sign in with your administrator credentials for real-time store management
            </p>
          </div>

          <div className="p-6 space-y-4">
            {user && user.role !== 'admin' && (
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 text-xs text-amber-900 flex items-center justify-between gap-2">
                <span>Signed in as customer ({user.email}).</span>
                <button
                  type="button"
                  onClick={logout}
                  className="font-bold text-blue-700 underline shrink-0"
                >
                  Switch Account
                </button>
              </div>
            )}

            <form onSubmit={handleAdminSignIn} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Admin Email
                </label>
                <input
                  required
                  type="email"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Password
                </label>
                <input
                  required
                  type="password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                />
              </div>
              <button
                type="submit"
                disabled={signingIn}
                className="w-full py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-extrabold text-sm flex items-center justify-center gap-2 transition shadow-sm"
              >
                <Lock className="w-4 h-4" />
                {signingIn ? 'Signing In...' : 'Sign In to Admin Dashboard'}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  const salesSeries = dashboard?.salesByDay || [];
  const maxRev = Math.max(1, ...salesSeries.map((d) => Number(d.revenue || 0)));

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-extrabold text-slate-900">ShopSphere Admin Console</h1>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                liveConnected
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-blue-50 text-blue-700 border-blue-200'
              }`}
            >
              <Radio className="w-3 h-3 animate-pulse" />
              {liveConnected ? 'LIVE REAL-TIME' : 'AUTO SYNC'}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time orders, Razorpay transactions, inventory, refunds, and analytics
            {lastSynced ? ` • Last synced at ${lastSynced.toLocaleTimeString('en-IN')}` : ''}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => loadAll(true)}
            className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-blue-50 hover:text-blue-700 text-xs font-bold flex items-center gap-1.5 transition"
            title="Refresh Now"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh</span>
          </button>
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                tab === t.id
                  ? 'bg-blue-700 text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-blue-50 hover:text-blue-700'
              }`}
            >
              <t.icon className="w-4 h-4" />
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      {loading && !dashboard ? (
        <div className="h-96 bg-white rounded-3xl border border-slate-200 animate-pulse" />
      ) : (
        <>
          {/* TAB 1: OVERVIEW & ANALYTICS */}
          {tab === 'overview' && dashboard && (
            <div className="space-y-6">
              {/* KPI Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
                {[
                  { label: 'Total Revenue', val: formatINR(dashboard.kpis.totalRevenue), icon: IndianRupee, color: 'text-emerald-600 bg-emerald-50' },
                  { label: 'Total Orders', val: dashboard.kpis.totalOrders, icon: ShoppingBag, color: 'text-blue-600 bg-blue-50' },
                  { label: 'Customers', val: dashboard.kpis.totalCustomers, icon: Users, color: 'text-indigo-600 bg-indigo-50' },
                  { label: 'Active Products', val: dashboard.kpis.totalProducts, icon: Package, color: 'text-slate-700 bg-slate-100' },
                  { label: 'Low Stock (<=10)', val: dashboard.kpis.lowStockCount, icon: AlertTriangle, color: 'text-amber-600 bg-amber-50' },
                  { label: 'Total Refunded', val: formatINR(dashboard.kpis.totalRefunded), icon: RotateCcw, color: 'text-purple-600 bg-purple-50' },
                ].map((k) => (
                  <div key={k.label} className="bg-white rounded-2xl border border-slate-200 p-4">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2 ${k.color}`}>
                      <k.icon className="w-4 h-4" />
                    </div>
                    <div className="text-xs text-slate-500 font-medium">{k.label}</div>
                    <div className="text-xl font-extrabold text-slate-900 mt-0.5">{k.val}</div>
                  </div>
                ))}
              </div>

              {/* Charts + Sales Report Generator */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Revenue Trend */}
                <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-emerald-600" /> Revenue Trend
                    </h2>
                    <span className="text-xs text-slate-400">Daily Paid Volume (INR)</span>
                  </div>
                  <div className="space-y-3">
                    {salesSeries.length === 0 ? (
                      <p className="text-xs text-slate-500 py-8 text-center">
                        No live orders yet. New paid orders will appear here in real time.
                      </p>
                    ) : (
                      salesSeries.map((day) => {
                        const pct = Math.max(6, Math.round((Number(day.revenue) / maxRev) * 100));
                        return (
                          <div key={day.date} className="flex items-center gap-3 text-xs">
                            <span className="w-24 font-mono text-slate-500 shrink-0">{day.date}</span>
                            <div className="flex-1 bg-slate-100 rounded-full h-6 overflow-hidden">
                              <div
                                className="bg-gradient-to-r from-indigo-600 to-blue-500 h-full rounded-full flex items-center justify-end pr-2 text-white font-bold text-[10px]"
                                style={{ width: `${pct}%` }}
                              >
                                {day.orders} ord
                              </div>
                            </div>
                            <span className="w-24 text-right font-bold text-slate-900">
                              {formatINR(day.revenue)}
                            </span>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Sales Report Generator & Payment Mix */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
                    <h2 className="font-extrabold text-base text-slate-900">Generate Sales Report</h2>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="block text-slate-500 mb-1">From Date</label>
                        <input
                          type="date"
                          value={reportFrom}
                          onChange={(e) => setReportFrom(e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-500 mb-1">To Date</label>
                        <input
                          type="date"
                          value={reportTo}
                          onChange={(e) => setReportTo(e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                        />
                      </div>
                    </div>
                    <a
                      href={`/api/admin/analytics/report?format=csv&from=${reportFrom}&to=${reportTo}&token=${encodeURIComponent(getToken())}`}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center justify-center gap-2"
                    >
                      <Download className="w-4 h-4" /> Download CSV Sales Report
                    </a>
                  </div>

                  <div className="bg-white rounded-3xl border border-slate-200 p-6">
                    <h3 className="font-extrabold text-sm text-slate-900 mb-3">
                      Razorpay Payment Method Mix
                    </h3>
                    <div className="space-y-2.5 text-xs">
                      {dashboard.paymentMethods.length === 0 ? (
                        <p className="text-slate-500">No Razorpay transactions recorded yet.</p>
                      ) : (
                        dashboard.paymentMethods.map((pm) => (
                          <div key={pm.method || 'other'} className="flex items-center justify-between">
                            <span className="uppercase font-bold text-slate-700">
                              {pm.method || 'online'} ({pm.count} txns)
                            </span>
                            <span className="font-extrabold text-slate-900">{formatINR(pm.volume)}</span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Top Selling Products */}
              <div className="bg-white rounded-3xl border border-slate-200 p-6">
                <h2 className="font-extrabold text-base text-slate-900 mb-4">Top Performing Products</h2>
                {dashboard.topProducts.length === 0 ? (
                  <p className="text-xs text-slate-500">Top-selling products will populate automatically as real orders are placed.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    {dashboard.topProducts.map((tp) => (
                      <div key={tp.product_id} className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
                        <div className="text-xs font-bold text-slate-900 line-clamp-2 mb-2">{tp.title}</div>
                        <div className="text-xs text-slate-500">{tp.units_sold} units sold</div>
                        <div className="text-sm font-extrabold text-emerald-700 mt-1">{formatINR(tp.revenue)}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: PRODUCTS & INVENTORY */}
          {tab === 'products' && (
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden">
              <div className="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-extrabold text-lg text-slate-900">
                  Products &amp; Inventory ({products.length})
                </h2>
                <button
                  onClick={openAddProduct}
                  className="px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-extrabold flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Add Product
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase">
                    <tr>
                      <th className="px-4 py-3">Product</th>
                      <th className="px-4 py-3">Category</th>
                      <th className="px-4 py-3">Price / MRP</th>
                      <th className="px-4 py-3">Inventory Stock</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {products.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50">
                        <td className="px-4 py-3 flex items-center gap-3">
                          <img src={p.image_url} alt="" className="w-11 h-10 rounded-lg object-cover bg-slate-100" />
                          <div>
                            <div className="font-bold text-slate-900 line-clamp-1 max-w-xs">{p.title}</div>
                            <div className="text-[11px] text-slate-400">
                              {p.brand} • {p.sku}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-slate-600">{p.category_name}</td>
                        <td className="px-4 py-3">
                          <div className="font-bold text-slate-900">{formatINR(p.price)}</div>
                          <div className="text-[11px] text-slate-400 line-through">{formatINR(p.mrp)}</div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1.5">
                            <input
                              type="number"
                              defaultValue={p.stock}
                              onBlur={(e) => {
                                if (Number(e.target.value) !== p.stock) {
                                  handleQuickStock(p.id, e.target.value);
                                }
                              }}
                              className={`w-16 px-2 py-1 border rounded-lg font-bold text-center ${
                                p.stock <= 10 ? 'border-amber-400 bg-amber-50 text-amber-800' : 'border-slate-300'
                              }`}
                            />
                            <span className="text-[11px] text-slate-400">units</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              p.is_active ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'
                            }`}
                          >
                            {p.is_active ? 'Active' : 'Archived'}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right space-x-2">
                          <button
                            onClick={() => openEditProduct(p)}
                            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
                            title="Edit"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p.id)}
                            className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600"
                            title="Archive"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: CATEGORIES */}
          {tab === 'categories' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={handleAddCategory}
                className="lg:col-span-4 bg-white rounded-3xl border border-slate-200 p-6 space-y-4 h-fit"
              >
                <h2 className="font-extrabold text-base text-slate-900">Add New Category</h2>
                <input
                  required
                  placeholder="Category Name"
                  value={catName}
                  onChange={(e) => setCatName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                />
                <input
                  placeholder="Short Description"
                  value={catDesc}
                  onChange={(e) => setCatDesc(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                />
                <input
                  placeholder="Image URL"
                  value={catImg}
                  onChange={(e) => setCatImg(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold"
                >
                  Create Category
                </button>
              </form>

              <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200 p-6">
                <h2 className="font-extrabold text-base text-slate-900 mb-4">
                  Manage Categories ({categories.length})
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {categories.map((c) => (
                    <div
                      key={c.id}
                      className="border border-slate-200 rounded-2xl p-4 flex items-center gap-3"
                    >
                      {c.image_url && (
                        <img src={c.image_url} alt="" className="w-14 h-12 rounded-xl object-cover" />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-sm text-slate-900 truncate">{c.name}</div>
                        <div className="text-xs text-slate-500">{c.product_count} active products</div>
                      </div>
                      <button
                        onClick={() => handleDeleteCategory(c.id)}
                        className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: ORDERS */}
          {tab === 'orders' && (
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden">
              <div className="p-5 border-b border-slate-200">
                <h2 className="font-extrabold text-lg text-slate-900">
                  Manage Orders ({orders.length})
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase">
                    <tr>
                      <th className="px-4 py-3">Order #</th>
                      <th className="px-4 py-3">Customer</th>
                      <th className="px-4 py-3">Amount</th>
                      <th className="px-4 py-3">Payment</th>
                      <th className="px-4 py-3">Update Status</th>
                      <th className="px-4 py-3">Tracking #</th>
                      <th className="px-4 py-3 text-right">Invoice</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {orders.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                          No orders placed yet. New orders will appear here live.
                        </td>
                      </tr>
                    ) : (
                      orders.map((o) => (
                      <tr key={o.id} className="hover:bg-slate-50">
                        <td className="px-4 py-3 font-mono font-bold text-slate-900">
                          {o.order_number}
                          <div className="text-[10px] text-slate-400 font-sans">
                            {new Date(o.created_at).toLocaleDateString('en-IN')}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-bold text-slate-800">{o.customer_name}</div>
                          <div className="text-[11px] text-slate-400">{o.customer_email}</div>
                        </td>
                        <td className="px-4 py-3 font-bold text-slate-900">
                          {formatINRDecimal(o.total_amount)}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`px-2 py-0.5 rounded-full font-bold uppercase text-[10px] ${
                              o.payment_status === 'paid'
                                ? 'bg-emerald-100 text-emerald-700'
                                : o.payment_status === 'failed'
                                ? 'bg-rose-100 text-rose-700'
                                : 'bg-purple-100 text-purple-700'
                            }`}
                          >
                            {o.payment_status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <select
                            value={o.order_status}
                            onChange={(e) =>
                              handleOrderStatusChange(o.id, e.target.value, o.tracking_number)
                            }
                            className="border border-slate-300 rounded-lg px-2 py-1 font-semibold bg-white"
                          >
                            {[
                              'placed',
                              'confirmed',
                              'packed',
                              'shipped',
                              'out_for_delivery',
                              'delivered',
                              'cancelled',
                              'returned',
                            ].map((st) => (
                              <option key={st} value={st}>
                                {st.replace(/_/g, ' ').toUpperCase()}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-4 py-3 font-mono text-[11px] text-slate-600">
                          {o.tracking_number}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <a
                            href={`/api/orders/${o.id}/invoice?token=${encodeURIComponent(getToken())}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 font-bold"
                          >
                            <FileText className="w-3.5 h-3.5" /> PDF
                          </a>
                        </td>
                      </tr>
                    )))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 5: TRANSACTIONS & REFUNDS */}
          {tab === 'transactions' && (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden">
                <div className="p-5 border-b border-slate-200">
                  <h2 className="font-extrabold text-lg text-slate-900">
                    Razorpay Transactions Ledger ({transactions.length})
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase">
                      <tr>
                        <th className="px-4 py-3">Order #</th>
                        <th className="px-4 py-3">Customer</th>
                        <th className="px-4 py-3">Razorpay Payment ID</th>
                        <th className="px-4 py-3">Method</th>
                        <th className="px-4 py-3">Amount</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3 text-right">Refund</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {transactions.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                            No Razorpay transactions yet. Live payments will appear here in real time.
                          </td>
                        </tr>
                      ) : (
                        transactions.map((tx) => (
                        <tr key={tx.id} className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-mono font-bold">{tx.order_number}</td>
                          <td className="px-4 py-3">
                            <div className="font-semibold">{tx.customer_name}</div>
                            <div className="text-[11px] text-slate-400">{tx.customer_email}</div>
                          </td>
                          <td className="px-4 py-3 font-mono">
                            <div>{tx.razorpay_payment_id || '—'}</div>
                            <div className="text-[10px] text-slate-400">{tx.razorpay_order_id}</div>
                          </td>
                          <td className="px-4 py-3 uppercase font-semibold">
                            {tx.method || 'online'}
                            <div className="text-[10px] text-slate-400 normal-case">{tx.method_details}</div>
                          </td>
                          <td className="px-4 py-3 font-bold">{formatINRDecimal(tx.amount)}</td>
                          <td className="px-4 py-3">
                            <span
                              className={`px-2 py-0.5 rounded-full font-bold uppercase text-[10px] ${
                                tx.status === 'captured'
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : tx.status === 'failed'
                                  ? 'bg-rose-100 text-rose-700'
                                  : 'bg-purple-100 text-purple-700'
                              }`}
                            >
                              {tx.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right">
                            {(tx.status === 'captured' || tx.status === 'partially_refunded') && (
                              <button
                                onClick={() => {
                                  setRefundModal(tx);
                                  setRefundAmount(String(tx.amount));
                                }}
                                className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-bold"
                              >
                                Issue Refund
                              </button>
                            )}
                          </td>
                        </tr>
                      )))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Refund History */}
              <div className="bg-white rounded-3xl border border-slate-200 p-6">
                <h3 className="font-extrabold text-base text-slate-900 mb-3">
                  Processed Refunds ({refunds.length})
                </h3>
                {refunds.length === 0 ? (
                  <p className="text-xs text-slate-500">No refunds issued yet.</p>
                ) : (
                  <div className="space-y-2 text-xs">
                    {refunds.map((r) => (
                      <div
                        key={r.id}
                        className="flex flex-wrap items-center justify-between p-3 rounded-xl bg-purple-50 border border-purple-100"
                      >
                        <div>
                          <span className="font-mono font-bold text-purple-900">{r.razorpay_refund_id}</span>{' '}
                          • Order <strong>{r.order_number}</strong> ({r.customer_name}) — {r.reason}
                        </div>
                        <div className="font-extrabold text-purple-900">{formatINRDecimal(r.amount)}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 6: CUSTOMERS, EMAILS & CONTACT MESSAGES */}
          {tab === 'customers' && (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden">
                <div className="p-5 border-b border-slate-200">
                  <h2 className="font-extrabold text-lg text-slate-900">
                    Registered Users ({customers.length})
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase">
                      <tr>
                        <th className="px-4 py-3">Name</th>
                        <th className="px-4 py-3">Email &amp; Phone</th>
                        <th className="px-4 py-3">Role</th>
                        <th className="px-4 py-3">Orders</th>
                        <th className="px-4 py-3">Total Spent</th>
                        <th className="px-4 py-3 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {customers.map((c) => (
                        <tr key={c.id}>
                          <td className="px-4 py-3 font-bold text-slate-900">{c.name}</td>
                          <td className="px-4 py-3">
                            <div>{c.email}</div>
                            <div className="text-[11px] text-slate-400">{c.phone}</div>
                          </td>
                          <td className="px-4 py-3 uppercase font-bold text-indigo-600">{c.role}</td>
                          <td className="px-4 py-3">{c.order_count}</td>
                          <td className="px-4 py-3 font-bold">{formatINR(c.total_spent)}</td>
                          <td className="px-4 py-3 text-right">
                            <button
                              onClick={() => handleToggleCustomer(c.id)}
                              className={`px-3 py-1 rounded-full font-bold text-[10px] ${
                                c.is_active
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : 'bg-rose-100 text-rose-700'
                              }`}
                            >
                              {c.is_active ? 'Active' : 'Suspended'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Email Logs */}
                <div className="bg-white rounded-3xl border border-slate-200 p-6">
                  <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2 mb-3">
                    <Mail className="w-4 h-4 text-blue-600" /> Payment &amp; Refund Email Logs ({emails.length})
                  </h3>
                  <div className="space-y-2.5 max-h-72 overflow-y-auto text-xs">
                    {emails.length === 0 ? (
                      <p className="text-slate-500">Confirmation emails sent after checkout appear here.</p>
                    ) : (
                      emails.map((em) => (
                        <div key={em.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                          <div className="font-bold text-slate-900">{em.subject}</div>
                          <div className="text-slate-500">To: {em.to_email} • Status: {em.status}</div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Contact Messages */}
                <div className="bg-white rounded-3xl border border-slate-200 p-6">
                  <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2 mb-3">
                    <MessageSquare className="w-4 h-4 text-amber-600" /> Contact Us Inquiries ({messages.length})
                  </h3>
                  <div className="space-y-2.5 max-h-72 overflow-y-auto text-xs">
                    {messages.length === 0 ? (
                      <p className="text-slate-500">No support tickets yet.</p>
                    ) : (
                      messages.map((m) => (
                        <div key={m.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                          <div className="font-bold text-slate-900">
                            {m.subject} — {m.name} ({m.email})
                          </div>
                          <p className="text-slate-600 mt-1">{m.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* Product Add/Edit Modal */}
      {prodModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveProduct}
            className="bg-white w-full max-w-lg rounded-3xl p-6 space-y-3.5 max-h-[90vh] overflow-y-auto"
          >
            <h3 className="text-lg font-extrabold text-slate-900">
              {editingProd ? 'Edit Product' : 'Add New Product'}
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <select
                value={prodForm.category_id}
                onChange={(e) => setProdForm({ ...prodForm, category_id: e.target.value })}
                className="px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <input
                required
                placeholder="SKU"
                value={prodForm.sku}
                onChange={(e) => setProdForm({ ...prodForm, sku: e.target.value })}
                className="px-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
            </div>
            <input
              required
              placeholder="Product Title"
              value={prodForm.title}
              onChange={(e) => setProdForm({ ...prodForm, title: e.target.value })}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                required
                placeholder="Brand"
                value={prodForm.brand}
                onChange={(e) => setProdForm({ ...prodForm, brand: e.target.value })}
                className="px-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
              <input
                required
                type="number"
                placeholder="Stock Qty"
                value={prodForm.stock}
                onChange={(e) => setProdForm({ ...prodForm, stock: e.target.value })}
                className="px-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input
                required
                type="number"
                placeholder="Selling Price (INR)"
                value={prodForm.price}
                onChange={(e) => setProdForm({ ...prodForm, price: e.target.value })}
                className="px-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
              <input
                required
                type="number"
                placeholder="MRP (INR)"
                value={prodForm.mrp}
                onChange={(e) => setProdForm({ ...prodForm, mrp: e.target.value })}
                className="px-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
            </div>
            <input
              required
              placeholder="Product Image URL"
              value={prodForm.image_url}
              onChange={(e) => setProdForm({ ...prodForm, image_url: e.target.value })}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
            />
            <textarea
              required
              rows={3}
              placeholder="Description"
              value={prodForm.description}
              onChange={(e) => setProdForm({ ...prodForm, description: e.target.value })}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setProdModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold"
              >
                Save Product
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Refund Modal */}
      {refundModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <form onSubmit={handleIssueRefund} className="bg-white w-full max-w-md rounded-3xl p-6 space-y-4">
            <h3 className="text-lg font-extrabold text-slate-900">
              Process Razorpay Refund
            </h3>
            <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <div>Order: <strong>{refundModal.order_number}</strong></div>
              <div>Payment ID: <span className="font-mono">{refundModal.razorpay_payment_id}</span></div>
              <div>Original Amount: <strong>{formatINRDecimal(refundModal.amount)}</strong></div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Refund Amount (₹)</label>
              <input
                required
                type="number"
                step="0.01"
                max={refundModal.amount}
                value={refundAmount}
                onChange={(e) => setRefundAmount(e.target.value)}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Reason</label>
              <input
                required
                value={refundReason}
                onChange={(e) => setRefundReason(e.target.value)}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setRefundModal(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold"
              >
                Confirm &amp; Refund
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
