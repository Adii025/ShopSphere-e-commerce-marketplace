import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star, Check } from 'lucide-react';
import { formatINR } from '../utils/api';
import { useStore } from '../context/StoreContext';

const FALLBACK_IMG =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%23f1f5f9"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%2364748b" font-family="Arial,sans-serif" font-size="18" font-weight="bold">ShopSphere Product</text></svg>';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlistIds, cart } = useStore();
  const isWishlisted = wishlistIds.has(product.id);
  const inCart = cart.items?.find((i) => i.product_id === product.id);

  return (
    <div className="group bg-white rounded-2xl border border-slate-200 hover:border-blue-500 hover:shadow-lg transition-all duration-200 flex flex-col overflow-hidden">
      {/* Image */}
      <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={product.image_url || FALLBACK_IMG}
            alt={product.title}
            onError={(e) => {
              e.currentTarget.src = FALLBACK_IMG;
            }}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        </Link>

        {product.discount_percent > 0 && (
          <span className="absolute top-3 left-3 bg-emerald-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm">
            {product.discount_percent}% OFF
          </span>
        )}

        {product.stock === 0 && (
          <span className="absolute bottom-3 left-3 bg-rose-600 text-white text-[11px] font-semibold px-2.5 py-1 rounded-md">
            Out of Stock
          </span>
        )}

        <button
          onClick={() => toggleWishlist(product.id)}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center shadow-sm border transition ${
            isWishlisted
              ? 'bg-rose-500 border-rose-500 text-white'
              : 'bg-white/95 border-slate-200 text-slate-500 hover:text-rose-500'
          }`}
          aria-label="Toggle wishlist"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Info */}
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1 gap-2">
          <span className="font-bold uppercase tracking-wide text-blue-700 truncate">
            {product.brand}
          </span>
          <span className="truncate text-slate-500">{product.category_name}</span>
        </div>

        <Link
          to={`/product/${product.slug}`}
          className="text-sm font-bold text-slate-900 hover:text-blue-700 line-clamp-2 leading-snug mb-2"
        >
          {product.title}
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <span className="inline-flex items-center gap-1 bg-emerald-600 text-white text-[11px] font-bold px-1.5 py-0.5 rounded">
            {Number(product.rating || 4.5).toFixed(1)}
            <Star className="w-3 h-3 fill-current" />
          </span>
          <span className="text-xs text-slate-500">({product.review_count || 0} reviews)</span>
        </div>

        <div className="mt-auto">
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-lg font-extrabold text-slate-900">
              {formatINR(product.price)}
            </span>
            {product.mrp > product.price && (
              <span className="text-xs text-slate-400 line-through">
                {formatINR(product.mrp)}
              </span>
            )}
          </div>

          <button
            onClick={() => addToCart(product.id, 1)}
            disabled={product.stock === 0}
            className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition ${
              product.stock === 0
                ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                : inCart
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'
            }`}
          >
            {inCart ? (
              <>
                <Check className="w-4 h-4" /> Added ({inCart.quantity} in Cart)
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" /> Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
