import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ShoppingCart,
  Heart,
  User,
  ShieldCheck,
  MapPin,
  Package,
  LogOut,
  Menu,
  X,
  LayoutDashboard,
  Grid,
  ChevronDown,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';

const TOP_NAV_SLUGS = [
  'electronics',
  'mobiles',
  'laptops',
  'fashion',
  'footwear',
  'home-furniture',
  'home-appliances',
  'beauty-personal-care',
  'grocery',
  'sports-fitness',
  'watches',
  'gaming-consoles',
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cart, wishlistItems, categories } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [catFilter, setCatFilter] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (selectedCat) params.set('category', selectedCat);
    navigate(`/?${params.toString()}`);
  };

  const quickCategories = categories.filter((c) => TOP_NAV_SLUGS.includes(c.slug));
  const filteredMegaCategories = categories.filter((c) =>
    c.name.toLowerCase().includes(catFilter.toLowerCase())
  );

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm border-t-[3px] border-t-blue-700">
      {/* Main Top Header - Clean Professional White */}
      <div className="bg-white text-slate-900 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-9 h-9 rounded-xl bg-blue-700 flex items-center justify-center text-white font-extrabold text-lg shadow-sm group-hover:bg-blue-800 transition">
              S
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-slate-900">
                Shop<span className="text-blue-700">Sphere</span>
              </span>
              <span className="hidden sm:block text-[10px] font-medium text-slate-500 -mt-1">
                India&apos;s Trusted Marketplace
              </span>
            </div>
          </Link>

          {/* Delivery Location */}
          <div className="hidden lg:flex items-center gap-1.5 text-xs text-slate-600 shrink-0 px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200">
            <MapPin className="w-4 h-4 text-blue-700" />
            <div>
              <div className="text-[10px] text-slate-500 leading-none">Deliver across</div>
              <div className="font-bold text-slate-900 mt-0.5">India (Free &gt; ₹999)</div>
            </div>
          </div>

          {/* Search Bar */}
          <form
            onSubmit={handleSearch}
            className="flex-1 hidden md:flex items-center bg-slate-50 rounded-xl overflow-hidden border border-slate-300 focus-within:border-blue-600 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100 transition"
          >
            <select
              value={selectedCat}
              onChange={(e) => setSelectedCat(e.target.value)}
              className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-2.5 border-r border-slate-200 focus:outline-none max-w-[165px]"
              aria-label="Filter category"
            >
              <option value="">All Categories ({categories.length})</option>
              {categories.map((c) => (
                <option key={c.id} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search mobiles, laptops, sofas, groceries, watches, sports..."
              className="flex-1 px-4 py-2 text-sm text-slate-900 bg-transparent focus:outline-none"
            />
            <button
              type="submit"
              className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-2.5 font-semibold flex items-center gap-1.5 transition"
              aria-label="Search products"
            >
              <Search className="w-4 h-4" />
              <span className="text-sm">Search</span>
            </button>
          </form>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5 ml-auto">
            {user?.role === 'admin' && (
              <Link
                to="/admin"
                className="hidden sm:flex items-center gap-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-xs font-bold px-3 py-2 rounded-xl transition"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Admin Panel</span>
              </Link>
            )}

            {/* Account Dropdown */}
            <div className="relative">
              {user ? (
                <button
                  onClick={() => setAccountOpen((o) => !o)}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition text-left"
                >
                  <div className="w-7 h-7 rounded-full bg-blue-700 text-white flex items-center justify-center font-bold text-xs">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="hidden sm:block">
                    <div className="text-[10px] text-slate-500 leading-none">
                      Hello, {user.name.split(' ')[0]}
                    </div>
                    <div className="text-xs font-bold text-slate-900 mt-0.5">Account &amp; Orders</div>
                  </div>
                </button>
              ) : (
                <Link
                  to="/auth"
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold transition shadow-sm"
                >
                  <User className="w-4 h-4" />
                  <span>Sign In</span>
                </Link>
              )}

              {accountOpen && user && (
                <div
                  onMouseLeave={() => setAccountOpen(false)}
                  className="absolute right-0 mt-2 w-56 bg-white text-slate-800 rounded-2xl shadow-xl border border-slate-200 py-2 z-50"
                >
                  <div className="px-4 py-2 border-b border-slate-100">
                    <div className="text-xs font-bold text-slate-900 truncate">{user.name}</div>
                    <div className="text-[11px] text-slate-500 truncate">{user.email}</div>
                  </div>
                  <Link
                    to="/profile"
                    onClick={() => setAccountOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-sm hover:bg-blue-50 hover:text-blue-700"
                  >
                    <User className="w-4 h-4 text-slate-400" /> Profile &amp; Addresses
                  </Link>
                  <Link
                    to="/orders"
                    onClick={() => setAccountOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-sm hover:bg-blue-50 hover:text-blue-700"
                  >
                    <Package className="w-4 h-4 text-slate-400" /> My Orders &amp; Tracking
                  </Link>
                  <Link
                    to="/wishlist"
                    onClick={() => setAccountOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-sm hover:bg-blue-50 hover:text-blue-700"
                  >
                    <Heart className="w-4 h-4 text-slate-400" /> Wishlist ({wishlistItems.length})
                  </Link>
                  {user.role === 'admin' && (
                    <Link
                      to="/admin"
                      onClick={() => setAccountOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-sm text-blue-700 font-bold hover:bg-blue-50"
                    >
                      <LayoutDashboard className="w-4 h-4" /> Admin Dashboard
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      logout();
                      setAccountOpen(false);
                      navigate('/');
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 border-t border-slate-100 mt-1"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </div>
              )}
            </div>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="relative p-2.5 rounded-xl bg-slate-50 hover:bg-rose-50 border border-slate-200 text-slate-700 hover:text-rose-600 transition"
              title="Wishlist"
            >
              <Heart className="w-4 h-4" />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-800 transition"
            >
              <ShoppingCart className="w-4 h-4 text-blue-700" />
              <span className="hidden sm:inline text-xs font-bold">Cart</span>
              <span className="bg-blue-700 text-white text-[11px] font-extrabold px-1.5 py-0.5 rounded-full leading-none">
                {cart.summary?.itemCount || 0}
              </span>
            </Link>

            <button
              onClick={() => setMenuOpen((m) => !m)}
              className="md:hidden p-2 rounded-xl border border-slate-200 text-slate-700"
              aria-label="Toggle Menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden px-4 pb-3">
          <form onSubmit={handleSearch} className="flex bg-slate-50 border border-slate-300 rounded-xl overflow-hidden">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products across 80+ categories..."
              className="flex-1 px-3 py-2 text-sm text-slate-900 bg-transparent focus:outline-none"
            />
            <button type="submit" className="bg-blue-700 text-white px-4 font-semibold">
              <Search className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Secondary Category & Mega-Menu Bar - Clean Light Tinted */}
      <div className="bg-slate-50 text-slate-700 text-xs border-b border-slate-200 relative">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 overflow-x-auto whitespace-nowrap no-scrollbar">
            {/* Mega Category Trigger */}
            <button
              type="button"
              onClick={() => setMegaOpen((o) => !o)}
              className="inline-flex items-center gap-1.5 bg-blue-700 hover:bg-blue-800 text-white font-bold px-3 py-1.5 rounded-lg shrink-0 transition"
            >
              <Grid className="w-3.5 h-3.5" />
              <span>All {categories.length} Categories</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            <Link to="/" className="hover:text-blue-700 font-semibold px-1.5">
              All Deals
            </Link>
            {quickCategories.map((c) => (
              <Link
                key={c.id}
                to={`/?category=${c.slug}`}
                className="hover:text-blue-700 font-medium px-1 transition"
              >
                {c.name}
              </Link>
            ))}
          </div>

          <div className="hidden xl:flex items-center gap-4 text-slate-600 border-l border-slate-200 pl-4 shrink-0">
            <Link to="/orders" className="hover:text-blue-700 font-medium">
              Track Order
            </Link>
            <Link to="/about-us" className="hover:text-blue-700 font-medium">
              About Us
            </Link>
            <Link to="/return-refund-policy" className="hover:text-blue-700 font-medium">
              Return &amp; Refund
            </Link>
            <Link to="/contact-us" className="hover:text-blue-700 font-medium">
              Contact Us
            </Link>
            <span className="flex items-center gap-1 text-emerald-700 font-bold">
              <ShieldCheck className="w-3.5 h-3.5" /> Razorpay Verified
            </span>
          </div>
        </div>

        {/* Mega Category Directory Popover */}
        {megaOpen && (
          <div className="absolute left-0 right-0 top-full bg-white border-b border-slate-200 shadow-2xl z-50">
            <div className="max-w-7xl mx-auto p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-100">
                <div className="font-extrabold text-sm text-slate-900">
                  Browse All {categories.length} Categories
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={catFilter}
                    onChange={(e) => setCatFilter(e.target.value)}
                    placeholder="Filter categories (e.g., Watches, Grocery, Tools)..."
                    className="px-3 py-1.5 text-xs border border-slate-300 rounded-lg w-64 focus:outline-none focus:border-blue-600"
                  />
                  <button
                    onClick={() => setMegaOpen(false)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 max-h-80 overflow-y-auto pr-1">
                {filteredMegaCategories.map((c) => (
                  <Link
                    key={c.id}
                    to={`/?category=${c.slug}`}
                    onClick={() => setMegaOpen(false)}
                    className="px-3 py-2 rounded-xl border border-slate-100 hover:border-blue-300 hover:bg-blue-50/70 transition flex items-center justify-between gap-2"
                  >
                    <span className="font-semibold text-slate-800 truncate">{c.name}</span>
                    <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded">
                      {c.product_count}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden bg-white text-slate-800 px-4 py-3 space-y-2 border-b border-slate-200 shadow-lg">
          <Link to="/orders" onClick={() => setMenuOpen(false)} className="block py-1.5 text-sm font-medium">
            My Orders &amp; Tracking
          </Link>
          <Link to="/profile" onClick={() => setMenuOpen(false)} className="block py-1.5 text-sm font-medium">
            Profile &amp; Addresses
          </Link>
          {user?.role === 'admin' && (
            <Link
              to="/admin"
              onClick={() => setMenuOpen(false)}
              className="block py-1.5 text-sm text-blue-700 font-bold"
            >
              Admin Dashboard
            </Link>
          )}
          <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs text-slate-600">
            <Link to="/about-us" onClick={() => setMenuOpen(false)}>About Us</Link>
            <Link to="/contact-us" onClick={() => setMenuOpen(false)}>Contact Us</Link>
            <Link to="/return-refund-policy" onClick={() => setMenuOpen(false)}>Return &amp; Refund</Link>
            <Link to="/privacy-policy" onClick={() => setMenuOpen(false)}>Privacy Policy</Link>
            <Link to="/disclaimer" onClick={() => setMenuOpen(false)}>Disclaimer</Link>
          </div>
        </div>
      )}
    </header>
  );
}
