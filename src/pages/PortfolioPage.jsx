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

  const filt = cat === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(i => i.cat === cat);

  const curr = portfolioItems.find(i => i.id === modal);

  return (
    <div className="portfolio-page">
      <div className="portfolio-container">
        <h1 className="portfolio-title">{t.portfolio.title}</h1>
        <p className="portfolio-subtitle">{t.portfolio.subtitle}</p>

        {/* Category Filters */}
        <div className="filter-buttons">
          {['all', 'doors', 'kitchen', 'wardrobe', 'office'].map(c => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`filter-btn ${cat === c ? 'active' : ''}`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="portfolio-grid">
          {filt.map(it => (
            <button
              key={it.id}
              onClick={() => setModal(it.id)}
              className="portfolio-card"
            >
              <img src={it.img} className="portfolio-image" alt={it.title} />
              <div className="portfolio-card-title">{it.title}</div>
            </button>
          ))}
        </div>

        {/* Modal */}
        <AnimatePresence>
          {curr && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="modal-overlay"
              onClick={() => setModal(null)}
            >
              <img 
                src={curr.img} 
                className="modal-image" 
                alt={curr.title} 
                onClick={e => e.stopPropagation()}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}