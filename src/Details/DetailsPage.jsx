// details page
import React, { useEffect, useState } from 'react';
import { useSettings } from '../Settings';
import { Link, useParams } from 'react-router-dom';
import { useCart } from 'react-use-cart';
import PageHeading from '../components/PageHeading';
import ProductCard from '../components/ProductCard';
import QuantityStepper from '../components/QuantityStepper';
import { SaveButton } from '../components/Wishlist';
import Rating from '../components/Rating';
import { useProducts } from '../data/AllData';

function DetailsPage() {
  const { t, formatPrice } = useSettings();
  const { id } = useParams();
  const { products } = useProducts();
  const { addItem } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);

  const product = products.find((item) => String(item.id) === String(id));

  useEffect(() => {
    setQuantity(1);
    setActiveImage(0);
    setAdded(false);
  }, [id]);

  useEffect(() => {
    if (!added) return undefined;
    const timer = setTimeout(() => setAdded(false), 1600);
    return () => clearTimeout(timer);
  }, [added]);

  if (!product) {
    return (
      <>
        <PageHeading title={t("Product not found")} crumb={t("Not found")} />
        <section className="section">
          <div className="container">
            <div className="empty-state">
              <i className="fa fa-magnifying-glass" aria-hidden="true"></i>
              <h4>{t("We could not find this product")}</h4>
              <p>{t("The link may be old, or the product is no longer in the catalogue.")}</p>
              <Link to="/products" className="store-btn store-btn-dark">
                {t("Back to products")}
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  const images = [product.image, ...(product.gallery || [])];
  const related = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);

  const handleAdd = () => {
    addItem(
      {
        id: product.id,
        name: product.title,
        price: product.price,
        image: product.image,
        categoryLabel: product.categoryLabel,
        slug: product.slug,
        stock: product.stock
      },
      quantity
    );
    setAdded(true);
  };

  return (
    <>
      <PageHeading title={t("Product Details")} crumb={t(product.title)} />

      <section className="section single-property">
        <div className="container">
          <Link to="/products" className="back-link">
            <i className="fa fa-arrow-left" aria-hidden="true"></i> {t("Back to products")}
          </Link>

          <div className="row">
            <div className="col-lg-7 col-md-12">
              <div className="product-main-image">
                <img src={images[activeImage]} alt={t(product.title)} />
              </div>

              {images.length > 1 && (
                <div className="product-gallery">
                  {images.map((image, index) => (
                    <button
                      type="button"
                      key={image}
                      className={index === activeImage ? 'is_active' : ''}
                      onClick={() => setActiveImage(index)}
                      aria-label={`Show image ${index + 1}`}
                    >
                      <img src={image} alt={`${t(product.title)} view ${index + 1}`} loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="col-lg-5 col-md-12">
              <div className="product-panel">
                <span className="category">{t(product.categoryLabel)}</span>
                <h3>{t(product.title)}</h3>

                <div className="product-rating">
                  <Rating value={product.rating} />
                  <span className="product-stock">
                    {product.stock > 0 ? `${product.stock} ${t("available")}` : t("Out of stock")}
                  </span>
                </div>

                <div className="product-price">{formatPrice(product.price)}</div>

                <p className="product-description">{t(product.description)}</p>

                <div className="product-actions">
                  <QuantityStepper value={quantity} min={1} max={Math.max(1, product.stock)} onChange={setQuantity} />
                  <button
                    type="button"
                    className={`store-btn store-btn-dark${added ? ' is-added' : ''}`}
                    onClick={handleAdd}
                    disabled={product.stock <= 0}
                  >
                    {added ? (
                      <>
                        <i className="fa fa-check" aria-hidden="true"></i> {t("Added to cart")}
                      </>
                    ) : (
                      <>
                        <i className="fa fa-cart-plus" aria-hidden="true"></i> {t("Add to Cart")}
                      </>
                    )}
                  </button>
                </div>

                <div className="product-actions-secondary">
                  <SaveButton product={product} />
                  <Link to="/cart" className="text-link">
                    {t("View cart")} <i className="fa fa-arrow-right" aria-hidden="true"></i>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="row product-details-row">
            <div className="col-lg-7 col-md-12">
              <div className="section-heading">
                <h6>{t("About this piece")}</h6>
                <h2>{t("Details & description")}</h2>
              </div>
              <p>{t(product.description)}</p>
              <p>
                {t("Every order is packed by hand. If you are not sure this piece fits your room, message us on the contact page and we will send you the exact dimensions and finish samples.")}
              </p>
            </div>

            <div className="col-lg-5 col-md-12">
              <div className="info-table">
                <ul>
                  <li>
                    <h4>
                      {t("Brand")} <br />
                      <span>{product.brand}</span>
                    </h4>
                  </li>
                  <li>
                    <h4>
                      {t("SKU")} <br />
                      <span>{product.sku}</span>
                    </h4>
                  </li>
                  <li>
                    <h4>
                      {t("Warranty")} <br />
                      <span>{t(product.warranty)}</span>
                    </h4>
                  </li>
                  <li>
                    <h4>
                      {t("Shipping")} <br />
                      <span>{t(product.shipping)}</span>
                    </h4>
                  </li>
                  <li>
                    <h4>
                      {t("Returns")} <br />
                      <span>{t(product.returnPolicy)}</span>
                    </h4>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section related-products">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="section-heading">
                  <h6>{t("Keep looking")}</h6>
                  <h2>
                    {t("You may also")} <em>{t("like")}</em>
                  </h2>
                </div>
              </div>
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export default DetailsPage;
