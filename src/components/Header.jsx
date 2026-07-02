import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { NAV_LINKS } from '../data';
import './Header.css';

export default function Header({ cartCount, wishCount }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      setMenuOpen(false);
    }
  };

  return (
    <header className="header">
      {/* Top strip */}
      <div className="header-top">
        <div className="container header-top-inner">
          <span>💳 Xazna nasiya — 0% foiz bilan</span>
          <div className="header-top-links">
            <Link to="/payment">💳 To'lov</Link>
            <Link to="/tracker">📦 Trek</Link>
            <Link to="/about">Biz haqimizda</Link>
            <Link to="/news">Yangiliklar</Link>
          </div>
        </div>
      </div>

      {/* Main row */}
      <div className="container header-main">
        <Link to="/" className="logo">
          <span className="logo-a">A</span>SAXIY
        </Link>

        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Tovarlarni qidirish..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-btn">🔍</button>
        </form>

        <button className="burger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={`header-actions ${menuOpen ? 'open' : ''}`}>
          <Link to="/compare" className="action-btn" onClick={() => setMenuOpen(false)}>
            <span className="action-icon">⇄</span>
            <span className="action-label">Taqqoslash</span>
          </Link>
          <Link to="/payment" className="action-btn" onClick={() => setMenuOpen(false)}>
            <span className="action-icon">💳</span>
            <span className="action-label">To'lov</span>
          </Link>
          <Link to="/tracker" className="action-btn" onClick={() => setMenuOpen(false)}>
            <span className="action-icon">📦</span>
            <span className="action-label">Trek</span>
          </Link>
          <Link to="/wishlist" className="action-btn" onClick={() => setMenuOpen(false)}>
            <span className="action-icon">♥</span>
            <span className="action-label">Sevimlilar</span>
            {wishCount > 0 && <span className="badge-count">{wishCount}</span>}
          </Link>
          <Link to="/cart" className="action-btn cart-action" onClick={() => setMenuOpen(false)}>
            <span className="action-icon">🛒</span>
            <span className="action-label">Savatcha</span>
            {cartCount > 0 && <span className="badge-count">{cartCount}</span>}
          </Link>
          <Link to="/login" className="action-btn" onClick={() => setMenuOpen(false)}>
            <span className="action-icon">👤</span>
            <span className="action-label">Kirish</span>
          </Link>
        </nav>
      </div>

      {/* Nav bar */}
      <nav className="header-nav">
        <div className="container nav-inner">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.slug}
              to={`/product/${l.slug}`}
              className={`nav-link ${l.hot ? 'nav-hot' : ''}`}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </nav>

      {menuOpen && (
        <div className="menu-overlay" onClick={() => setMenuOpen(false)} />
      )}
    </header>
  );
}
