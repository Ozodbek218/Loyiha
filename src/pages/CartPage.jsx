import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useI18n } from '../context/I18nContext.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { formatUZS } from '../components/Icon.jsx';
import { sendOrderToTelegram } from '../services/telegram.js';
import './CartPage.css';

export function CartPage() {
  const { t, lang } = useI18n();
  const { cart, setCart, products, addToCart, placeOrder } = useStore();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', phone: '', address: '', note: '' });

  const items = cart
    .map(c => {
      const p = products.find(x => x.id === c.productId);
      return { ...c, product: p };
    })
    .filter(x => x.product);

  const total = items.reduce((s, x) => s + x.product.price * x.qty, 0);

  const handleCheckout = () => {
    if (!form.name.trim()) { toast.error(t.cart_page.req_name); return; }
    if (!form.phone.trim()) { toast.error(t.cart_page.req_phone); return; }
    if (!form.address.trim()) { toast.error(t.cart_page.req_address); return; }

    const orderId = `ED-${Date.now()}`;
    placeOrder({ ...form, id: orderId }, cart, total);

    sendOrderToTelegram({
      orderId,
      customer: form.name,
      phone: form.phone,
      address: form.address,
      note: form.note,
      items: items.map(x => ({
        name: x.product.name[lang],
        qty: x.qty,
        price: formatUZS(x.product.price * x.qty),
      })),
      total: formatUZS(total),
    });
  };

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-page__container">
          <h1 className="cart-page__title">{t.cart.title}</h1>
          <div className="cart-page__empty">{t.cart.empty}</div>
          <button onClick={() => navigate('/products')} className="cart-page__shop-btn">
            {t.cart_page.continue}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-page__container">
        <h1 className="cart-page__title">{t.cart.title}</h1>

        <div className="cart-page__grid">
          {/* Left: items + form */}
          <div className="cart-page__left">
            <div className="cart-page__items">
              {items.map(it => (
                <div key={it.productId} className="cart-page__item">
                  <img src={it.product.image} className="cart-page__item-img" alt="" />
                  <div className="cart-page__item-info">
                    <div className="cart-page__item-name">{it.product.name[lang]}</div>
                    <div className="cart-page__item-price">{formatUZS(it.product.price)}</div>
                  </div>
                  <div className="cart-page__qty">
                    <button
                      onClick={() => setCart(c => c.map(x => x.productId === it.productId ? { ...x, qty: Math.max(1, x.qty - 1) } : x))}
                      className="cart-page__qty-btn"
                    >–</button>
                    <span className="cart-page__qty-val">{it.qty}</span>
                    <button
                      onClick={() => addToCart(it.productId)}
                      className="cart-page__qty-btn"
                    >+</button>
                  </div>
                  <div className="cart-page__item-subtotal">{formatUZS(it.product.price * it.qty)}</div>
                  <button
                    onClick={() => setCart(c => c.filter(x => x.productId !== it.productId))}
                    className="cart-page__remove"
                  >{t.cart.remove}</button>
                </div>
              ))}
            </div>

            {/* Checkout form */}
            <div className="cart-page__form">
              <h3 className="cart-page__form-title">{t.cart_page.form_title}</h3>
              <div className="cart-page__form-grid">
                <div className="cart-page__field">
                  <label>{t.cart_page.f_name}</label>
                  <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder={t.cart_page.f_name_ph} />
                </div>
                <div className="cart-page__field">
                  <label>{t.cart_page.f_phone}</label>
                  <input type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder={t.cart_page.f_phone_ph} />
                </div>
                <div className="cart-page__field cart-page__field--full">
                  <label>{t.cart_page.f_address}</label>
                  <input type="text" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} placeholder={t.cart_page.f_address_ph} />
                </div>
                <div className="cart-page__field cart-page__field--full">
                  <label>{t.cart_page.f_note}</label>
                  <textarea value={form.note} onChange={e => setForm({ ...form, note: e.target.value })} placeholder={t.cart_page.f_note_ph} rows={3} />
                </div>
              </div>
            </div>
          </div>

          {/* Summary Sidebar */}
          <div className="cart-page__summary">
            <div className="cart-page__summary-row">
              <span>{t.cart_page.items_count}</span>
              <span>{items.reduce((s, x) => s + x.qty, 0)} {t.cart_page.pcs}</span>
            </div>
            <div className="cart-page__summary-divider" />
            <div className="cart-page__summary-row cart-page__summary-total">
              <span>{t.cart.total}</span>
              <span>{formatUZS(total)}</span>
            </div>
            <button onClick={handleCheckout} className="cart-page__checkout-btn">
              {t.cart.checkout}
            </button>
            <button onClick={() => navigate('/products')} className="cart-page__continue-btn">
              {t.cart_page.continue}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
