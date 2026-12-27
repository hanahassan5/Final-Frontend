// top bar
import React from 'react';
import { STORE_EMAIL } from '../data/contact';
import { useSettings } from '../Settings';

function SubNav() {
  const { t } = useSettings();
  return (
    <div className="sub-header">
      <div className="container">
        <div className="row">
          <div className="col-lg-8 col-md-8">
            <ul className="info">
              <li>
                <i className="fa fa-envelope" aria-hidden="true"></i> <a dir="ltr" href={`mailto:${STORE_EMAIL}`}>{STORE_EMAIL}</a>
              </li>
              <li>
                <i className="fa fa-map" aria-hidden="true"></i> {t("12 El-Nasr Street, Nasr City, Cairo")}
              </li>
            </ul>
          </div>
          <div className="col-lg-4 col-md-4">
            <ul className="social-links">
              <li>
                <a href="#facebook" aria-label={t("Facebook")}>
                  <i className="fab fa-facebook" aria-hidden="true"></i>
                </a>
              </li>
              <li>
                <a href="#twitter" aria-label={t("Twitter")}>
                  <i className="fab fa-twitter" aria-hidden="true"></i>
                </a>
              </li>
              <li>
                <a href="#linkedin" aria-label={t("LinkedIn")}>
                  <i className="fab fa-linkedin" aria-hidden="true"></i>
                </a>
              </li>
              <li>
                <a href="#instagram" aria-label={t("Instagram")}>
                  <i className="fab fa-instagram" aria-hidden="true"></i>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SubNav;
