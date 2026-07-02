import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data';
import './CategorySidebar.css';

export default function CategorySidebar({ activeSlug }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button className="cat-toggle-btn" onClick={() => setOpen(true)}>
        ☰ Bo'limlar
      </button>

      {open && (
        <div className="sidebar-overlay" onClick={() => setOpen(false)} />
      )}

      <aside className={`category-sidebar ${open ? 'open' : ''}`}>
        <div className="sidebar-header">
          <span>Bo'limlar</span>
          <button className="close-sidebar" onClick={() => setOpen(false)}>✕</button>
        </div>
        <ul>
          {CATEGORIES.map((cat) => (
            <li key={cat.id}>
              <Link
                to={`/product/${cat.slug}`}
                className={`cat-item ${activeSlug === cat.slug ? 'active' : ''}`}
                onClick={() => setOpen(false)}
              >
                <span className="cat-icon">{cat.icon}</span>
                <span className="cat-name">{cat.label}</span>
                <span className="cat-arrow">›</span>
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
}
