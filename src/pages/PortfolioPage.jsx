import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useI18n } from '../context/I18nContext.jsx';
import './PortfolioPage.css';

const portfolioItems = [
  { id: 1, cat: 'doors', img: "https://images.pexels.com/photos/8134755/pexels-photo-8134755.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=900", title: "Artel HQ, Tashkent" },
  { id: 2, cat: 'kitchen', img: "https://images.pexels.com/photos/8141955/pexels-photo-8141955.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=900", title: "Mirabad Residence" },
  { id: 3, cat: 'office', img: "https://images.pexels.com/photos/7614412/pexels-photo-7614412.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=900", title: "IT Park Office" },
  { id: 4, cat: 'wardrobe', img: "https://images.pexels.com/photos/6970073/pexels-photo-6970073.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=900", title: "Yunusobod Loft" },
  { id: 5, cat: 'kitchen', img: "https://images.pexels.com/photos/6332975/pexels-photo-6332975.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=900", title: "Chimgan Chalet" },
  { id: 6, cat: 'doors', img: "https://images.pexels.com/photos/8082198/pexels-photo-8082198.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=900", title: "Hilton Tashkent" },
];

export function PortfolioPage() {
  const { t } = useI18n();
  const [cat, setCat] = useState('all');
  const [modal, setModal] = useState(null);
  const filt = cat === 'all' ? portfolioItems : portfolioItems.filter(i => i.cat === cat);
  const curr = portfolioItems.find(i => i.id === modal);

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-12">
      <h1 className="font-display text-[44px]">{t.portfolio.title}</h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">{t.portfolio.subtitle}</p>

      <div className="flex gap-2 flex-wrap mb-6">
        {['all', 'doors', 'kitchen', 'wardrobe', 'office'].map(c => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`px-4 py-2 rounded-full text-[13.5px] border ${cat === c ? 'bg-[#241812] text-white border-[#241812] dark:bg-[#e0ae7a] dark:text-[#25170b] dark:border-[#e0ae7a]' : 'bg-white dark:bg-zinc-900 border-[#e2cfba] dark:border-zinc-800'}`}
          >{c}</button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filt.map(it => (
          <button
            key={it.id}
            onClick={() => setModal(it.id)}
            className="group text-left rounded-[22px] overflow-hidden ring-1 ring-[#e7d5c3] dark:ring-zinc-800 bg-white dark:bg-zinc-900"
          >
            <img src={it.img} className="h-64 w-full object-cover group-hover:scale-[1.03] transition" alt={it.title} />
            <div className="p-4 font-medium">{it.title}</div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {curr && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-70 flex items-center justify-center p-4"
            onClick={() => setModal(null)}
          >
            <img src={curr.img} className="max-h-[86vh] rounded-2xl shadow-2xl" alt={curr.title} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
