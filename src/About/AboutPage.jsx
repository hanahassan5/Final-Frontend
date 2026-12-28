// about page
import React from 'react';
import { useSettings } from '../Settings';
import { Link } from 'react-router-dom';
import PageHeading from '../components/PageHeading';

function AboutPage() {
  const { t } = useSettings();
  return (
    <>
      <PageHeading title={t("About Us")} crumb={t("About")} />

      <section className="section about-page">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 col-md-12">
              <div className="about-image">
                <img src={process.env.PUBLIC_URL + '/assets/images/featured.jpg'} alt={t("A calm living room styled by Villa Store")} />
              </div>
            </div>

            <div className="col-lg-6 col-md-12">
              <div className="section-heading">
                <h6>{t("Our story")}</h6>
                <h2>
                  {t("Furniture chosen with")} <em>{t("care")}</em>
                </h2>
              </div>
              <p>
                {t("Villa Store started as a small furniture workshop in Cairo. We kept the same idea as we grew: a home should feel calm, and every piece in it should earn its place.")}
              </p>
              <p>
                {t("We work with local carpenters and a few trusted workshops abroad. Each collection is small on purpose, so we can check the wood, the fabric and the finish before anything reaches your door.")}
              </p>

              <ul className="about-points">
                <li>
                  <i className="fa fa-check" aria-hidden="true"></i> {t("Real materials, no particle board hidden under a veneer")}
                </li>
                <li>
                  <i className="fa fa-check" aria-hidden="true"></i> {t("Prices written on every product, no surprise fees at checkout")}
                </li>
                <li>
                  <i className="fa fa-check" aria-hidden="true"></i> {t("Delivery and assembly inside Cairo and Giza")}
                </li>
              </ul>
            </div>
          </div>

          <div className="row about-facts">
            <div className="col-lg-4 col-md-4">
              <div className="fact">
                <h2>12</h2>
                <p>{t("Years making furniture")}</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-4">
              <div className="fact">
                <h2>4,800</h2>
                <p>{t("Homes furnished")}</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-4">
              <div className="fact">
                <h2>20</h2>
                <p>{t("Pieces in the current collection")}</p>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-12">
              <div className="center-button">
                <Link to="/products" className="store-btn store-btn-dark">
                  {t("See the collection")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutPage;
