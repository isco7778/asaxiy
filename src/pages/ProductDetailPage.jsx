import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import StarRating from '../components/StarRating';
import ProductCard from '../components/ProductCard';
import { PRODUCTS, CATEGORIES, formatPrice } from '../data';
import './ProductDetailPage.css';

const REVIEWS = [
  { name: 'Alisher T.',  stars: 5, text: "Ajoyib mahsulot, tez yetkazib berildi! Juda mamnunman." },
  { name: 'Malika S.',   stars: 4, text: "Sifati yaxshi, narxi ham maqul. Tavsiya qilaman." },
  { name: 'Bobur K.',    stars: 5, text: "Ikkinchi marta xarid qildim, har doim sifatli." },
];

export default function ProductDetailPage({ onAddToCart, onWishlist, wishlist }) {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === parseInt(id));
  const [qty,  setQty]  = useState(1);
  const [tab,  setTab]  = useState('description');

  if (!product) {
    return (
      <div className="container not-found">
        <p>😕</p>
        <h2>Mahsulot topilmadi</h2>
        <Link to="/" className="btn-primary">Bosh sahifaga qaytish</Link>
      </div>
    );
  }

  const isWished   = wishlist.includes(product.id);
  const relatedCat = CATEGORIES.find((c) => c.id === product.category);
  const related    = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const addAll = () => {
    for (let i = 0; i < qty; i++) onAddToCart(product);
  };

  return (
    <div className="container product-detail">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <Link to="/">Bosh sahifa</Link> ›{' '}
        {relatedCat && (
          <><Link to={`/product/${relatedCat.slug}`}>{relatedCat.label}</Link> › </>
        )}
        {product.title.slice(0, 40)}…
      </div>

      {/* Main info */}
      <div className="detail-layout">
        <div className="detail-img-col">
          <img src={product.image} alt={product.title} className="detail-img" />
        </div>

        <div className="detail-info-col">
          <h1 className="detail-title">{product.title}</h1>
          <StarRating rating={product.rating} count={product.reviews} />

          <div className="detail-price-row">
            <span className="detail-price">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <>
                <span className="detail-old-price">{formatPrice(product.oldPrice)}</span>
                <span className="detail-discount-badge">-{product.discount}%</span>
              </>
            )}
          </div>
          <p className="detail-monthly">📅 {product.monthly}</p>

          <div className="qty-row">
            <button className="qty-btn" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
            <span className="qty-val">{qty}</span>
            <button className="qty-btn" onClick={() => setQty(qty + 1)}>+</button>
          </div>

          <div className="detail-actions">
            <button className="btn-primary btn-large" onClick={addAll}>
              🛒 Savatga qo'shish
            </button>
            <button
              className={`btn-wish ${isWished ? 'wished' : ''}`}
              onClick={() => onWishlist(product.id)}
            >
              {isWished ? '♥ Sevimlilar' : '♡ Sevimlilar'}
            </button>
          </div>

          <div className="detail-features">
            {[
              ['🚚', 'Yetkazib berish', '1-2 ish kuni'],
              ['💳', "Bo'lib to'lash", '0% foiz bilan'],
              ['🛡️', 'Kafolat', '12 oy'],
              ['🔄', 'Qaytarish', '14 kun'],
            ].map(([icon, label, val]) => (
              <div key={label} className="feature-row">
                <span>{icon} {label}</span>
                <span className="feature-val">{val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="detail-tabs">
        {['description', 'specs', 'reviews'].map((t) => (
          <button
            key={t}
            className={`tab-btn ${tab === t ? 'active' : ''}`}
            onClick={() => setTab(t)}
          >
            {{ description: 'Tavsif', specs: 'Xususiyatlar', reviews: 'Sharhlar' }[t]}
          </button>
        ))}
      </div>

      <div className="tab-content">
        {tab === 'description' && (
          <p className="tab-desc">
            <strong>{product.title}</strong> — yuqori sifatli mahsulot bo'lib, zamonaviy texnologiyalar asosida ishlab chiqilgan.
            Uzoq xizmat muddati va ishonchlilik bilan ajralib turadi. Rasmiy kafolat bilan ta'minlangan.
            O'zbekiston bo'ylab tez yetkazib berish xizmati mavjud.
          </p>
        )}
        {tab === 'specs' && (
          <table className="specs-table">
            <tbody>
              {[
                ['Brend',         'Yetakchi brend'],
                ['Model',         product.title.split(' ').slice(0, 3).join(' ')],
                ['Narx',          formatPrice(product.price)],
                ['Reyting',       `${product.rating} / 5`],
                ['Sharhlar soni', `${product.reviews} ta`],
                ['Chegirma',      product.discount ? `-${product.discount}%` : 'Yo\'q'],
                ['Kafolat',       '12 oy'],
              ].map(([k, v]) => (
                <tr key={k}>
                  <td className="spec-key">{k}</td>
                  <td className="spec-val">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {tab === 'reviews' && (
          <div className="reviews-list">
            {REVIEWS.map((r, i) => (
              <div key={i} className="review-item">
                <div className="review-header">
                  <span className="reviewer-name">{r.name}</span>
                  <StarRating rating={r.stars} />
                </div>
                <p className="review-text">{r.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Related */}
      <section className="related-section">
        <div className="section-header">
          <h2 className="section-title">O'xshash mahsulotlar</h2>
        </div>
        <div className="products-grid">
          {related.map((p) => (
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
    </div>
  );
}
