import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../context/I18nContext.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { formatUZS } from '../components/Icon.jsx';
import './ProductsPage.css';

export function ProductsPage() {
  const { t, lang } = useI18n();
  const { products, addToCart, toggleWishlist, wishlist, toggleCompare, compare } = useStore();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('all');
  const [sort, setSort] = useState('popular');
  const [page, setPage] = useState(1);
  const [expanded, setExpanded] = useState({});
  const perPage = 50;
  const cats = ['all', 'doors', 'kitchen', 'wardrobe', 'office', 'custom'];

  const filtered = useMemo(() => {
    let list = [...products];
    if (cat !== 'all') list = list.filter(p => p.category === cat);
    if (q.trim()) list = list.filter(p =>
      p.name[lang].toLowerCase().includes(q.toLowerCase()) ||
      p.desc[lang].toLowerCase().includes(q.toLowerCase())
    );
    if (sort === 'low') list.sort((a, b) => a.price - b.price);
    else if (sort === 'high') list.sort((a, b) => b.price - a.price);
    else if (sort === 'newest') list.sort((a, b) => b.stock - a.stock);
    else list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, q, cat, sort, lang]);

  const pageItems = filtered.slice((page - 1) * perPage, page * perPage);
  const pages = Math.ceil(filtered.length / perPage);

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-12">
      <div className="mb-7">
        <h1 className="font-display text-[28px] sm:text-[36px] lg:text-[44px]">{t.products_page.title}</h1>
        <p className="text-zinc-600 dark:text-zinc-400">{t.products_page.subtitle}</p>
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        <input
          value={q}
          onChange={e => { setQ(e.target.value); setPage(1); }}
          placeholder={t.products_page.searchPh}
          className="flex-1 min-w-0 sm:min-w-60 rounded-full px-4 py-3 bg-white dark:bg-zinc-900 border border-[#e2cfba] dark:border-zinc-800 outline-none"
        />
        <div className="flex gap-2 flex-wrap">
          {cats.map(c => (
            <button
              key={c}
              onClick={() => { setCat(c); setPage(1); }}
              className={`px-4 py-2 rounded-full text-[13.7px] border ${cat === c ? 'bg-[#251a12] text-white border-[#251a12] dark:bg-[#deab7a] dark:text-[#23160d] dark:border-[#deab7a]' : 'bg-white dark:bg-zinc-900 border-[#e2cfba] dark:border-zinc-800'}`}
            >
              {c === 'all' ? t.common.all : t.categories[c]}
            </button>
          ))}
        </div>
        <select
          value={sort}
          onChange={e => setSort(e.target.value)}
          className="px-4 py-2 rounded-full bg-white dark:bg-zinc-900 border border-[#e2cfba] dark:border-zinc-800"
        >
          <option value="popular">{t.products_page.popular}</option>
          <option value="newest">{t.products_page.newest}</option>
          <option value="low">{t.products_page.low}</option>
          <option value="high">{t.products_page.high}</option>
        </select>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {pageItems.map(p => (
          <div key={p.id} className="bg-white dark:bg-zinc-900 rounded-[22px] overflow-hidden ring-1 ring-[#e6d7c7] dark:ring-zinc-800 group">
            <div className="relative">
              <Link to={`/product/${p.id}`}>
                <img src={p.image} className="h-[250px] w-full object-cover group-hover:scale-[1.03] transition" alt="" />
              </Link>
              <div className="absolute top-3 left-3 text-[11.5px] px-2.5 py-1 rounded-full bg-white/95 dark:bg-zinc-900/90">
                {p.status === 'in_stock' ? t.products_page.in_stock : t.products_page.made_to_order}
              </div>
              <div className="absolute top-3 right-3 flex flex-col gap-1.5">
                <button
                  onClick={() => toggleWishlist(p.id)}
                  className={`w-8 h-8 rounded-full bg-white/95 dark:bg-zinc-800/90 flex items-center justify-center text-[15px] ${wishlist.includes(p.id) ? 'text-red-500' : 'text-zinc-600 dark:text-zinc-400'}`}
                >♥</button>
                <button
                  onClick={() => toggleCompare(p.id)}
                  className={`w-8 h-8 rounded-full bg-white/95 dark:bg-zinc-800/90 flex items-center justify-center text-[12px] ${compare.includes(p.id) ? 'text-elite-primary' : 'text-zinc-600 dark:text-zinc-400'}`}
                >⇄</button>
              </div>
            </div>
            {/* <div className="p-4">
              <div className="text-[11.6px] uppercase tracking-wide text-zinc-500">{t.categories[p.category]}</div>
              <Link to={`/product/${p.id}`} className="font-medium hover:text-elite-primary">{p.name[lang]}</Link>
              <div className="text-[13.7px] text-zinc-500 mt-1">{p.desc[lang]}</div>
              <div className="flex items-center justify-between mt-3">
                <div className="font-semibold">{p.price === 0 ? "—" : formatUZS(p.price)}</div>
                <button
                  onClick={() => addToCart(p.id)}
                  className="px-3.5 py-2 rounded-full text-[13px] bg-elite-primary text-white hover:bg-[#7b5233]"
                >{t.product_card.order}</button>
              </div>
            </div> */}


            <div className="p-4">
              <div className="text-[11.6px] uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                {t.categories[p.category]}
              </div>
              <Link
                to={`/product/${p.id}`}
                className="font-medium text-zinc-900 dark:text-zinc-100 hover:text-elite-primary block truncate"
              >
                {p.name[lang]}
              </Link>
              <div
                onClick={() => setExpanded(prev => ({ ...prev, [p.id]: !prev[p.id] }))}
                className="text-[13.7px] text-zinc-500 dark:text-zinc-400 mt-1 cursor-pointer select-none hover:text-elite-primary dark:hover:text-amber-400 transition"
                style={expanded[p.id] ? { display: '-webkit-box', WebkitLineClamp: 'unset', WebkitBoxOrient: 'vertical', overflow: 'visible' } : { display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}
              >
                {p.desc[lang]}
              </div>
              <div className="flex items-center justify-between mt-3">
                <div className="font-semibold text-[14px] text-zinc-900 dark:text-zinc-100">
                  {p.price === 0 ? "—" : formatUZS(p.price)}
                </div>
                <span
                  className={`text-[12px] font-medium ${
                    p.stock > 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
                  }`}
                >
                  {p.stock > 0 ? `Omborda: ${p.stock} ta` : "Tugagan"}
                </span>
              </div>
              <button
                onClick={() => addToCart(p.id)}
                disabled={p.stock === 0}
                className={`w-full mt-3 px-4 py-2 rounded-full text-[13px] font-medium transition ${
                  p.stock === 0
                    ? "bg-gray-300 dark:bg-zinc-700 cursor-not-allowed text-gray-500 dark:text-zinc-500"
                    : "bg-elite-primary text-white hover:bg-[#7b5233]"
                }`}
              >
                {p.stock === 0 ? "Tugagan" : t.product_card.order}
              </button>
            </div>
          </div>
        ))}
      </div>

      {pages > 1 && (
        <div className="mt-8 flex justify-center gap-2">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`w-9 h-9 rounded-full text-sm ${page === i + 1 ? 'bg-[#251a13] text-white dark:bg-[#e3b381] dark:text-[#27180c]' : 'bg-white dark:bg-zinc-900 ring-1 ring-[#e3cfbb] dark:ring-zinc-800'}`}
            >{i + 1}</button>
          ))}
        </div>
      )}
    </div>
  );
}
