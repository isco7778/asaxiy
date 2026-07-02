import { useState } from 'react';
import { Link } from 'react-router-dom';
import StarRating from './StarRating';
import { formatPrice } from '../data';
import './ProductCard.css';

export default function ProductCard({ product, onAddToCart, onWishlist, wishlist }) {
  const isWished = wishlist.includes(product.id);
  const [added, setAdded] = useState(false);

  const handleCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setAdded(true);
    onAddToCart(product);
    setTimeout(() => setAdded(false), 1200);
  };

  const handleWish = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onWishlist(product.id);
  };

  return (
    <Link to={`/item/${product.id}`} className="product-card-link">
      <div className="product-card">
        {product.discount > 0 && (
          <span className="badge badge-discount">-{product.discount}%</span>
        )}
        {product.badge && (
          <span className="badge badge-label">{product.badge}</span>
        )}
        <button
          className={`wish-btn ${isWished ? 'wished' : ''}`}
          onClick={handleWish}
          title="Sevimlilarga qo'shish"
        >
          {isWished ? '♥' : '♡'}
        </button>

        <div className="product-img-wrap">
          <img src={product.image} alt={product.title} loading="lazy" />
        </div>

        <div className="product-info">
          <StarRating rating={product.rating} count={product.reviews} />
          <p className="product-title">{product.title}</p>
          <div className="product-price-row">
            <span className="product-price">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="product-old-price">{formatPrice(product.oldPrice)}</span>
            )}
          </div>
          <p className="product-monthly">{product.monthly}</p>
          <button
            className={`add-cart-btn ${added ? 'added' : ''}`}
            onClick={handleCart}
          >
            {added ? '✓ Qo\'shildi' : 'Savatga qo\'shish'}
          </button>
        </div>
      </div>
    </Link>
  );
}
