import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  SlidersHorizontal,
  Sparkles,
  Truck,
  ShieldCheck,
  RotateCcw,
  Tag,
  X,
  ChevronLeft,
  ChevronRight,
  Grid,
} from 'lucide-react';
import { apiRequest } from '../utils/api';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { categories } = useStore();

  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [showAllCats, setShowAllCats] = useState(false);
  const [catSidebarSearch, setCatSidebarSearch] = useState('');

  const q = searchParams.get('q') || '';
  const category = searchParams.get('category') || '';
  const selectedBrand = searchParams.get('brand') || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const minRating = searchParams.get('minRating') || '';
  const inStock = searchParams.get('inStock') || '';
  const sort = searchParams.get('sort') || 'popular';
  const page = Number(searchParams.get('page') || 1);

  useEffect(() => {
    let active = true;
    setLoading(true);
    const qs = new URLSearchParams();
    if (q) qs.set('q', q);
    if (category) qs.set('category', category);
    if (selectedBrand) qs.set('brand', selectedBrand);
    if (minPrice) qs.set('minPrice', minPrice);
    if (maxPrice) qs.set('maxPrice', maxPrice);
    if (minRating) qs.set('minRating', minRating);
    if (inStock) qs.set('inStock', inStock);
    if (sort) qs.set('sort', sort);
    qs.set('page', String(page));
    qs.set('limit', '24');

    apiRequest(`/products?${qs.toString()}`)
      .then((data) => {
        if (!active) return;
        setProducts(data.products || []);
        setTotal(data.total || 0);
        setTotalPages(data.totalPages || 1);
        setBrands(data.facets?.brands || []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [q, category, selectedBrand, minPrice, maxPrice, minRating, inStock, sort, page]);

  const updateFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    if (key !== 'page') next.delete('page');
    setSearchParams(next);
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  const hasActiveFilters = q || category || selectedBrand || minPrice || maxPrice || minRating || inStock;
  const visibleCats = showAllCats ? categories : categories.slice(0, 12);
  const sidebarCategories = categories.filter((c) =>
    c.name.toLowerCase().includes(catSidebarSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Clean Bright Professional Hero Banner */}
      {!hasActiveFilters && page === 1 && (
        <section className="bg-gradient-to-br from-blue-50 via-white to-sky-50 border-b border-blue-100">
          <div className="max-w-7xl mx-auto px-4 py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 border border-blue-200 text-blue-800 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" /> {categories.length}+ Categories • Pan-India Marketplace
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Smart Shopping Starts at <span className="text-blue-700">ShopSphere</span>
              </h1>
              <p className="text-slate-600 text-sm sm:text-base max-w-xl leading-relaxed">
                Explore electronics, mobiles, laptops, fashion, furniture, groceries, appliances, sports gear, and more — backed by GST invoicing, live order tracking, and Razorpay verified payments.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#catalog"
                  className="bg-blue-700 hover:bg-blue-800 text-white font-bold px-6 py-3 rounded-xl text-sm transition shadow-sm"
                >
                  Shop All Products
                </a>
                <div className="flex items-center gap-2 bg-white border border-blue-200 px-4 py-2.5 rounded-xl text-xs text-slate-700 shadow-sm">
                  <Tag className="w-4 h-4 text-emerald-600" />
                  <span>
                    Use <strong className="text-blue-700">WELCOME10</strong> (10% OFF) or{' '}
                    <strong className="text-blue-700">SPHERE500</strong>
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              {[
                { icon: Truck, title: 'Free Express Delivery', desc: 'On all orders above ₹999' },
                { icon: ShieldCheck, title: 'Razorpay Verified', desc: 'UPI, Cards & NetBanking' },
                { icon: RotateCcw, title: '7-Day Easy Returns', desc: 'Fast automated refunds' },
                { icon: Sparkles, title: 'Instant GST Invoice', desc: 'Download PDF anytime' },
              ].map((perk) => (
                <div
                  key={perk.title}
                  className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm hover:border-blue-300 transition"
                >
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center mb-2.5">
                    <perk.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-sm text-slate-900">{perk.title}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{perk.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Shop by Category Strip */}
      <section className="max-w-7xl mx-auto px-4 pt-8">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-extrabold text-slate-900">
              Shop by Category ({categories.length})
            </h2>
            {category && (
              <button
                onClick={() => updateFilter('category', '')}
                className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg hover:bg-blue-100"
              >
                Clear Category
              </button>
            )}
          </div>

          <button
            onClick={() => setShowAllCats((s) => !s)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-800 bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-sm"
          >
            <Grid className="w-3.5 h-3.5" />
            {showAllCats ? 'Show Featured Categories' : `View All ${categories.length} Categories`}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          {visibleCats.map((cat) => {
            const active = category === cat.slug;
            return (
              <button
                key={cat.id}
                onClick={() => updateFilter('category', active ? '' : cat.slug)}
                className={`group text-left rounded-2xl p-2.5 border transition ${
                  active
                    ? 'bg-blue-700 text-white border-blue-700 shadow-md'
                    : 'bg-white hover:border-blue-400 border-slate-200 shadow-sm'
                }`}
              >
                <div className="aspect-[16/9] rounded-xl overflow-hidden bg-slate-100 mb-2">
                  <img
                    src={cat.image_url}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    loading="lazy"
                  />
                </div>
                <div className="text-xs font-bold line-clamp-1">{cat.name}</div>
                <div className={`text-[11px] ${active ? 'text-blue-100' : 'text-slate-500'}`}>
                  {cat.product_count} products
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Catalog + Filter Sidebar */}
      <section id="catalog" className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              {q
                ? `Search results for "${q}"`
                : category
                ? categories.find((c) => c.slug === category)?.name || 'Category Products'
                : 'Featured & Best-Selling Products'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Showing {products.length} of {total} verified products (Page {page} of {totalPages})
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowMobileFilters((s) => !s)}
              className="lg:hidden inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700"
            >
              <SlidersHorizontal className="w-4 h-4 text-blue-700" /> Filters
            </button>

            <select
              value={sort}
              onChange={(e) => updateFilter('sort', e.target.value)}
              className="bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="popular">Sort: Featured &amp; Popular</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Customer Rating</option>
              <option value="discount">Biggest Discount</option>
              <option value="newest">Newest Arrivals</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Filters Sidebar */}
          <aside
            className={`lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-5 space-y-6 shadow-sm ${
              showMobileFilters ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-blue-700" /> Filters
              </h3>
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-xs text-rose-600 font-bold hover:underline flex items-center gap-1"
                >
                  <X className="w-3.5 h-3.5" /> Reset
                </button>
              )}
            </div>

            {/* Category Searchable Filter */}
            <div>
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Categories ({categories.length})
              </h4>
              <input
                type="text"
                value={catSidebarSearch}
                onChange={(e) => setCatSidebarSearch(e.target.value)}
                placeholder="Find category..."
                className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg mb-2 focus:outline-none focus:border-blue-500"
              />
              <div className="space-y-1 max-h-48 overflow-y-auto pr-1 text-xs">
                <button
                  onClick={() => updateFilter('category', '')}
                  className={`block w-full text-left px-2.5 py-1.5 rounded-lg transition ${
                    !category ? 'bg-blue-700 text-white font-bold' : 'hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  All Categories
                </button>
                {sidebarCategories.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => updateFilter('category', category === c.slug ? '' : c.slug)}
                    className={`flex items-center justify-between w-full text-left px-2.5 py-1.5 rounded-lg transition ${
                      category === c.slug
                        ? 'bg-blue-700 text-white font-bold'
                        : 'hover:bg-slate-100 text-slate-700'
                    }`}
                  >
                    <span className="truncate">{c.name}</span>
                    <span className={`text-[10px] ${category === c.slug ? 'text-blue-100' : 'text-slate-400'}`}>
                      {c.product_count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                Price Range (₹)
              </h4>
              <div className="grid grid-cols-2 gap-2 mb-2">
                <input
                  type="number"
                  placeholder="Min ₹"
                  value={minPrice}
                  onChange={(e) => updateFilter('minPrice', e.target.value)}
                  className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg"
                />
                <input
                  type="number"
                  placeholder="Max ₹"
                  value={maxPrice}
                  onChange={(e) => updateFilter('maxPrice', e.target.value)}
                  className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: 'Under ₹2K', min: '', max: '2000' },
                  { label: '₹2K - ₹15K', min: '2000', max: '15000' },
                  { label: '₹15K+', min: '15000', max: '' },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    onClick={() => {
                      const next = new URLSearchParams(searchParams);
                      if (preset.min) next.set('minPrice', preset.min);
                      else next.delete('minPrice');
                      if (preset.max) next.set('maxPrice', preset.max);
                      else next.delete('maxPrice');
                      next.delete('page');
                      setSearchParams(next);
                    }}
                    className="text-[11px] px-2 py-1 rounded-md bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 font-semibold"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Brands */}
            <div>
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                Brand
              </h4>
              <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
                {brands.map((b) => {
                  const active = selectedBrand === b;
                  return (
                    <label
                      key={b}
                      className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer hover:text-blue-700"
                    >
                      <input
                        type="radio"
                        name="brand"
                        checked={active}
                        onChange={() => updateFilter('brand', active ? '' : b)}
                        onClick={() => {
                          if (active) updateFilter('brand', '');
                        }}
                        className="accent-blue-700"
                      />
                      <span>{b}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Rating */}
            <div>
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                Customer Rating
              </h4>
              <div className="space-y-1.5 text-xs">
                {[4.5, 4, 3].map((r) => (
                  <button
                    key={r}
                    onClick={() => updateFilter('minRating', minRating === String(r) ? '' : String(r))}
                    className={`block w-full text-left px-2.5 py-1.5 rounded-lg transition ${
                      minRating === String(r)
                        ? 'bg-blue-700 text-white font-bold'
                        : 'hover:bg-slate-100 text-slate-700'
                    }`}
                  >
                    ★ {r} &amp; above
                  </button>
                ))}
              </div>
            </div>

            {/* Availability */}
            <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer pt-2 border-t border-slate-100">
              <input
                type="checkbox"
                checked={inStock === 'true'}
                onChange={(e) => updateFilter('inStock', e.target.checked ? 'true' : '')}
                className="accent-blue-700 rounded"
              />
              <span>In Stock Only</span>
            </label>
          </aside>

          {/* Product Grid + Pagination */}
          <div className="lg:col-span-9 space-y-6">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div
                    key={n}
                    className="bg-white rounded-2xl border border-slate-200 h-80 animate-pulse p-4 space-y-3"
                  >
                    <div className="bg-slate-200 h-44 rounded-xl" />
                    <div className="bg-slate-200 h-4 w-3/4 rounded" />
                    <div className="bg-slate-200 h-4 w-1/2 rounded" />
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-1">No matching products found</h3>
                <p className="text-sm text-slate-500 mb-4">
                  Try clearing some filters or searching with different keywords.
                </p>
                <button
                  onClick={clearFilters}
                  className="bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold"
                >
                  View All Products
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 pt-4">
                    <button
                      disabled={page <= 1}
                      onClick={() => updateFilter('page', String(page - 1))}
                      className="px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 inline-flex items-center gap-1"
                    >
                      <ChevronLeft className="w-4 h-4" /> Prev
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => (
                      <button
                        key={pNum}
                        onClick={() => updateFilter('page', String(pNum))}
                        className={`w-9 h-9 rounded-xl text-xs font-bold transition ${
                          pNum === page
                            ? 'bg-blue-700 text-white shadow-sm'
                            : 'bg-white border border-slate-200 text-slate-700 hover:bg-blue-50'
                        }`}
                      >
                        {pNum}
                      </button>
                    ))}
                    <button
                      disabled={page >= totalPages}
                      onClick={() => updateFilter('page', String(page + 1))}
                      className="px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 inline-flex items-center gap-1"
                    >
                      Next <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
