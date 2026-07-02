import { Link } from 'react-router-dom';
import CategorySidebar from '../components/CategorySidebar';
import BannerSlider from '../components/BannerSlider';
import ProductCard from '../components/ProductCard';
import { PRODUCTS, CATEGORIES } from '../data';
import './HomePage.css';

const PROMO = [
  { icon: '🚚', title: 'Tez yetkazib berish', desc: '1-2 kun ichida' },
  { icon: '💳', title: "Bo'lib to'lash",       desc: '0% foiz bilan'  },
  { icon: '🔄', title: 'Qaytarish',             desc: '14 kun ichida'  },
  { icon: '🛡️', title: 'Kafolat',               desc: 'Rasmiy kafolat' },
];

export default function HomePage({ onAddToCart, onWishlist, wishlist }) {
  return (
    <div className="home-page">
      <div className="container home-layout">
        <CategorySidebar />

        <main className="home-main">
          <BannerSlider />

          {/* Promo strip */}
          <div className="promo-cards">
            {PROMO.map((p) => (
              <div key={p.title} className="promo-card">
                <span className="promo-icon">{p.icon}</span>
                <div>
                  <p className="promo-title">{p.title}</p>
                  <p className="promo-desc">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Top products */}
          <section className="products-section">
            <div className="section-header">
              <h2 className="section-title">🔥 Ommabop tovarlar</h2>
              <Link to="/product/top" className="section-more">Barchasi →</Link>
            </div>
            <div className="products-grid">
              {PRODUCTS.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onAddToCart={onAddToCart}
                  onWishlist={onWishlist}
                  wishlist={wishlist}
                />
              ))}
            </div>
          </section>

          {/* Category grid */}
          <section className="cat-grid-section">
            <h2 className="section-title">Barcha bo'limlar</h2>
            <div className="cat-grid">
              {CATEGORIES.map((c) => (
                <Link key={c.id} to={`/product/${c.slug}`} className="cat-grid-item">
                  <span className="cat-grid-icon">{c.icon}</span>
                  <span className="cat-grid-label">{c.label}</span>
                </Link>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
