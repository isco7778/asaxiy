import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS, formatPrice } from '../data';
import './OtherPages.css';

/* ── ABOUT ── */
export function AboutPage() {
  return (
    <div className="container other-page">
      <h1 className="page-title">Biz haqimizda</h1>
      <div className="info-grid">
        {[
          { icon: '🏪', title: 'Asaxiy.uz',          desc: "O'zbekistonning yetakchi internet-do'koni. 2018-yildan buyon mijozlarimizga xizmat ko'rsatib kelmoqdamiz." },
          { icon: '📦', title: '1 000 000+',          desc: 'Muvaffaqiyatli yetkazib berishlar soni' },
          { icon: '🌍', title: "Butun O'zbekiston",   desc: 'Barcha viloyatlarga yetkazib berish xizmati mavjud' },
          { icon: '⭐', title: '4.8 reyting',         desc: "Mijozlarimizning o'rtacha bahosi 1 milliondan ortiq sharh asosida" },
          { icon: '🤝', title: '500+ brend',           desc: "Ishonchli brendlar bilan hamkorlik" },
          { icon: '📞', title: '24/7 support',        desc: "Qo'llab-quvvatlash xizmati har doim siz bilan" },
        ].map((c) => (
          <div key={c.title} className="info-card">
            <span className="info-icon">{c.icon}</span>
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── PAYMENT ── */
export function PaymentPage() {
  return (
    <div className="container other-page">
      <h1 className="page-title">💳 To'lov usullari</h1>
      <div className="info-grid">
        {[
          { icon: '💵', title: 'Naqd pul',       desc: 'Yetkazib berganda naqd pul to\'lash' },
          { icon: '💳', title: 'Karta orqali',    desc: 'Visa, MasterCard, Uzcard, Humo' },
          { icon: '📱', title: 'Click / Payme',   desc: 'Mobil to\'lov tizimlari orqali' },
          { icon: '🏦', title: "Bo'lib to'lash",  desc: '0% foiz bilan 3-24 oy' },
        ].map((p) => (
          <div key={p.title} className="info-card">
            <span className="info-icon">{p.icon}</span>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── TRACKER ── */
export function TrackerPage() {
  const [orderId, setOrderId] = useState('');
  const [status,  setStatus]  = useState(null);

  const check = () => {
    if (orderId.trim()) {
      setStatus({ id: orderId, step: 1, steps: ['Qabul qilindi', 'Tayyorlanmoqda', "Yo'lda", 'Yetkazildi'] });
    }
  };

  return (
    <div className="container other-page">
      <h1 className="page-title">📦 Buyurtmani kuzatish</h1>

      <div className="tracker-form">
        <input
          className="form-input"
          placeholder="Buyurtma raqamini kiriting (masalan: 123456)"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && check()}
        />
        <button className="btn-primary" style={{ marginTop: 10, width: '100%' }} onClick={check}>
          Tekshirish
        </button>
      </div>

      {status && (
        <div className="tracker-status">
          <h3>Buyurtma #{status.id}</h3>
          <div className="tracker-steps">
            {status.steps.map((s, i) => (
              <div key={s} className={`tracker-step ${i <= status.step ? 'done' : ''}`}>
                <div className="step-circle">{i < status.step ? '✓' : i === status.step ? '●' : ''}</div>
                <p className="step-label">{s}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ── LOGIN ── */
export function LoginPage() {
  const [tab, setTab] = useState('login');
  return (
    <div className="container auth-wrapper">
      <div className="auth-card">
        <h1 className="page-title" style={{ marginBottom: 20 }}>
          {tab === 'login' ? '👤 Kirish' : "📝 Ro'yxatdan o'tish"}
        </h1>

        <div className="auth-tabs">
          <button className={`tab-btn ${tab === 'login' ? 'active' : ''}`} onClick={() => setTab('login')}>Kirish</button>
          <button className={`tab-btn ${tab === 'reg'   ? 'active' : ''}`} onClick={() => setTab('reg')}>Ro'yxat</button>
        </div>

        {[
          ...(tab === 'reg' ? [{ label: 'Ism familiya', key: 'name',  placeholder: 'Alisher Toshmatov',    type: 'text'     }] : []),
          {                   label: 'Telefon raqam',   key: 'phone', placeholder: '+998 90 123 45 67',   type: 'tel'      },
          {                   label: 'Parol',            key: 'pwd',   placeholder: '••••••••',             type: 'password' },
        ].map((f) => (
          <div key={f.key} className="form-group">
            <label className="form-label">{f.label}</label>
            <input type={f.type} className="form-input" placeholder={f.placeholder} />
          </div>
        ))}

        <button className="btn-primary btn-block" style={{ marginTop: 4 }}>
          {tab === 'login' ? 'Kirish' : "Ro'yxatdan o'tish"}
        </button>

        <p className="auth-switch">
          {tab === 'login' ? (
            <>Akkaunt yo'qmi? <button onClick={() => setTab('reg')} className="link-btn">Ro'yxatdan o'tish</button></>
          ) : (
            <>Akkount bormi? <button onClick={() => setTab('login')} className="link-btn">Kirish</button></>
          )}
        </p>
      </div>
    </div>
  );
}

/* ── COMPARE ── */
export function ComparePage({ compare }) {
  const products = PRODUCTS.filter((p) => compare.includes(p.id));
  return (
    <div className="container other-page">
      <h1 className="page-title">⇄ Taqqoslash</h1>
      {products.length < 2 ? (
        <div className="empty-state">
          <p className="empty-icon">⇄</p>
          <p>Taqqoslash uchun mahsulot sahifasidagi "Taqqoslash" tugmasini bosing (kamida 2 ta)</p>
          <Link to="/" className="btn-primary">Mahsulotlarni ko'rish</Link>
        </div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table className="compare-table">
            <thead>
              <tr>
                <th>Xususiyat</th>
                {products.map((p) => (
                  <th key={p.id}>
                    <img src={p.image} alt={p.title} style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8, display: 'block', margin: '0 auto 8px' }} />
                    <span style={{ fontSize: 12 }}>{p.title.slice(0, 28)}…</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ['Narx',          (p) => formatPrice(p.price)],
                ['Reyting',       (p) => '★'.repeat(p.rating)],
                ['Sharhlar',      (p) => `${p.reviews} ta`],
                ['Chegirma',      (p) => (p.discount ? `-${p.discount}%` : '—')],
              ].map(([label, fn]) => (
                <tr key={label}>
                  <td className="spec-key">{label}</td>
                  {products.map((p) => <td key={p.id} className="spec-val">{fn(p)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/* ── NEWS ── */
export function NewsPage() {
  const NEWS = [
    { id: 1, date: '15 Iyun 2024', title: "Yangi smartfonlar katalogi yangilandi",   img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=250&fit=crop', excerpt: "Samsung, Apple va Honor brendlarining eng yangi modellari do'konimizda paydo bo'ldi." },
    { id: 2, date: '10 Iyun 2024', title: "Yozgi mavsumiy chegirmalar boshlandi",     img: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&h=250&fit=crop', excerpt: "Konditsionerlar va boshqa mavsumiy tovarlarga 20% chegirma!" },
    { id: 3, date: '5 Iyun 2024',  title: "Asaxiy Books — 1000 dan ortiq yangi kitob", img: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=250&fit=crop', excerpt: "Yangi nashrlar va bestseller ro'yxatini ko'rish uchun kiring." },
  ];
  return (
    <div className="container other-page">
      <h1 className="page-title">📰 Yangiliklar</h1>
      <div className="news-grid">
        {NEWS.map((n) => (
          <div key={n.id} className="news-card">
            <img src={n.img} alt={n.title} className="news-img" />
            <div className="news-body">
              <p className="news-date">{n.date}</p>
              <h3 className="news-title">{n.title}</h3>
              <p className="news-excerpt">{n.excerpt}</p>
              <button className="btn-primary" style={{ marginTop: 12 }}>Batafsil</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── 404 ── */
export function NotFoundPage() {
  return (
    <div className="container not-found-page">
      <p className="nf-code">404</p>
      <h2>Sahifa topilmadi</h2>
      <p>Siz qidirgan sahifa mavjud emas yoki o'chirilgan.</p>
      <Link to="/" className="btn-primary">Bosh sahifaga qaytish</Link>
    </div>
  );
}
