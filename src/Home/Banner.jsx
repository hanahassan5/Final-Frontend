// living room collection
import React from 'react';
import { Link } from 'react-router-dom';
import { useSettings } from '../Settings';

function Banner() {
  const { t } = useSettings();
  return (
    <section className="villa-hero">
      <img src={process.env.PUBLIC_URL + '/assets/images/villa-living.jpg'}
        alt={t('Terracotta sofa and olive tree in a sunlit living room')} fetchpriority="high" />
      <div className="villa-wrap">
        <div className="villa-copy">
          <span className="villa-kicker">{t('The living collection')}</span>
          <h1>{t('Home, made')}<br /><em>{t('personal.')}</em></h1>
          <p>{t('Furniture, decor and kitchen essentials for the way you live.')}</p>
          <Link className="villa-cta" to="/products">
            {t('Shop collection')} <i className="fa fa-arrow-right" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Banner;
