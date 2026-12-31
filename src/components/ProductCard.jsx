// product card
import React, { useEffect, useRef, useState } from 'react';
import { useSettings } from '../Settings';
import { Link } from 'react-router-dom';
import { useCart } from 'react-use-cart';
import { SaveButton } from './Wishlist';
import Rating from './Rating';

function ProductCard({ product }) {
  const { t, formatPrice } = useSettings();
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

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
      1
    );
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div className="col-lg-4 col-md-6">
      <div className="item store-card">
        <SaveButton product={product} />
        <Link to={`/details/${product.id}`} className="store-card-image">
          <img src={product.image} alt={t(product.title)} />
        </Link>

        <span className="category">{t(product.categoryLabel)}</span>

        <h4>
          <Link to={`/details/${product.id}`}>{t(product.title)}</Link>
        </h4>

        <ul>
          <li>
            {t("Rating:")} <Rating value={product.rating} />
          </li>
          <li>
            {t("Stock:")} <span>{product.stock} {t("left")}</span>
          </li>
        </ul>

        <div className="store-card-footer">
          <h6>{formatPrice(product.price)}</h6>
          <button type="button" className={`store-btn${added ? ' is-added' : ''}`} onClick={handleAdd}>
            {added ? (
              <>
                <i className="fa fa-check" aria-hidden="true"></i> {t("Added")}
              </>
            ) : (
              <>
                <i className="fa fa-cart-plus" aria-hidden="true"></i> {t("Add to Cart")}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
