import { Link } from 'react-router-dom';
import { FOOTER_LINKS } from '../data';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">
            <span style={{ color: '#e63946' }}>A</span>SAXIY
          </span>
          <p className="footer-desc">
            O'zbekistonning eng yirik internet-do'koni. Toshkent va butun O'zbekiston bo'ylab yetkazib berish.
          </p>
          <div className="footer-social">
            <a href="https://instagram.com/asaxiy.uz" target="_blank" rel="noreferrer" className="social-link">📷</a>
            <a href="https://t.me/asaxiyuz"           target="_blank" rel="noreferrer" className="social-link">✈️</a>
            <a href="https://facebook.com/asaxiyuz"   target="_blank" rel="noreferrer" className="social-link">👍</a>
          </div>
          <p className="footer-phone">☎ 1298</p>
        </div>

        {FOOTER_LINKS.map((col) => (
          <div key={col.title} className="footer-col">
            <h4 className="footer-col-title">{col.title}</h4>
            <ul>
              {col.links.map((l) => (
                <li key={l}>
                  <Link to="#" className="footer-link">{l}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© 2024 Asaxiy.uz — Barcha huquqlar himoyalangan</p>
          <p>Barcha narxlar so'mda</p>
        </div>
      </div>
    </footer>
  );
}
