// delivery announcement
import React from 'react';
import { FREE_SHIPPING_OVER } from '../utils/format';
import { useSettings } from '../Settings';
import { Link } from 'react-router-dom';

function SubNav() {
  const { t, language } = useSettings();
  const threshold = FREE_SHIPPING_OVER.toLocaleString(language === 'ar' ? 'ar-EG' : 'en-EG');
  return (
    <Link className="villa-notice" to="/faq">
      <i className="fa fa-truck-fast" aria-hidden="true" />
      {t('Free delivery on orders over EGP {amount} across Egypt').replace('{amount}', threshold)}
    </Link>
  );
}

export default SubNav;
