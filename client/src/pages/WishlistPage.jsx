import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/api';

export default function WishlistPage() {
  const { user } = useAuth();
  const { wishlistItems, addToCart, toggleWishlist } = useStore();

  if (!user) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center bg-white rounded-3xl border border-slate-200 my-10">
        <Heart className="w-14 h-14 text-rose-400 mx-auto mb-3" />
        <h2 className="text-2xl font-extrabold mb-2">Your Wishlist</h2>
        <p className="text-sm text-slate-500 mb-6">Sign in to view and manage your saved favorites.</p>
        <Link to="/auth" className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-xl text-sm font-bold">
          Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-extrabold text-slate-900 mb-6">
        My Wishlist ({wishlistItems.length})
      </h1>

      {wishlistItems.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center">
          <Heart className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h2 className="text-lg font-bold text-slate-900 mb-1">No saved items yet</h2>
          <p className="text-sm text-slate-500 mb-5">Tap the heart icon on any product to save it for later.</p>
          <Link to="/" className="bg-blue-700 hover:bg-blue-800 text-white font-bold text-sm px-5 py-2.5 rounded-xl">
            Discover Deals
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {wishlistItems.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col">
              <Link to={`/product/${item.slug}`} className="aspect-[4/3] bg-slate-100 block">
                <img src={item.image_url} alt={item.title} className="w-full h-full object-cover" />
              </Link>
              <div className="p-4 flex-1 flex flex-col">
                <div className="text-[11px] font-bold text-indigo-600 uppercase">{item.brand}</div>
                <Link to={`/product/${item.slug}`} className="font-bold text-sm text-slate-900 line-clamp-2 mb-2">
                  {item.title}
                </Link>
                <div className="mt-auto space-y-3">
                  <div className="flex items-baseline gap-2">
                    <span className="font-extrabold text-base text-slate-900">{formatINR(item.price)}</span>
                    {item.mrp > item.price && (
                      <span className="text-xs text-slate-400 line-through">{formatINR(item.mrp)}</span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => addToCart(item.id, 1)}
                      className="flex-1 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" /> Move to Cart
                    </button>
                    <button
                      onClick={() => toggleWishlist(item.id)}
                      className="p-2 rounded-xl border border-slate-200 text-rose-500 hover:bg-rose-50"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
