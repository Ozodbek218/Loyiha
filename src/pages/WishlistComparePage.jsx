import { useI18n } from '../context/I18nContext.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { formatUZS } from '../components/Icon.jsx';
import './WishlistComparePage.css';

export function WishlistPage() {
  const { t, lang } = useI18n();
  const { products, wishlist, toggleWishlist, addToCart } = useStore();
  const list = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10 py-12">
      <h1 className="font-display text-[40px] mb-6">{t.wishlist_page.title}</h1>
      {list.length === 0 && <div className="text-zinc-500">Empty</div>}
      <div className="space-y-3">
        {list.map(p => (
          <div key={p.id} className="bg-white dark:bg-zinc-900 rounded-2xl p-4 ring-1 ring-[#eadfd2] dark:ring-zinc-800 flex items-center gap-4">
            <img src={p.image} className="w-20 h-20 rounded-xl object-cover" alt="" />
            <div className="flex-1">
              <div className="font-medium">{p.name[lang]}</div>
              <div className="text-sm text-zinc-500">{formatUZS(p.price)}</div>
            </div>
            <button onClick={() => addToCart(p.id)} className="px-4 py-2 bg-elite-primary text-white rounded-full text-sm">{t.common.add_to_cart}</button>
            <button onClick={() => toggleWishlist(p.id)} className="text-zinc-500 px-2">✕</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ComparePage() {
  const { t, lang } = useI18n();
  const { products, compare, toggleCompare } = useStore();
  const list = products.filter(p => compare.includes(p.id));

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-12">
      <h1 className="font-display text-[40px] mb-6">{t.compare_page.title}</h1>
      {list.length === 0 && <div className="text-zinc-500">Add products from catalog to compare.</div>}
      <div className="overflow-auto">
        <table className="min-w-[620px] w-full text-sm">
          <thead>
            <tr>
              <th className="text-left p-3 text-zinc-500">Product</th>
              {list.map(p => (
                <th key={p.id} className="p-3 text-left font-medium">
                  {p.name[lang]}
                  <button onClick={() => toggleCompare(p.id)} className="ml-2 text-zinc-400 hover:text-red-500">✕</button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-zinc-700 dark:text-zinc-300">
            <tr className="border-t border-[#e7d5c3] dark:border-zinc-800">
              <td className="p-3 text-zinc-500">Price</td>
              {list.map(p => <td key={p.id} className="p-3 font-semibold">{formatUZS(p.price)}</td>)}
            </tr>
            <tr className="border-t border-[#e7d5c3] dark:border-zinc-800">
              <td className="p-3 text-zinc-500">Category</td>
              {list.map(p => <td key={p.id} className="p-3">{t.categories[p.category]}</td>)}
            </tr>
            <tr className="border-t border-[#e7d5c3] dark:border-zinc-800">
              <td className="p-3 text-zinc-500">Rating</td>
              {list.map(p => <td key={p.id} className="p-3">{"★".repeat(Math.round(p.rating))} {p.rating}</td>)}
            </tr>
            <tr className="border-t border-[#e7d5c3] dark:border-zinc-800">
              <td className="p-3 text-zinc-500">Status</td>
              {list.map(p => <td key={p.id} className="p-3">{p.status === 'in_stock' ? t.products_page.in_stock : t.products_page.made_to_order}</td>)}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
