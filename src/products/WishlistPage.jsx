// wishlist page
import React from 'react';
import { Link } from 'react-router-dom';
import { useSettings } from '../Settings';
import { useProducts } from '../data/AllData';
import { useWishlist } from '../components/Wishlist';
import PageHeading from '../components/PageHeading';
import ProductCard from '../components/ProductCard';

export default function WishlistPage() {
  const { t } = useSettings();
  const { ids } = useWishlist();
  const { products } = useProducts();
  const saved = products.filter((product) => ids.includes(product.id));

  return (
    <>
      <PageHeading title={t('Wishlist')} />
      <section className="section container">
        {saved.length ? (
          <div className="row">
            {saved.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <div className="empty-state">
            <h4>{t('Your wishlist is empty')}</h4>
            <p>{t('Tap the heart on a product to save it on this device.')}</p>
            <Link className="store-btn" to="/products">{t('Browse products')}</Link>
          </div>
        )}
      </section>
    </>
  );
}
