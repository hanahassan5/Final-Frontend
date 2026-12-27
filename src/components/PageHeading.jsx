// page title
import React from 'react';
import { useSettings } from '../Settings';
import { Link } from 'react-router-dom';

function PageHeading({ title, crumb }) {
  const { t } = useSettings();
  return (
    <div className="page-heading">
      <div className="container">
        <span>
          <Link to="/">{t("Home")}</Link> / {crumb || title}
        </span>
        <h3>{title}</h3>
      </div>
    </div>
  );
}

export default PageHeading;
