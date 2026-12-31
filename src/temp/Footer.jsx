// footer
import React from 'react';
import { STORE_EMAIL } from '../data/contact';
import { useSettings } from '../Settings';
import { Link } from 'react-router-dom';

function Footer() {
  const { t } = useSettings();
  return (
    <footer>
      <div className="container">
        <div className="row footer-top">
          <div className="col-lg-5 col-md-12">
            <h4>{t("Villa Store")}</h4>
            <p>
              {t("Furniture, decor and kitchen pieces chosen for calm, warm homes. Based in Cairo, shipping across Egypt.")}
            </p>
          </div>
          <div className="col-lg-3 col-md-6">
            <h6>{t("Shop")}</h6>
            <ul className="footer-links">
              <li>
                <Link to="/products">{t("All products")}</Link>
              </li>
              <li><Link to="/wishlist">{t('Wishlist')}</Link></li>
              <li>
                <Link to="/cart">{t("Your cart")}</Link>
              </li>
              <li>
                <Link to="/checkout">{t("Checkout")}</Link>
              </li>
            </ul>
          </div>
          <div className="col-lg-4 col-md-6">
            <h6>{t("Get in touch")}</h6>
            <ul className="footer-links">
              <li>
                <i className="fa fa-envelope" aria-hidden="true"></i> <a dir="ltr" href={`mailto:${STORE_EMAIL}`}>{STORE_EMAIL}</a>
              </li>
              <li>
                <i className="fa fa-phone" aria-hidden="true"></i> +20 100 037 6157
              </li>
              <li><Link to="/size-guide">{t('Size guide')}</Link></li>
              <li><Link to="/faq">{t('Frequently asked questions')}</Link></li>
              <li>
                <Link to="/contact">{t("Contact page")}</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-12">
            <p className="footer-copy">
              {t("Copyright © 2026 Villa Store. All rights reserved. Design based on the Villa Agency template by")}{' '}
              <a rel="nofollow noreferrer" href="https://templatemo.com" target="_blank">
                TemplateMo
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
