import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { useI18n } from '../context/I18nContext.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { formatUZS } from './Icon.jsx';
import './CartDrawer.css';

export function CartDrawer({ open, onClose }) {
  const { t, lang } = useI18n();
  const { cart, setCart, products, addToCart } = useStore();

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
          <motion.div
            className="fixed inset-0 bg-black/45 z-60"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            initial={{ x: 420 }}
            animate={{ x: 0 }}
            exit={{ x: 420 }}
            transition={{ type: 'spring', damping: 26, stiffness: 320 }}
            className="fixed right-0 top-0 h-full w-[400px] max-w-[92vw] bg-[#FCFAF7] dark:bg-zinc-950 border-l border-[#d6d6c7] dark:border-zinc-800 z-61 flex flex-col"
          >
            <div className="px-6 pt-6 pb-4 border-b border-[#eadfd2] dark:border-zinc-800 flex items-center justify-between">
              <div className="text-xl font-display">{t.cart.title}</div>
              <button onClick={onClose} className="text-zinc-500">✕</button>
            </div>

            <div className="flex-1 overflow-auto px-5 py-4 space-y-4">
              {items.length === 0 && (
                <div className="text-zinc-500 pt-10 text-center">{t.cart.empty}</div>
              )}
              {items.map(it => (
                <div key={it.productId} className="flex gap-3 items-center">
                  <img src={it.product.image} className="w-16 h-16 rounded-lg object-cover bg-[#efe7dc]" alt="" />
                  <div className="flex-1">
                    <div className="text-[14.3px] font-medium">{it.product.name[lang]}</div>
                    <div className="text-[13px] text-zinc-500">{formatUZS(it.product.price)}</div>
                  </div>
                  <div className="flex items-center gap-1 text-sm">
                    <button
                      onClick={() => setCart(c => c.map(x => x.productId === it.productId ? { ...x, qty: Math.max(1, x.qty - 1) } : x))}
                      className="w-7 h-7 rounded-full bg-[#f0e6da] dark:bg-zinc-900"
                    >–</button>
                    <span className="w-7 text-center">{it.qty}</span>
                    <button
                      onClick={() => addToCart(it.productId)}
                      className="w-7 h-7 rounded-full bg-[#f0e6da] dark:bg-zinc-900"
                    >+</button>
                  </div>
                  <button
                    onClick={() => setCart(c => c.filter(x => x.productId !== it.productId))}
                    className="text-zinc-400 hover:text-red-500 text-sm ml-2"
                  >{t.cart.remove}</button>
                </div>
              ))}
            </div>

            <div className="border-t border-[#eadfd2] dark:border-zinc-800 px-5 py-4 bg-[#f9f3ec] dark:bg-zinc-900/80">
              <div className="flex justify-between text-[15px] mb-3">
                <span>{t.cart.total}</span>
                <span className="font-semibold">{formatUZS(total)}</span>
              </div>
              <button
                onClick={() => { toast.success('Order created (mock)'); onClose(); }}
                className="w-full rounded-full py-3 bg-elite-primary text-white font-medium hover:bg-[#7a5234] transition"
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
