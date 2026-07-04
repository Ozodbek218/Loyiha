import { Link } from 'react-router-dom';
import { useI18n } from '../context/I18nContext.jsx';
import './Footer.css';

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="mt-20 border-t border-[#e5d4c2] dark:border-zinc-800 bg-[#f3ebe2] dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14 grid md:grid-cols-4 gap-10 text-[14px] text-zinc-600 dark:text-zinc-400">
        <div>
          <div className="font-display text-[22px] text-zinc-900 dark:text-zinc-100 mb-2">ELITE DOOR</div>
          <p className="max-w-[260px]">{t.footer.tagline}</p>
          <div className="mt-4 flex gap-3 text-zinc-500">
            <a href="#" className="hover:text-elite-primary">TG</a>
            <a href="#" className="hover:text-elite-primary">WA</a>
            <a href="#" className="hover:text-elite-primary">IG</a>
          </div>
        </div>
        <div>
          <div className="font-medium text-zinc-800 dark:text-zinc-200 mb-3">{t.footer.quick}</div>
          <ul className="space-y-2">
            <li><Link to="/products" className="hover:text-elite-primary">{t.nav.products}</Link></li>
            <li><Link to="/portfolio" className="hover:text-elite-primary">{t.nav.portfolio}</Link></li>
            <li><Link to="/about" className="hover:text-elite-primary">{t.nav.about}</Link></li>
            <li><Link to="/contact" className="hover:text-elite-primary">{t.nav.contact}</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-medium text-zinc-800 dark:text-zinc-200 mb-3">{t.footer.catalog}</div>
          <ul className="space-y-2 text-[13.7px]">
            <li>{t.categories.doors}</li>
            <li>{t.categories.kitchen}</li>
            <li>{t.categories.wardrobe}</li>
            <li>{t.categories.office}</li>
          </ul>
        </div>
        <div>
          <div className="font-medium text-zinc-800 dark:text-zinc-200 mb-3">{t.footer.contacts}</div>
          <div className="space-y-1.5">
            <div>+998 78 150-45-45</div>
            <div>hello@elitedoor.uz</div>
            <div>Tashkent, Chilanzar</div>
          </div>
        </div>
      </div>
      <div className="border-t border-[#e3cfbb] dark:border-zinc-800 py-4 text-center text-[12.7px] text-zinc-500">
        © 2026 Elite Door • {t.footer.rights}
      </div>
    </footer>
  );
}
