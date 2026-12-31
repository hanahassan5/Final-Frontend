// delivery announcement
import React from 'react';
import { useSettings } from '../Settings';
import { Link } from 'react-router-dom';

function SubNav() {
  const { t } = useSettings();
  return (
    <Link className="villa-notice" to="/faq">
      <i className="fa fa-truck-fast" aria-hidden="true" />
      {t('Free delivery on orders from EGP 200 in Cairo & Giza')}
    </Link>
  );
}

export default SubNav;
