// 404 page
import React from 'react';
import { useSettings } from './Settings';
import { Link } from 'react-router-dom';
import PageHeading from './components/PageHeading';

function NotFound() {
  const { t } = useSettings();
  return (
    <>
      <PageHeading title="404" crumb={t("Not found")} />

      <section className="section">
        <div className="container">
          <div className="empty-state">
            <i className="fa fa-circle-question" aria-hidden="true"></i>
            <h4>{t("This page does not exist")}</h4>
            <p>{t("The link may be broken or the page may have moved. Let us take you back home.")}</p>
            <div className="empty-state-actions">
              <Link to="/" className="store-btn store-btn-dark">
                {t("Back home")}
              </Link>
              <Link to="/products" className="text-link">
                {t("Browse products")}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default NotFound;
