// home page
import React from 'react';
import { useSettings } from '../Settings';
import { Link } from 'react-router-dom';
import Banner from './Banner';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../data/AllData';

const ROOMS = [
  { name: 'Furniture', image: process.env.PUBLIC_URL + '/assets/images/deal-01.jpg' },
  { name: 'Home Decor', image: process.env.PUBLIC_URL + '/assets/images/featured.jpg' },
  { name: 'Kitchen', image: process.env.PUBLIC_URL + '/assets/images/deal-02.jpg' }
];

function Home() {
  const { t } = useSettings();
  const { products } = useProducts();
  const featured = products.filter((product) => product.featured).slice(0, 6);

  return (
    <>
      <Banner />

      <section className="section home-featured">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-heading">
                <h6>{t("Villa Store")}</h6>
                <h2>
                  {t("Our featured")} <em>{t("pieces")}</em> {t("for your home")}
                </h2>
              </div>
            </div>

            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}

            <div className="col-lg-12">
              <div className="center-button">
                <Link to="/products" className="store-btn store-btn-dark">
                  {t("Browse all products")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section home-categories">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-heading">
                <h6>{t("Collections")}</h6>
                <h2>
                  {t("Shop by")} <em>{t("room")}</em>
                </h2>
              </div>
            </div>

            {ROOMS.map((room) => (
              <div className="col-lg-4 col-md-6" key={room.name}>
                <Link to={`/products?category=${encodeURIComponent(room.name)}`} className="category-tile">
                  <img src={room.image} alt={room.name} />
                  <span>{t(room.name)}</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section home-perks">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-md-6">
              <div className="perk-card">
                <i className="fa fa-truck-fast" aria-hidden="true"></i>
                <h4>{t("Free delivery from EGP 200")}</h4>
                <p>{t("Orders from EGP 200 are delivered free inside Cairo and Giza within three days.")}</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="perk-card">
                <i className="fa fa-rotate-left" aria-hidden="true"></i>
                <h4>{t("30-day returns")}</h4>
                <p>{t("Changed your mind? Send it back within 30 days and we refund the full amount.")}</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-12">
              <div className="perk-card">
                <i className="fa fa-headset" aria-hidden="true"></i>
                <h4>{t("Advice from real people")}</h4>
                <p>{t("Message us any day between 10am and 8pm and we will help you choose the right piece.")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
