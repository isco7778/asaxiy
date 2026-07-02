import { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../data';
import './CartPage.css';

export default function CartPage({ cart, onRemove, onQtyChange }) {
  const [step,    setStep]  = useState('cart');
  const [ordered, setOrdered] = useState(false);
  const [form,    setForm]  = useState({ name: '', phone: '', address: '', payment: 'cash' });

  const total = cart.reduce((s, item) => s + item.price * item.qty, 0);

  const handleOrder = () => {
    if (form.name.trim() && form.phone.trim()) setOrdered(true);
  };

  if (ordered) {
    return (
      <div className="container order-success">
        <div className="success-box">
          <p className="success-icon">✅</p>
          <h2>Buyurtma qabul qilindi!</h2>
          <p>Tez orada siz bilan bog'lanamiz.</p>
          <Link to="/" className="btn-primary">Xaridlarni davom ettirish</Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container">
        <div className="empty-state">
          <p className="empty-icon">🛒</p>
          <p>Savatingiz bo'sh</p>
          <Link to="/" className="btn-primary">Xarid qilishni boshlash</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container cart-page">
      <h1 className="page-title">🛒 Savatcha ({cart.reduce((s, i) => s + i.qty, 0)} ta)</h1>

      <div className="cart-layout">
        {/* Left: items or checkout */}
        <div className="cart-items-col">
          {step === 'cart' ? (
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.title} className="cart-item-img" />
                  <div className="cart-item-info">
                    <Link to={`/item/${item.id}`} className="cart-item-title">{item.title}</Link>
                    <p className="cart-item-price">{formatPrice(item.price)}</p>
                  </div>
                  <div className="qty-row cart-qty">
                    <button className="qty-btn" onClick={() => onQtyChange(item.id, -1)}>−</button>
                    <span className="qty-val">{item.qty}</span>
                    <button className="qty-btn" onClick={() => onQtyChange(item.id, 1)}>+</button>
                  </div>
                  <span className="cart-item-subtotal">{formatPrice(item.price * item.qty)}</span>
                  <button className="remove-btn" onClick={() => onRemove(item.id)} aria-label="O'chirish">✕</button>
                </div>
              ))}
            </div>
          ) : (
            <div className="checkout-form-card">
              <h2 className="checkout-title">Yetkazib berish ma'lumotlari</h2>
              {[
                { label: 'Ism familiya',  key: 'name',    placeholder: 'Alisher Toshmatov',    type: 'text'  },
                { label: 'Telefon',       key: 'phone',   placeholder: '+998 90 123 45 67',    type: 'tel'   },
                { label: 'Manzil',        key: 'address', placeholder: 'Shahar, ko\'cha, uy',  type: 'text'  },
              ].map((f) => (
                <div key={f.key} className="form-group">
                  <label className="form-label">{f.label}</label>
                  <input
                    type={f.type}
                    className="form-input"
                    placeholder={f.placeholder}
                    value={form[f.key]}
                    onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                  />
                </div>
              ))}

              <div className="payment-section">
                <label className="form-label">To'lov usuli</label>
                <div className="payment-options">
                  {[
                    { val: 'cash',  label: '💵 Naqd pul'   },
                    { val: 'card',  label: '💳 Karta'       },
                    { val: 'click', label: '📱 Click'       },
                    { val: 'payme', label: '📱 Payme'       },
                  ].map((m) => (
                    <label key={m.val} className={`payment-option ${form.payment === m.val ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="payment"
                        value={m.val}
                        checked={form.payment === m.val}
                        onChange={(e) => setForm({ ...form, payment: e.target.value })}
                      />
                      {m.label}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: summary */}
        <div className="cart-summary">
          <h2 className="summary-title">Buyurtma</h2>
          {cart.map((item) => (
            <div key={item.id} className="summary-row">
              <span className="summary-item-name">{item.title.slice(0, 24)}… ×{item.qty}</span>
              <span>{formatPrice(item.price * item.qty)}</span>
            </div>
          ))}
          <div className="summary-row summary-delivery">
            <span>🚚 Yetkazib berish</span>
            <span className="free-delivery">Bepul</span>
          </div>
          <div className="summary-total">
            <span>Jami</span>
            <span>{formatPrice(total)}</span>
          </div>

          {step === 'cart' ? (
            <button className="btn-primary btn-block" onClick={() => setStep('checkout')}>
              Rasmiylashtirish →
            </button>
          ) : (
            <>
              <button
                className="btn-secondary btn-block"
                style={{ marginBottom: 10 }}
                onClick={() => setStep('cart')}
              >
                ← Savatga qaytish
              </button>
              <button
                className="btn-primary btn-block"
                onClick={handleOrder}
              >
                ✅ Buyurtma berish
              </button>
              {(!form.name || !form.phone) && (
                <p className="form-hint">Ism va telefon raqamingizni kiriting</p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
