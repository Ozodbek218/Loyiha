import { useParams } from 'react-router-dom';
import { useI18n } from '../context/I18nContext.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { formatUZS } from '../components/Icon.jsx';
import './ProductDetailPage.css';

export function ProductDetailPage() {
  const { id } = useParams();
  const { products, addToCart, toggleWishlist, wishlist } = useStore();
  const { t, lang } = useI18n();
  const p = products.find(x => x.id === id);

  if (!p) return <div className="p-12 text-center text-zinc-500 dark:text-zinc-400">Product not found</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 py-8 lg:py-12 grid lg:grid-cols-2 gap-8 lg:gap-12">
      <div className="rounded-[20px] lg:rounded-[26px] overflow-hidden ring-1 ring-[#e5d4c3] dark:ring-zinc-800 bg-white dark:bg-zinc-900">
        <img src={p.image} className="w-full h-[280px] sm:h-[400px] lg:h-[520px] object-cover" alt={p.name[lang]} />
      </div>
      <div>
        <div className="text-[12px] uppercase tracking-widest text-elite-clay dark:text-amber-300/85">{t.categories[p.category]}</div>
        <h1 className="font-display text-[28px] sm:text-[36px] lg:text-[44px] leading-tight mt-2 text-zinc-900 dark:text-zinc-50">{p.name[lang]}</h1>
        <div className="mt-2 text-amber-500">{"★".repeat(Math.round(p.rating))} <span className="text-zinc-500 text-sm ml-1">{p.rating}</span></div>
        <p className="mt-5 text-zinc-600 dark:text-zinc-300 text-[17px]">{p.desc[lang]}</p>
        <div className="mt-6 text-[26px] font-semibold text-zinc-900 dark:text-zinc-100">
          {p.price === 0 ? 'Narx kelishiladi / Price on request' : formatUZS(p.price)}
        </div>
        <div className="mt-6 flex gap-3 flex-wrap">
          <button
            onClick={() => addToCart(p.id)}
            className="px-6 py-3 rounded-full bg-elite-primary text-white font-medium hover:bg-[#7a5234] transition"
          >{t.common.add_to_cart}</button>
          <button
            onClick={() => toggleWishlist(p.id)}
            className="px-5 py-3 rounded-full bg-white dark:bg-zinc-900 ring-1 ring-[#e2cfba] dark:ring-zinc-800"
          >{wishlist.includes(p.id) ? '♥ Saved' : '♡ Wishlist'}</button>
        </div>
        <ul className="mt-8 text-[14.5px] text-zinc-600 dark:text-zinc-300 space-y-2">
          <li>• Solid oak / walnut / ash, kiln-dried 8–10%</li>
          <li>• Blum Aventos / Hettich Sensys hardware</li>
          <li>• Installation in 7–21 days, warranty 5 years</li>
          <li>• Free measurement in Tashkent</li>
        </ul>
      </div>
    </div>
  );
}
