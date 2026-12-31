// navbar
import React, { useEffect, useState } from 'react';
import { useSettings } from '../Settings';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useWishlist } from '../components/Wishlist';
import { useCart } from 'react-use-cart';

function Navbar() {
  const { t, language, setLanguage, theme, setTheme } = useSettings();
  const { ids } = useWishlist();
  const { totalItems } = useCart();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const banner = document.querySelector('.main-banner');
      const threshold = banner ? banner.offsetHeight - 140 : 80;
      setSolid(window.scrollY >= threshold);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  return (
    <header className={`header-area header-sticky${solid ? ' background-header' : ''}`}>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <nav className="main-nav">
              <Link to="/" className="logo">
                <h1>Villa</h1>
              </Link>

              <div className="store-settings">
                <button type="button" onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}>
                  {language === 'en' ? 'العربية' : 'English'}
                </button>
                <button type="button" aria-label={t('Dark mode')} aria-pressed={theme === 'dark'}
                  onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
                  <i className={theme === 'light' ? 'fa fa-moon' : 'fa fa-sun'} aria-hidden="true" />
                </button>
              </div>

              <ul className={`nav${menuOpen ? ' open' : ''}`}>
                <li>
                  <NavLink to="/" end>
                    {t("Home")}
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/products">{t("Products")}</NavLink>
                </li>
                <li>
                  <NavLink to="/about">{t("About")}</NavLink>
                </li>
                <li>
                  <NavLink to="/contact">{t("Contact Us")}</NavLink>
                </li>
                <li>
                  <NavLink to="/wishlist" aria-label={t('Wishlist')} title={t('Wishlist')}>
                    <i className="fa fa-heart" aria-hidden="true" /> {ids.length || ''}
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/cart" className="nav-cart">
                    <i className="fa fa-shopping-cart" aria-hidden="true"></i> {t("Cart")}
                    {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
                  </NavLink>
                </li>
              </ul>

              <a
                className={`menu-trigger${menuOpen ? ' active' : ''}`}
                href="#menu"
                role="button"
                tabIndex={0}
                aria-expanded={menuOpen}
                aria-label={t("Toggle menu")}
                onClick={(event) => {
                  event.preventDefault();
                  setMenuOpen((open) => !open);
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setMenuOpen((open) => !open);
                  }
                }}
              >
                <span>{t("Menu")}</span>
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
