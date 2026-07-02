import { useState, useRef, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import Header       from './components/Header';
import Footer       from './components/Footer';

import HomePage           from './pages/HomePage';
import ProductListPage    from './pages/ProductListPage';
import ProductDetailPage  from './pages/ProductDetailPage';
import CartPage           from './pages/CartPage';
import SearchPage         from './pages/SearchPage';
import { WishlistPage }   from './pages/WishlistPage';
import {
  AboutPage,
  PaymentPage,
  TrackerPage,
  LoginPage,
  ComparePage,
  NewsPage,
  NotFoundPage,
} from './pages/OtherPages';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

// Toast notification
function Toast({ msg }) {
  if (!msg) return null;
  return <div className="toast">{msg}</div>;
}

function AppRoutes() {
  const [cart,    setCart]    = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [compare,  setCompare]  = useState([]);
  const [toast,   setToast]   = useState('');
  const toastTimer = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2200);
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    showToast("✅ Savatga qo'shildi!");
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((i) => i.id !== id));

  const changeQty = (id, delta) => {
    setCart((prev) =>
      prev.map((i) => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i)
    );
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id)
        ? prev.filter((i) => i !== id)
        : [...prev, id]
    );
  };

  const toggleCompare = (id) => {
    setCompare((prev) =>
      prev.includes(id)
        ? prev.filter((i) => i !== id)
        : prev.length < 4 ? [...prev, id] : prev
    );
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const productProps = { onAddToCart: addToCart, onWishlist: toggleWishlist, wishlist };

  return (
    <div className="app-root">
      <Header cartCount={cartCount} wishCount={wishlist.length} />

      <main className="main-content">
        <ScrollToTop />
        <Routes>
          {/* Home */}
          <Route path="/" element={<HomePage {...productProps} />} />

          {/* Product list — category */}
          <Route path="/product/:slug/*" element={<ProductListPage {...productProps} />} />

          {/* Product detail */}
          <Route path="/item/:id" element={<ProductDetailPage {...productProps} />} />

          {/* Cart */}
          <Route
            path="/cart"
            element={<CartPage cart={cart} onRemove={removeFromCart} onQtyChange={changeQty} />}
          />

          {/* Wishlist */}
          <Route path="/wishlist" element={<WishlistPage wishlist={wishlist} onWishlist={toggleWishlist} onAddToCart={addToCart} />} />

          {/* Compare */}
          <Route path="/compare" element={<ComparePage compare={compare} />} />

          {/* Search */}
          <Route path="/search" element={<SearchPage {...productProps} />} />

          {/* Info pages */}
          <Route path="/about"   element={<AboutPage />}   />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/tracker" element={<TrackerPage />} />
          <Route path="/login"   element={<LoginPage />}   />
          <Route path="/news"    element={<NewsPage />}    />

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
      <Toast msg={toast} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
