// store navigation
import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useCart } from 'react-use-cart';
import { useSettings } from '../Settings';
import { useWishlist } from '../components/Wishlist';

function Navbar() {
  const { t, language, setLanguage, theme, setTheme } = useSettings();
  const { ids } = useWishlist();
  const { totalItems } = useCart();
  const { key } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [key]);

  return (
    <header className="villa-header">
      <nav className="villa-wrap villa-nav">
        <Link to="/" className="villa-logo">Villa<span>.</span></Link>
        <div id="shop-links" className={menuOpen ? 'villa-links open' : 'villa-links'}>
          <NavLink to="/" end>{t('Home')}</NavLink>
          <NavLink to="/products">{t('Shop')}</NavLink>
          <NavLink to="/about">{t('About')}</NavLink>
          <NavLink to="/contact">{t('Contact')}</NavLink>
        </div>
        <div className="villa-tools">
          <button type="button" onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}>
            {language === 'en' ? 'العربية' : 'English'}
          </button>
          <button type="button" aria-label={t('Dark mode')} aria-pressed={theme === 'dark'}
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
            <i className={theme === 'light' ? 'fa-regular fa-moon' : 'fa-regular fa-sun'} aria-hidden="true" />
          </button>
          <Link to="/products?search=1" aria-label={t('Search products')}>
            <i className="fa fa-magnifying-glass" aria-hidden="true" />
          </Link>
          <NavLink to="/wishlist" aria-label={t('Wishlist')}>
            <i className="fa-regular fa-heart" aria-hidden="true" />
            {ids.length > 0 && <span>{ids.length}</span>}
          </NavLink>
          <NavLink to="/cart" aria-label={t('Cart')}>
            <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M4.5 7.5h15L21 21H3L4.5 7.5Z" strokeLinejoin="round" />
              <path d="M8.5 9V6a3.5 3.5 0 0 1 7 0v3" />
            </svg>
            <span>{totalItems}</span>
          </NavLink>
          <button type="button" className="villa-menu" aria-controls="shop-links"
            aria-expanded={menuOpen} aria-label={t('Toggle menu')} onClick={() => setMenuOpen(!menuOpen)}>
            <i className={menuOpen ? 'fa fa-xmark' : 'fa fa-bars'} aria-hidden="true" />
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
