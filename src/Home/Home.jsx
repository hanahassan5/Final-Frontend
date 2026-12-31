// home page
import React from 'react';
import { FREE_SHIPPING_OVER, MIN_SHIPPING } from '../utils/format';
import { useSettings } from '../Settings';
import { Link } from 'react-router-dom';
import Banner from './Banner';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../data/AllData';

const ROOMS = [
  { name: 'Furniture', image: process.env.PUBLIC_URL + '/assets/images/villa-furniture.jpg' },
  { name: 'Home Decor', image: process.env.PUBLIC_URL + '/assets/images/villa-decor.jpg' },
  { name: 'Kitchen', image: process.env.PUBLIC_URL + '/assets/images/villa-kitchen.jpg' }
];

function Home() {
  const { t, language } = useSettings();
  const threshold = FREE_SHIPPING_OVER.toLocaleString(language === 'ar' ? 'ar-EG' : 'en-EG');
  const { products } = useProducts();
  const featured = products.filter((product) => product.featured).slice(0, 6);

  return (
    <>
      <Banner />

      <section className="villa-wrap villa-section">
        <div className="villa-heading">
          <h2>{t('Shop by category')}</h2>
          <Link to="/products">{t('View all products')} <i className="fa fa-arrow-right" aria-hidden="true" /></Link>
        </div>
        <div className="villa-rooms">
          {ROOMS.map((room) => (
            <Link to={`/products?category=${encodeURIComponent(room.name)}`} className="category-tile" key={room.name}>
              <img src={room.image} alt="" />
              <span>{t(room.name)} <i className="fa fa-arrow-right" aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="villa-wrap villa-section">
        <div className="villa-heading">
          <h2>{t('Our favourites')}</h2>
          <Link to="/wishlist">{t('Wishlist')} <i className="fa-regular fa-heart" aria-hidden="true" /></Link>
        </div>
        <div className="row">
          {featured.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      <section className="section home-perks">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-md-6">
              <div className="perk-card">
                <i className="fa fa-truck-fast" aria-hidden="true"></i>
                <h4>{t('Free delivery over EGP {amount}').replace('{amount}', threshold)}</h4>
                <p>{t('Delivery starts at EGP {fee} and varies by governorate.').replace('{fee}', MIN_SHIPPING.toLocaleString(language === 'ar' ? 'ar-EG' : 'en-EG'))}</p>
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
