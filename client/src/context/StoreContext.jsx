import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { apiRequest } from '../utils/api';
import { useAuth } from './AuthContext';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const { user } = useAuth();
  const [cart, setCart] = useState({
    items: [],
    summary: {
      itemCount: 0,
      grossTotal: 0,
      taxableSubtotal: 0,
      gstAmount: 0,
      shippingFee: 0,
      totalAmount: 0,
      totalSavings: 0,
    },
  });
  const [wishlistItems, setWishlistItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [toasts, setToasts] = useState([]);

  const notify = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  const loadCategories = useCallback(async () => {
    try {
      const data = await apiRequest('/categories');
      setCategories(data.categories || []);
    } catch {
      // ignore
    }
  }, []);

  const refreshCart = useCallback(async () => {
    if (!user) {
      setCart({
        items: [],
        summary: {
          itemCount: 0,
          grossTotal: 0,
          taxableSubtotal: 0,
          gstAmount: 0,
          shippingFee: 0,
          totalAmount: 0,
          totalSavings: 0,
        },
      });
      return;
    }
    try {
      const data = await apiRequest('/cart');
      setCart(data);
    } catch {
      // ignore
    }
  }, [user]);

  const refreshWishlist = useCallback(async () => {
    if (!user) {
      setWishlistItems([]);
      return;
    }
    try {
      const data = await apiRequest('/wishlist');
      setWishlistItems(data.items || []);
    } catch {
      // ignore
    }
  }, [user]);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  useEffect(() => {
    refreshCart();
    refreshWishlist();
  }, [refreshCart, refreshWishlist]);

  const addToCart = async (productId, quantity = 1) => {
    if (!user) {
      notify('Please sign in to add items to your cart.', 'info');
      return false;
    }
    try {
      const data = await apiRequest('/cart', {
        method: 'POST',
        body: JSON.stringify({ productId, quantity }),
      });
      setCart(data);
      notify('Added to cart!');
      return true;
    } catch (err) {
      notify(err.message, 'error');
      return false;
    }
  };

  const updateCartQty = async (productId, quantity) => {
    try {
      const data = await apiRequest(`/cart/${productId}`, {
        method: 'PUT',
        body: JSON.stringify({ quantity }),
      });
      setCart(data);
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const data = await apiRequest(`/cart/${productId}`, { method: 'DELETE' });
      setCart(data);
      notify('Item removed from cart.', 'info');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const toggleWishlist = async (productId) => {
    if (!user) {
      notify('Please sign in to save items to your wishlist.', 'info');
      return;
    }
    try {
      const data = await apiRequest(`/wishlist/${productId}`, { method: 'POST' });
      await refreshWishlist();
      notify(data.wishlisted ? 'Saved to wishlist!' : 'Removed from wishlist.', 'info');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const wishlistIds = new Set(wishlistItems.map((i) => i.id));

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlistItems,
        wishlistIds,
        categories,
        loadCategories,
        refreshCart,
        refreshWishlist,
        addToCart,
        updateCartQty,
        removeFromCart,
        toggleWishlist,
        notify,
      }}
    >
      {children}
      {/* Toast Notification Stack */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`px-4 py-3 rounded-xl shadow-lg text-sm font-medium text-white flex items-center gap-2 transition-all ${
              t.type === 'error'
                ? 'bg-rose-600'
                : t.type === 'info'
                ? 'bg-slate-800'
                : 'bg-emerald-600'
            }`}
          >
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}
