// src/pages/WishlistPage.jsx
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../data';

export function WishlistPage({ wishlist, onWishlist, onAddToCart }) {
  const wished = PRODUCTS.filter((p) => wishlist.includes(p.id));
  return (
    <div className="container" style={{ paddingTop: 20 }}>
      <h1 className="page-title">♥ Sevimlilar ({wished.length})</h1>
      {wished.length === 0 ? (
        <div className="empty-state">
          <p className="empty-icon">💔</p>
          <p>Sevimlilarga hali hech narsa qo'shilmagan</p>
          <Link to="/" className="btn-primary">Xarid qilishni boshlash</Link>
        </div>
      ) : (
        <div className="products-grid">
          {wished.map((p) => (
            <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} onWishlist={onWishlist} wishlist={wishlist} />
          ))}
        </div>
      )}
    </div>
  );
}
