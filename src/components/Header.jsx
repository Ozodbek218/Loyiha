import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { useI18n } from '../context/I18nContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { useSettings } from '../context/SettingsContext.jsx';
import { LangSwitch } from './LangSwitch.jsx';
import { ThemeToggle } from './ThemeToggle.jsx';
import { ProfileDropdown } from './ProfileDropdown.jsx';
import { Icon } from './Icon.jsx';
import './Header.css';

export function Header() {
  const { t } = useI18n();
  const { user } = useAuth();
  const { cart, wishlist, compare } = useStore();
  const { settings } = useSettings();
  const [menuOpen, setMenuOpen] = useState(false);
  
  const cartCount = cart.reduce((a, c) => a + c.qty, 0);
  const loc = useLocation();
  const isAdmin = loc.pathname.startsWith('/admin');

  const links = [
    { to: '/', label: t.nav.home },
    { to: '/products', label: t.nav.products },
    { to: '/portfolio', label: t.nav.portfolio },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
  ];

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const mobileMenu = menuOpen && createPortal(
    <div className="mobile-menu" onClick={closeMenu}>
      <div className="mobile-menu-panel" onClick={e => e.stopPropagation()}>
        <div className="mobile-menu-header">
          <div className="brand-name">{settings.logo}</div>
          <button className="mobile-menu-close" onClick={closeMenu}>✕</button>
        </div>

        <nav className="mobile-nav">
          {links.map(l => (
            <Link
              key={l.to}
              to={l.to}
              onClick={closeMenu}
              className={`mobile-nav-link ${loc.pathname === l.to ? 'active' : ''}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="mobile-menu-divider" />

        <div className="mobile-actions">
          <Link to="/compare" onClick={closeMenu} className="mobile-action-link">
            {t.common.compare} {compare.length > 0 && <span className="mobile-badge">{compare.length}</span>}
          </Link>
          <Link to="/wishlist" onClick={closeMenu} className="mobile-action-link">
            {t.common.wishlist} {wishlist.length > 0 && <span className="mobile-badge">{wishlist.length}</span>}
          </Link>
          <Link to="/cart" onClick={closeMenu} className="mobile-action-link">
            {t.cart.title} {cartCount > 0 && <span className="mobile-badge">{cartCount}</span>}
          </Link>
          {user && (
            <Link to="/my-orders" onClick={closeMenu} className="mobile-action-link">
              {t.profile.my_orders}
            </Link>
          )}
        </div>

        <div className="mobile-menu-divider" />

        <div className="mobile-auth">
          {!user ? (
            <Link to="/login" onClick={closeMenu} className="mobile-login-btn">{t.nav.login}</Link>
          ) : (
            <ProfileDropdown />
          )}
        </div>
      </div>
    </div>,
    document.body
  );

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <Link to="/" className="logo-link">
          <div className="logo-icon">
            <svg width="21" height="21" viewBox="0 0 30 30" fill="none">
              <path d="M9 7v16M21 7v16M9 15h12" stroke="white" strokeWidth="1.9" strokeLinecap="round" />
            </svg>
          </div>
          <div className="logo-text">
            <div className="brand-name">{settings.logo}</div>
            {!isAdmin && <div className="brand-subtitle">{settings.subtitle}</div>}
          </div>
        </Link>

        {/* Desktop Nav — hidden on admin */}
        {!isAdmin && (
          <nav className="main-nav">
            {links.map(l => (
              <Link
                key={l.to}
                to={l.to}
                className={`nav-link ${loc.pathname === l.to ? 'nav-link-active' : ''}`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        )}

        {/* Right Side */}
        <div className="header-actions">
          <LangSwitch />
          <ThemeToggle />

          {/* Admin: Back + profile */}
          {isAdmin ? (
            <>
              <Link to="/" className="back-btn">← Back</Link>
              {user && <ProfileDropdown />}
            </>
          ) : (
            <>
              {/* Desktop icons */}
              <div className="desktop-icons">
                <Link to="/compare" className="action-btn compare-btn">
                  <Icon d="M3 6h18M8 12h8M5 18h14" className="action-icon" />
                  {compare.length > 0 && <span className="action-badge">{compare.length}</span>}
                </Link>
                <Link to="/wishlist" className="action-btn wishlist-btn">
                  <Icon d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" className="action-icon" />
                  {wishlist.length > 0 && <span className="action-badge">{wishlist.length}</span>}
                </Link>
                <Link to="/cart" className="action-btn cart-btn">
                  <Icon d="M6 6h15l-1.5 9h-12z M6 6l-2-2 M9 20a1 1 0 1 0 0 2 1 1 0 0 0 0-2z M18 20a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" className="action-icon" />
                  {cartCount > 0 && <span className="action-badge">{cartCount}</span>}
                </Link>
                {user && (
                  <Link to="/my-orders" className="action-btn my-orders-btn">
                    <span className="my-orders-letter">M</span>
                  </Link>
                )}
                <div className="header-divider" />
                {!user ? (
                  <Link to="/login" className="login-btn">{t.nav.login}</Link>
                ) : (
                  <ProfileDropdown />
                )}
              </div>

              {/* Burger button — mobile only */}
              <button className="burger-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
                <span className={`burger-line ${menuOpen ? 'open' : ''}`} />
                <span className={`burger-line ${menuOpen ? 'open' : ''}`} />
                <span className={`burger-line ${menuOpen ? 'open' : ''}`} />
              </button>
            </>
          )}
        </div>
      </div>

      {mobileMenu}
    </header>
  );
}
