import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { PRODUCTS, CATEGORIES } from '../data';
import './ProductListPage.css';

export default function ProductListPage({ onAddToCart, onWishlist, wishlist }) {
  const { slug } = useParams();
  const cat = CATEGORIES.find((c) => slug && (c.slug === slug || slug.startsWith(c.slug)));
  const filtered = cat ? PRODUCTS.filter((p) => p.category === cat.id) : PRODUCTS;

  const [sort, setSort]       = useState('popular');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const sorted = [...filtered]
    .sort((a, b) => {
      if (sort === 'price-asc')  return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'rating')     return b.rating - a.rating;
      return b.reviews - a.reviews;
    })
    .filter((p) => {
      if (minPrice && p.price < parseInt(minPrice)) return false;
      if (maxPrice && p.price > parseInt(maxPrice)) return false;
      return true;
    });

  return (
    <div className="container product-list-page">
      <div className="breadcrumb">
        <Link to="/">Bosh sahifa</Link> ›{' '}
        {cat ? cat.label : 'Barcha tovarlar'}
      </div>

      <h1 className="page-title">{cat ? cat.label : 'Barcha tovarlar'}</h1>

      <div className="list-layout">
        {/* Filter sidebar */}
        <aside className="filter-panel">
          <h3 className="filter-title">Filtr</h3>

          <div className="filter-group">
            <label className="filter-label">Narx (so'm)</label>
            <input
              className="form-input"
              placeholder="Dan"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              type="number"
              min="0"
            />
            <input
              className="form-input"
              placeholder="Gacha"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              type="number"
              min="0"
            />
          </div>

          <div className="filter-group">
            <label className="filter-label">Bo'limlar</label>
            {CATEGORIES.map((c) => (
              <Link key={c.id} to={`/product/${c.slug}`} className="filter-cat-link">
                {c.icon} {c.label}
              </Link>
            ))}
          </div>
        </aside>

        {/* Products area */}
        <div className="list-main">
          <div className="sort-bar">
            <span className="sort-count">{sorted.length} ta mahsulot</span>
            <select
              className="sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="popular">Mashhurlik</option>
              <option value="price-asc">Narx (arzon)</option>
              <option value="price-desc">Narx (qimmat)</option>
              <option value="rating">Reyting</option>
            </select>
          </div>

          {sorted.length === 0 ? (
            <div className="empty-state">
              <p className="empty-icon">🔍</p>
              <p>Ushbu bo'limda mahsulotlar topilmadi</p>
              <Link to="/" className="btn-primary">Bosh sahifaga qaytish</Link>
            </div>
          ) : (
            <div className="products-grid">
              {sorted.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onAddToCart={onAddToCart}
                  onWishlist={onWishlist}
                  wishlist={wishlist}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
