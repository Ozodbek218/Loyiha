import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useI18n } from '../context/I18nContext.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { formatUZS } from '../components/Icon.jsx';
import { sendReviewToTelegram } from '../services/telegram.js';
import './HomePage.css';

export function HomePage() {
  const { t, lang } = useI18n();
  const { products, addToCart, toggleWishlist, wishlist, reviews, setReviews } = useStore();
  const { user } = useAuth();
  const featured = products.filter(p => p.featured);
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(null);
  const [expandedDesc, setExpandedDesc] = useState({});
  const [reviewName, setReviewName] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewHover, setReviewHover] = useState(0);

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewText.trim()) return;
    const initials = reviewName.trim().split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
    const newReview = {
      id: 'r_' + Date.now(),
      name: reviewName.trim(),
      rating: reviewRating,
      approved: false,
      avatar: initials,
      text: { uz: reviewText.trim(), ru: reviewText.trim(), en: reviewText.trim() }
    };
    setReviews(prev => [...prev, newReview]);
    sendReviewToTelegram({ name: reviewName.trim(), rating: reviewRating, text: reviewText.trim() });
    setReviewName('');
    setReviewText('');
    setReviewRating(5);
    toast.success(t.reviews_section.success);
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 oak-grain opacity-[.84] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-20 lg:py-28 grid lg:grid-cols-[1.11fr_.89fr] gap-12 items-center relative">
          <div>
            <div className="text-[12.5px] tracking-widest uppercase text-elite-clay dark:text-amber-300/85 mb-4">{t.hero.eyebrow}</div>
            <h1 className="font-display text-[32px] sm:text-[48px] md:text-[62px] lg:text-[72px] leading-[0.95] tracking-[-0.02em] text-zinc-900 dark:text-zinc-50">{t.hero.h1}</h1>
            <p className="mt-6 text-[17.5px] leading-relaxed text-zinc-600 dark:text-zinc-300 max-w-[560px]">{t.hero.p}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products" className="rounded-full px-6 py-3.5 bg-[#251a13] dark:bg-[#d9a979] dark:text-[#27190d] text-white font-medium">{t.hero.cta1}</Link>
              <Link to="/contact" className="rounded-full px-6 py-3.5 bg-white/85 dark:bg-zinc-900 border border-[#ddc8b4] dark:border-zinc-700 text-zinc-800 dark:text-zinc-100 hover:bg-white">{t.hero.cta2}</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-4 sm:gap-8 text-[13.5px] text-zinc-600 dark:text-zinc-400">
              <div><span className="font-display text-[28px] text-zinc-900 dark:text-zinc-100 mr-1">15</span>{t.aboutHome.years}</div>
              <div><span className="font-display text-[28px] text-zinc-900 dark:text-zinc-100 mr-1">1.2k+</span>{t.aboutHome.projects}</div>
              <div><span className="font-display text-[28px] text-zinc-900 dark:text-zinc-100 mr-1">5</span>{t.aboutHome.warranty}</div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-8 bg-linear-to-tr from-[#e7d3bd] via-transparent to-[#f4eadf] blur-3xl opacity-70 dark:opacity-20 rounded-[48px]" />
            <div className="relative rounded-[30px] overflow-hidden shadow-[0_30px_90px_rgba(111,74,42,.19)] ring-1 ring-[#dfcbb8]">
              <img
                src="https://images.pexels.com/photos/8134753/pexels-photo-8134753.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=950"
                className="w-full h-[540px] object-cover"
                alt="Elite Door hero"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/86 dark:bg-zinc-950/80 backdrop-blur-xl rounded-2xl px-5 py-4 flex items-center justify-between shadow">
                <div>
                  <div className="text-[11px] uppercase tracking-widest text-zinc-500">Featured</div>
                  <div className="font-display text-[18px]">Norwood Oak Door</div>
                </div>
                <button onClick={() => addToCart('d-norwood')} className="px-4 py-2 rounded-full bg-elite-primary text-white text-sm">Order</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid lg:grid-cols-2 gap-12 items-center">
          <img
            src="https://images.pexels.com/photos/8082198/pexels-photo-8082198.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1000&h=780"
            className="rounded-[20px] lg:rounded-[28px] h-[260px] sm:h-[340px] lg:h-[420px] object-cover w-full shadow-lg ring-1 ring-[#e6d7c7]"
            alt=""
          />
          <div>
            <h2 className="font-display text-[42px] leading-tight mb-4">{t.aboutHome.title}</h2>
            <p className="text-zinc-600 dark:text-zinc-300 text-[17px] leading-relaxed">{t.aboutHome.body}</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-8">
              {[["15", t.aboutHome.years], ["1,240", t.aboutHome.projects], ["5", t.aboutHome.warranty], ["970", t.aboutHome.clients]].map(([n, lbl]) => (
                <div key={lbl} className="bg-white dark:bg-zinc-900 rounded-2xl px-5 py-4 shadow-sm ring-1 ring-[#eadfd2] dark:ring-zinc-800">
                  <div className="font-display text-[28px] text-elite-primary">{n}</div>
                  <div className="text-[12.5px] text-zinc-500">{lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex items-end justify-between mb-6">
            <h3 className="font-display text-[26px] sm:text-[36px]">{t.products_page.title}</h3>
            <Link to="/products" className="text-elite-primary text-[14px]">{t.common.view} →</Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map(p => (
              <div key={p.id} className="group bg-white dark:bg-zinc-900 rounded-[22px] overflow-hidden ring-1 ring-[#e6d7c7] dark:ring-zinc-800 shadow-sm hover:shadow-xl transition">
                <div className="relative">
                  <img src={p.image} className="h-[260px] w-full object-cover transition duration-500 group-hover:scale-[1.04]" alt="" />
                  <button
                    onClick={() => toggleWishlist(p.id)}
                    className={`absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 dark:bg-zinc-950/85 flex items-center justify-center ${wishlist.includes(p.id) ? 'text-red-500' : ''}`}
                  >♥</button>
                </div>
                <div className="p-4">
                  <div className="text-[11.6px] uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{t.categories[p.category]}</div>
                  <div className="font-medium text-zinc-900 dark:text-zinc-100 truncate">{p.name[lang]}</div>
                  <div onClick={() => setExpandedDesc(prev => ({ ...prev, [p.id]: !prev[p.id] }))} className="text-zinc-500 dark:text-zinc-400 text-[13.5px] mt-1 cursor-pointer select-none hover:text-elite-primary dark:hover:text-amber-400 transition" style={expandedDesc[p.id] ? { display: '-webkit-box', WebkitLineClamp: 'unset', WebkitBoxOrient: 'vertical', overflow: 'visible' } : { display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{p.desc[lang]}</div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="font-semibold text-[14px] text-zinc-800 dark:text-zinc-100">{formatUZS(p.price)}</div>
                    <button onClick={() => navigate(`/product/${p.id}`)} className="text-[12.5px] px-3.5 py-1.5 rounded-full bg-[#f2e6d9] dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 font-medium">{t.product_card.details}</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="py-16 bg-[#f1e6da]/80 dark:bg-zinc-950/40 border-y border-[#e6d2bc] dark:border-zinc-900">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <h3 className="font-display text-[26px] sm:text-[38px] mb-8">{t.why.title}</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.why.items.map(([title, text], i) => (
              <div key={i} className="bg-white dark:bg-zinc-900 rounded-[20px] p-6 ring-1 ring-[#ead5c1] dark:ring-zinc-800">
                <div className="w-10 h-10 rounded-full bg-[#f6eadf] dark:bg-zinc-800 flex items-center justify-center mb-4 text-elite-primary">◆</div>
                <div className="font-medium mb-1.5">{title}</div>
                <div className="text-[14px] text-zinc-600 dark:text-zinc-400">{text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work — NEW SECTION */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="text-center mb-12">
            <h3 className="font-display text-[26px] sm:text-[40px] mb-3">{t.process.title}</h3>
            <p className="text-zinc-500 dark:text-zinc-400 text-[16px]">{t.process.subtitle}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.process.steps.map((step, i) => (
              <div key={i} className="relative bg-white dark:bg-zinc-900 rounded-[22px] p-7 ring-1 ring-[#ead5c1] dark:ring-zinc-800 shadow-sm">
                <div className="font-display text-[42px] text-[#f0e1d1] dark:text-zinc-800 leading-none mb-4 select-none">{step.num}</div>
                <div className="font-semibold text-[16px] mb-2 text-zinc-900 dark:text-zinc-100">{step.title}</div>
                <div className="text-[14px] text-zinc-600 dark:text-zinc-400 leading-relaxed">{step.body}</div>
                {i < t.process.steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 -right-3 text-[#d4b89a] dark:text-zinc-700 text-2xl">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-[#f5ede4]/60 dark:bg-zinc-950/30 border-y border-[#e6d2bc] dark:border-zinc-900">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <h3 className="font-display text-[26px] sm:text-[36px] mb-7">{t.reviews_section.title}</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.filter(r => r.approved).map(r => (
              <div key={r.id} className="bg-white dark:bg-zinc-900 rounded-[20px] ring-1 ring-[#e7d6c5] dark:ring-zinc-800 p-6">
                <div className="flex gap-3 items-center mb-3">
                  <div className="w-11 h-11 rounded-full bg-[#f0e1d2] dark:bg-zinc-800 flex items-center justify-center font-semibold text-elite-primary">{r.avatar}</div>
                  <div>
                    <div className="font-medium">{r.name}</div>
                    <div className="text-amber-500 text-sm">{"★".repeat(r.rating)}</div>
                  </div>
                </div>
                <p className="text-[14.8px] text-zinc-600 dark:text-zinc-300">"{r.text[lang]}"</p>
              </div>
            ))}
          </div>

          {/* Review form */}
          <div className="mt-10 bg-white dark:bg-zinc-900 rounded-[20px] ring-1 ring-[#e7d6c5] dark:ring-zinc-800 p-6 max-w-2xl">
            <h4 className="font-display text-[22px] mb-4">{t.reviews_section.leave}</h4>
            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <input
                type="text"
                placeholder={t.reviews_section.name_ph}
                value={reviewName}
                onChange={e => setReviewName(e.target.value)}
                className="review-input"
                required
              />
              <div>
                <div className="text-sm font-medium mb-1 text-zinc-600 dark:text-zinc-400">{t.reviews_section.stars}</div>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map(s => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setReviewRating(s)}
                      onMouseEnter={() => setReviewHover(s)}
                      onMouseLeave={() => setReviewHover(0)}
                      className="text-2xl transition-colors"
                      style={{ color: s <= (reviewHover || reviewRating) ? '#f59e0b' : '#d4d4d8' }}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>
              <textarea
                placeholder={t.reviews_section.text_ph}
                value={reviewText}
                onChange={e => setReviewText(e.target.value)}
                className="review-input review-textarea"
                rows={4}
                required
              />
              <button type="submit" className="review-submit-btn">
                {t.reviews_section.submit}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ — NEW SECTION */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-10">
            <h3 className="font-display text-[26px] sm:text-[40px]">{t.faq.title}</h3>
          </div>
          <div className="space-y-3">
            {t.faq.items.map((item, i) => (
              <div key={i} className="bg-white dark:bg-zinc-900 rounded-[18px] ring-1 ring-[#e6d2bc] dark:ring-zinc-800 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                >
                  <span className="font-medium text-[15.5px] text-zinc-900 dark:text-zinc-100">{item.q}</span>
                  <span className={`text-[20px] text-elite-primary transition-transform duration-200 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 text-[14.5px] text-zinc-600 dark:text-zinc-400 leading-relaxed border-t border-[#f0e4d8] dark:border-zinc-800 pt-4">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
<section className="py-20 bg-gradient-to-r from-[#f9f3ec] via-[#f3e8db] to-[#f9f3ec] dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 border-y border-[#e3cfbb] dark:border-zinc-800">
  <div className="max-w-7xl mx-auto px-5">
    <div className="text-center mb-12">
      <span className="inline-block px-5 py-2 rounded-full bg-[#231915] text-white text-sm font-medium dark:bg-[#deb78d] dark:text-[#231915]">
        {t.trusted.badge}
      </span>

      <h2 className="mt-5 text-[24px] sm:text-4xl font-bold text-[#231915] dark:text-white">
        {t.trusted.title}
      </h2>

      <p className="mt-4 max-w-2xl mx-auto text-zinc-600 dark:text-zinc-400 leading-7">
        {t.trusted.description}
      </p>
    </div>

    <div className="flex flex-wrap justify-center gap-5">
      {t.trusted.companies.map((company) => (
        <div
          key={company}
          className="group min-w-[140px] sm:min-w-[170px] rounded-2xl border border-[#e3cfbb] dark:border-zinc-700 bg-white dark:bg-zinc-900 px-5 sm:px-8 py-4 sm:py-6 text-center shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer"
        >
          <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#f3e8db] dark:bg-zinc-800 flex items-center justify-center text-xl font-bold text-[#8b5e3c]">
            {company.charAt(0)}
          </div>

          <h3 className="font-semibold text-[#231915] dark:text-white group-hover:text-[#b8865b] transition">
            {company}
          </h3>
        </div>
      ))}
    </div>

    <div className="mt-14 flex justify-center">
      <Link
        to="/contact"
        className="group inline-flex items-center gap-3 rounded-full bg-[#231915] px-6 sm:px-8 py-3 sm:py-4 text-white font-semibold shadow-lg hover:scale-105 transition-all duration-300 dark:bg-[#deb78d] dark:text-[#231915]"
      >
        {t.trusted.button}

        <span className="group-hover:translate-x-1 transition-transform">
          →
        </span>
      </Link>
    </div>
  </div>
</section>
    </div>
  );
}
