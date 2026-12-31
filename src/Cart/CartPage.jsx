// cart page
import React from 'react';
import { useSettings } from '../Settings';
import { Link } from 'react-router-dom';
import { useCart } from 'react-use-cart';
import { Coupon, DiscountRow, useTotals } from '../components/Coupon';
import Governorate from '../components/Governorate';
import PageHeading from '../components/PageHeading';
import QuantityStepper from '../components/QuantityStepper';
import { FREE_SHIPPING_OVER } from '../utils/format';

function CartPage() {
  const { t, formatPrice } = useSettings();
  const { items, updateItemQuantity, removeItem, emptyCart, isEmpty, cartTotal, totalItems } = useCart();

  const { governorate, shipping, discount, total } = useTotals();

  return (
    <>
      <PageHeading title={t("Your Cart")} crumb={t("Cart")} />

      <section className="section">
        <div className="container">
          {isEmpty ? (
            <div className="empty-state">
              <i className="fa fa-shopping-cart" aria-hidden="true"></i>
              <h4>{t("Your cart is empty")}</h4>
              <p>{t("Add a piece you like and it will show up here.")}</p>
              <Link to="/products" className="store-btn store-btn-dark">
                {t("Start shopping")}
              </Link>
            </div>
          ) : (
            <div className="row">
              <div className="col-lg-8 col-md-12">
                <div className="cart-card">
                  <div className="cart-card-head">
                    <h4>
                      {totalItems} {t("item")}{totalItems === 1 ? '' : 's'} {t("in your cart")}
                    </h4>
                    <button type="button" className="text-button" onClick={emptyCart}>
                      {t("Clear cart")}
                    </button>
                  </div>

                  <ul className="cart-list">
                    {items.map((item) => (
                      <li key={item.id} className="cart-row">
                        <Link to={`/details/${item.id}`} className="cart-row-image">
                          <img src={item.image} alt={t(item.name)} loading="lazy" />
                        </Link>

                        <div className="cart-row-info">
                          <span className="category">{t(item.categoryLabel)}</span>
                          <h5>
                            <Link to={`/details/${item.id}`}>{t(item.name)}</Link>
                          </h5>
                          <span className="cart-unit-price">{formatPrice(item.price)} {t("each")}</span>
                        </div>

                        <div className="cart-row-qty">
                          <QuantityStepper
                            small
                            value={item.quantity}
                            min={1}
                            max={item.stock || 99}
                            onChange={(value) => updateItemQuantity(item.id, value)}
                          />
                        </div>

                        <div className="cart-row-total">{formatPrice(item.itemTotal)}</div>

                        <button
                          type="button"
                          className="cart-row-remove"
                          aria-label={`Remove ${t(item.name)}`}
                          onClick={() => removeItem(item.id)}
                        >
                          <i className="fa fa-trash" aria-hidden="true"></i>
                        </button>
                      </li>
                    ))}
                  </ul>

                  <div className="cart-card-foot">
                    <Link to="/products" className="text-link">
                      <i className="fa fa-arrow-left" aria-hidden="true"></i> {t("Continue shopping")}
                    </Link>
                  </div>
                </div>
              </div>

              <div className="col-lg-4 col-md-12">
                <div className="summary-card">
                  <h4>{t("Order summary")}</h4>

                  <Governorate value={governorate} />
                  <Coupon />
                  <ul className="summary-list">
                    <li>
                      <span>{t("Subtotal")}</span>
                      <span>{formatPrice(cartTotal)}</span>
                    </li>
                    <DiscountRow discount={discount} />
                    <li>
                      <span>{t("Shipping")}</span>
                      <span>{shipping === 0 ? t("Free") : formatPrice(shipping)}</span>
                    </li>
                    <li className="summary-total">
                      <span>{t("Total")}</span>
                      <span>{formatPrice(total)}</span>
                    </li>
                  </ul>

                  {shipping > 0 && (
                    <p className="summary-note">
                      {t('Free delivery on orders over')} {formatPrice(FREE_SHIPPING_OVER)}
                    </p>
                  )}

                  <Link to="/checkout" className="store-btn store-btn-dark summary-button">
                    {t("Proceed to checkout")}
                  </Link>

                  <p className="summary-small">{t("Taxes are included. Delivery inside Egypt.")}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default CartPage;
