import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BANNERS } from '../data';
import './BannerSlider.css';

export default function BannerSlider() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % BANNERS.length), 4500);
    return () => clearInterval(t);
  }, []);

  const prev = () => setIdx((idx - 1 + BANNERS.length) % BANNERS.length);
  const next = () => setIdx((idx + 1) % BANNERS.length);
  const b = BANNERS[idx];

  return (
    <div className="banner-slider" style={{ background: b.bg }}>
      <div className="banner-content">
        <div className="banner-text">
          <p className="banner-sub">{b.subtitle}</p>
          <h2 className="banner-title">{b.title}</h2>
          <Link to={b.link} className="banner-cta" style={{ background: b.accent }}>
            {b.cta} →
          </Link>
        </div>
        <img src={b.img} alt={b.title} className="banner-img" />
      </div>

      <button className="slider-arrow prev" onClick={prev} aria-label="Oldingi">‹</button>
      <button className="slider-arrow next" onClick={next} aria-label="Keyingi">›</button>

      <div className="banner-dots">
        {BANNERS.map((_, i) => (
          <button
            key={i}
            className={`dot ${i === idx ? 'active' : ''}`}
            onClick={() => setIdx(i)}
            aria-label={`Slayd ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
