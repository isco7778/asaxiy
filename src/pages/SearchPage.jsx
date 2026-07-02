import { Link, useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../data';

export default function SearchPage({ onAddToCart, onWishlist, wishlist }) {
  const loc = useLocation();
  const q   = new URLSearchParams(loc.search).get('q') || '';
  const results = PRODUCTS.filter((p) =>
    p.title.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="container" style={{ paddingTop: 20 }}>
      <div className="breadcrumb">
        <Link to="/">Bosh sahifa</Link> › Qidiruv
      </div>
      <h1 className="page-title">🔍 "{q}" bo'yicha natijalar</h1>
      <p style={{ color: 'var(--gray-500)', marginBottom: 24 }}>
        {results.length} ta mahsulot topildi
      </p>
      {results.length === 0 ? (
        <div className="empty-state">
          <p className="empty-icon">🤷</p>
          <p>"{q}" bo'yicha hech narsa topilmadi</p>
          <Link to="/" className="btn-primary">Bosh sahifaga qaytish</Link>
        </div>
      ) : (
        <div className="products-grid">
          {results.map((p) => (
            <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} onWishlist={onWishlist} wishlist={wishlist} />
          ))}
        </div>
      )}
    </div>
  );
}
