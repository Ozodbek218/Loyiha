import { Link } from 'react-router-dom';
import { useI18n } from '../context/I18nContext.jsx';
import { useSettings } from '../context/SettingsContext.jsx';
import './Footer.css';

export function Footer() {
  const { t } = useI18n();
  const { settings } = useSettings();
  return (
    <footer className="footer">
      <div className="footer__container">
        {/* Column 1: Logo & Tagline */}
        <div className="footer__column">
          <div className="footer__logo">{settings.logo}</div>
          <p className="footer__tagline">{settings.tagline}</p>
          <div className="footer__social">
            <a href={`https://t.me/${settings.telegram.replace('@', '')}`} className="footer__social-link">T</a>
            <a href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, '')}`} className="footer__social-link">W</a>
            <a href={`https://www.instagram.com/${settings.instagram}`} className="footer__social-link">I</a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer__column">
          <div className="footer__section-title">{t.footer.quick}</div>
          <ul className="footer__list">
            <li className="footer__list-item">
              <Link to="/products" className="footer__link">{t.nav.products}</Link>
            </li>
            <li className="footer__list-item">
              <Link to="/portfolio" className="footer__link">{t.nav.portfolio}</Link>
            </li>
            <li className="footer__list-item">
              <Link to="/about" className="footer__link">{t.nav.about}</Link>
            </li>
            <li className="footer__list-item">
              <Link to="/contact" className="footer__link">{t.nav.contact}</Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Catalog */}
        <div className="footer__column">
          <div className="footer__section-title">{t.footer.catalog}</div>
          <ul className="footer__list footer__list--small">
            <li className="footer__list-item">
            <Link to="/products" className="footer__link">{t.nav.products}</Link>
            </li>
            <li className="footer__list-item">
              <Link to="/products?category=kitchen" className="footer__link">{t.categories.kitchen}</Link>
            </li>
            <li className="footer__list-item">
              <Link to="/products?category=wardrobe" className="footer__link">{t.categories.wardrobe}</Link>
            </li>
            <li className="footer__list-item">
              <Link to="/products?category=office" className="footer__link">{t.categories.office}</Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Contacts */}
        <div className="footer__column">
          <div className="footer__section-title">{t.footer.contacts}</div>
          <div className="footer__contact-info">
            <div>{settings.phone}</div>
            <div>{settings.email}</div>
            <div>{settings.address}</div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="footer__bottom">
        © 2026 {settings.logo} • {t.footer.rights}
      </div>
    </footer>
  );
}