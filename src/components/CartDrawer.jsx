import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { useI18n } from '../context/I18nContext.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { formatUZS } from './Icon.jsx';
import './CartDrawer.css';

export function CartDrawer({ open, onClose }) {
  const { t, lang } = useI18n();
  const navigate = useNavigate();
  const {
    cart,
    setCart,
    products,
    setProducts,
    addToCart,
  } = useStore();

  const items = cart
    .map(c => {
      const p = products.find(x => x.id === c.productId);
      return { ...c, product: p };
    })
    .filter(x => x.product);

  const total = items.reduce((s, x) => s + x.product.price * x.qty, 0);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="cart-backdrop"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          
          {/* Drawer Container */}
          <motion.div
            initial={{ x: 420 }}
            animate={{ x: 0 }}
            exit={{ x: 420 }}
            transition={{ type: 'spring', damping: 26, stiffness: 320 }}
            className="cart-drawer"
          >
            {/* Header */}
            <div className="cart-drawer__header">
              <div className="cart-drawer__title">{t.cart.title}</div>
              <button onClick={onClose} className="cart-drawer__close-btn">✕</button>
            </div>

            {/* Body */}
            <div className="cart-drawer__body">
              {items.length === 0 && (
                <div className="cart-drawer__empty">{t.cart.empty}</div>
              )}
              {items.map(it => (
                <div key={it.productId} className="cart-drawer__item">
                  <img src={it.product.image} className="cart-drawer__item-image" alt="" />
                  <div className="cart-drawer__item-info">
                    <div className="cart-drawer__item-name">{it.product.name[lang]}</div>
                    <div className="cart-drawer__item-price">{formatUZS(it.product.price)}</div>
                  </div>
                  <div className="cart-drawer__qty-controls">
                    <button
                      onClick={() => setCart(c => c.map(x => x.productId === it.productId ? { ...x, qty: Math.max(1, x.qty - 1) } : x))}
                      className="cart-drawer__qty-btn"
                    >–</button>
                    <span className="cart-drawer__qty-value">{it.qty}</span>
                    <button
                      onClick={() => addToCart(it.productId)}
                      className="cart-drawer__qty-btn"
                    >+</button>
                  </div>
                  <button
                    onClick={() => setCart(c => c.filter(x => x.productId !== it.productId))}
                    className="cart-drawer__remove-btn"
                  >{t.cart.remove}</button>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="cart-drawer__footer">
              <div className="cart-drawer__total-row">
                <span>{t.cart.total}</span>
                <span className="cart-drawer__total-value">{formatUZS(total)}</span>
              </div>
              <button
                onClick={() => { onClose(); navigate('/cart'); }}
                className="cart-drawer__checkout-btn"
              >
                {t.cart.checkout}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}