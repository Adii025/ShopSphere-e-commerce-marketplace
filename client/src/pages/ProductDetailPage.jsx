import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Star,
  Heart,
  ShoppingCart,
  Zap,
  ShieldCheck,
  Truck,
  RotateCcw,
  CheckCircle2,
  ArrowLeft,
} from 'lucide-react';
import { apiRequest, formatINR } from '../utils/api';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart, toggleWishlist, wishlistIds, notify } = useStore();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [related, setRelated] = useState([]);
  const [activeImage, setActiveImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  const [revRating, setRevRating] = useState(5);
  const [revTitle, setRevTitle] = useState('');
  const [revComment, setRevComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    setLoading(true);
    apiRequest(`/products/${slug}`)
      .then((data) => {
        setProduct(data.product);
        setReviews(data.reviews || []);
        setRelated(data.related || []);
        setActiveImage(data.product.image_url);
      })
      .catch(() => {
        setProduct(null);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  const handleBuyNow = async () => {
    if (!user) {
      navigate('/auth');
      return;
    }
    const ok = await addToCart(product.id, quantity);
    if (ok) navigate('/checkout');
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/auth');
      return;
    }
    setSubmittingReview(true);
    try {
      const data = await apiRequest(`/products/${product.id}/reviews`, {
        method: 'POST',
        body: JSON.stringify({ rating: revRating, title: revTitle, comment: revComment }),
      });
      setReviews(data.reviews);
      setProduct((p) => ({ ...p, rating: data.rating, review_count: data.review_count }));
      setRevTitle('');
      setRevComment('');
      notify('Review submitted! Thank you.');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="h-96 bg-white rounded-2xl border border-slate-200 animate-pulse" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold mb-3">Product Not Found</h2>
        <Link to="/" className="text-indigo-600 font-semibold hover:underline">
          Return to Catalog
        </Link>
      </div>
    );
  }

  const allImages = [product.image_url, ...(product.gallery || [])].filter(Boolean);
  const isWishlisted = wishlistIds.has(product.id);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Products
      </Link>

      <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Images */}
        <div className="lg:col-span-5 space-y-3">
          <div className="aspect-square rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
            <img
              src={activeImage}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>
          {allImages.length > 1 && (
            <div className="flex gap-2">
              {allImages.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(img)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 ${
                    activeImage === img ? 'border-amber-500' : 'border-slate-200'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="lg:col-span-7 space-y-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1">
              <span>{product.brand}</span>
              <span className="text-slate-300">•</span>
              <span className="text-slate-500">{product.category_name}</span>
              <span className="text-slate-300">•</span>
              <span className="text-slate-400">SKU: {product.sku}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
              {product.title}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1 bg-emerald-600 text-white text-xs font-bold px-2.5 py-1 rounded-lg">
              {Number(product.rating).toFixed(1)} <Star className="w-3.5 h-3.5 fill-current" />
            </span>
            <span className="text-sm text-slate-600 font-medium">
              {product.review_count} verified ratings &amp; reviews
            </span>
            <span
              className={`ml-auto text-xs font-bold px-2.5 py-1 rounded-full ${
                product.stock > 5
                  ? 'bg-emerald-50 text-emerald-700'
                  : product.stock > 0
                  ? 'bg-amber-50 text-amber-700'
                  : 'bg-rose-50 text-rose-700'
              }`}
            >
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of Stock'}
            </span>
          </div>

          {/* Pricing Box */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-extrabold text-slate-900">
                {formatINR(product.price)}
              </span>
              {product.mrp > product.price && (
                <>
                  <span className="text-base text-slate-400 line-through">
                    {formatINR(product.mrp)}
                  </span>
                  <span className="text-sm font-bold text-rose-600">
                    ({product.discount_percent}% OFF)
                  </span>
                </>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Inclusive of all taxes (18% GST). Free express delivery on orders above ₹999.
            </p>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed">{product.description}</p>

          {/* Highlights */}
          {product.highlights?.length > 0 && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Key Highlights
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {product.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Quantity & Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden bg-white">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3.5 py-2.5 text-sm font-bold hover:bg-slate-100"
              >
                -
              </button>
              <span className="px-4 py-2.5 text-sm font-bold">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => Math.min(product.stock || 1, q + 1))}
                className="px-3.5 py-2.5 text-sm font-bold hover:bg-slate-100"
              >
                +
              </button>
            </div>

            <button
              onClick={() => addToCart(product.id, quantity)}
              disabled={product.stock === 0}
              className="flex-1 min-w-[160px] py-3 px-6 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-sm flex items-center justify-center gap-2 transition disabled:opacity-50 shadow-sm"
            >
              <ShoppingCart className="w-4 h-4" /> Add to Cart
            </button>

            <button
              onClick={handleBuyNow}
              disabled={product.stock === 0}
              className="flex-1 min-w-[160px] py-3 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition disabled:opacity-50 shadow-sm"
            >
              <Zap className="w-4 h-4" /> Buy Now
            </button>

            <button
              onClick={() => toggleWishlist(product.id)}
              className={`p-3 rounded-xl border transition ${
                isWishlisted
                  ? 'bg-rose-50 border-rose-200 text-rose-600'
                  : 'border-slate-300 text-slate-600 hover:bg-slate-50'
              }`}
              title="Add to Wishlist"
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-100 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-indigo-600" />
              <span>3–5 Day Pan-India Shipping</span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw className="w-4 h-4 text-indigo-600" />
              <span>7-Day Replacement / Refund</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-indigo-600" />
              <span>Razorpay Secured Checkout</span>
            </div>
          </div>
        </div>
      </div>

      {/* Technical Specs & Customer Reviews */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
        {/* Specs */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6">
          <h2 className="text-lg font-extrabold text-slate-900 mb-4">Technical Specifications</h2>
          <div className="divide-y divide-slate-100 text-sm">
            {Object.entries(product.specs || {}).map(([key, val]) => (
              <div key={key} className="py-2.5 flex justify-between gap-4">
                <span className="text-slate-500 font-medium">{key}</span>
                <span className="text-slate-900 font-semibold text-right">{String(val)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 space-y-6">
          <h2 className="text-lg font-extrabold text-slate-900">
            Customer Reviews ({reviews.length})
          </h2>

          {/* Write review */}
          <form onSubmit={handleReviewSubmit} className="bg-slate-50 rounded-2xl p-4 space-y-3 border border-slate-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700">Write a Review</span>
              <select
                value={revRating}
                onChange={(e) => setRevRating(Number(e.target.value))}
                className="text-xs border border-slate-300 rounded-lg px-2.5 py-1 bg-white font-semibold"
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n} ★ Rating
                  </option>
                ))}
              </select>
            </div>
            <input
              type="text"
              value={revTitle}
              onChange={(e) => setRevTitle(e.target.value)}
              placeholder="Review headline (optional)"
              className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl"
            />
            <textarea
              required
              rows={2}
              value={revComment}
              onChange={(e) => setRevComment(e.target.value)}
              placeholder="Share your experience with this product..."
              className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl"
            />
            <button
              type="submit"
              disabled={submittingReview}
              className="bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-blue-800"
            >
              {submittingReview ? 'Submitting...' : 'Post Review'}
            </button>
          </form>

          <div className="space-y-4">
            {reviews.length === 0 ? (
              <p className="text-sm text-slate-500">No reviews yet. Be the first to review!</p>
            ) : (
              reviews.map((r) => (
                <div key={r.id} className="border-b border-slate-100 pb-4 last:border-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-emerald-600 text-white text-[11px] font-bold px-2 py-0.5 rounded">
                      {r.rating} ★
                    </span>
                    <span className="font-bold text-sm text-slate-900">{r.title || 'Verified Review'}</span>
                  </div>
                  <p className="text-sm text-slate-700 mb-1">{r.comment}</p>
                  <div className="text-xs text-slate-400">
                    By {r.user_name} • {new Date(r.created_at).toLocaleDateString('en-IN')}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-extrabold text-slate-900 mb-5">Similar Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
