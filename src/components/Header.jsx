import { Link, useLocation } from 'react-router-dom';
import { useI18n } from '../context/I18nContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { LangSwitch } from './LangSwitch.jsx';
import { ThemeToggle } from './ThemeToggle.jsx';
import { Icon } from './Icon.jsx';
import './Header.css';

export function Header({ onCartOpen }) {
  const { t } = useI18n();
  const { user, logout } = useAuth();
  const { cart, wishlist, compare } = useStore();
  const cartCount = cart.reduce((a, c) => a + c.qty, 0);
  const loc = useLocation();

  const links = [
    { to: '/', label: t.nav.home },
    { to: '/products', label: t.nav.products },
    { to: '/portfolio', label: t.nav.portfolio },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 backdrop-blur-[14px] bg-[rgba(248,245,242,0.9)] dark:bg-[rgba(22,21,20,0.82)] border-b border-[#e5d7c8] dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-[74px] flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-[13px] bg-elite-primary flex items-center justify-center text-white shadow-md shadow-elite-primary/25">
            <svg width="21" height="21" viewBox="0 0 30 30" fill="none">
              <path d="M9 7v16M21 7v16M9 15h12" stroke="white" strokeWidth="1.9" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <div className="font-display text-[20.5px] leading-tight tracking-[-0.015em] text-zinc-900 dark:text-zinc-100">ELITE DOOR</div>
            <div className="text-[10.8px] text-zinc-500 dark:text-zinc-400 -mt-[2px] tracking-wide">Tashkent • Since 2009</div>
          </div>
        </Link>

        <nav className="hidden lg:flex gap-8 text-[14.6px] text-zinc-700 dark:text-zinc-300">
          {links.map(l => (
            <Link
              key={l.to}
              to={l.to}
              className={`transition hover:text-elite-primary ${loc.pathname === l.to ? 'text-elite-primary font-medium' : ''}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <LangSwitch />
          <ThemeToggle />

          <Link to="/compare" className="relative hidden sm:flex w-9 h-9 rounded-full items-center justify-center bg-[#efe4d8] dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-[#e6d6c5] transition">
            <Icon d="M3 6h18M8 12h8M5 18h14" className="w-[18px] h-[18px]" />
            {compare.length > 0 && (
              <span className="absolute -top-1 -right-1 text-[10px] bg-elite-primary text-white w-4 h-4 rounded-full flex items-center justify-center">{compare.length}</span>
            )}
          </Link>

          <Link to="/wishlist" className="relative hidden sm:flex w-9 h-9 rounded-full items-center justify-center bg-[#efe4d8] dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-[#e6d6c5] transition">
            <Icon d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" className="w-[17px] h-[17px]" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 text-[10px] bg-elite-primary text-white w-4 h-4 rounded-full flex items-center justify-center">{wishlist.length}</span>
            )}
          </Link>

          <button onClick={onCartOpen} className="relative w-9 h-9 rounded-full flex items-center justify-center bg-[#efe4d8] dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-[#e6d6c5] transition">
            <Icon d="M6 6h15l-1.5 9h-12z M6 6l-2-2 M9 20a1 1 0 1 0 0 2 1 1 0 0 0 0-2z M18 20a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" className="w-[18px] h-[18px]" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 text-[10px] bg-elite-primary text-white w-4 h-4 rounded-full flex items-center justify-center">{cartCount}</span>
            )}
          </button>

          <div className="w-px h-6 bg-[#e0cec0] dark:bg-zinc-700 mx-1 hidden md:block" />

          {!user ? (
            <Link to="/login" className="text-[13.5px] font-medium rounded-full px-4 py-2 bg-[#221a13] text-white dark:bg-[#d9a979] dark:text-[#261a0f] hover:opacity-90">
              {t.nav.login}
            </Link>
          ) : (
            <div className="flex items-center gap-2">
              {user.role === 'admin' && (
                <Link to="/admin" className="text-[12.7px] hidden md:block text-elite-primary dark:text-amber-300/90 font-medium">{t.nav.admin}</Link>
              )}
              <button onClick={logout} className="text-[13px] px-3 py-1.5 rounded-full bg-[#ece3d8] dark:bg-zinc-800">{t.nav.logout}</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
