// order confirmation
import React from 'react';
import { useSettings } from '../Settings';
import { Link, useLocation } from 'react-router-dom';
import { DiscountRow } from '../components/Coupon';
import PageHeading from '../components/PageHeading';
import { readLastOrder } from '../utils/order';

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

function OrderConfirmation() {
  const { t, formatPrice } = useSettings();
  const location = useLocation();
  const order = location.state && location.state.order ? location.state.order : readLastOrder();

  if (!order) {
    return (
      <>
        <PageHeading title={t("Order Confirmation")} crumb={t("Confirmation")} />
        <section className="section">
          <div className="container">
            <div className="empty-state">
              <i className="fa fa-circle-check" aria-hidden="true"></i>
              <h4>{t("No recent order found")}</h4>
              <p>{t("Place an order and its confirmation will appear on this page.")}</p>
              <Link to="/products" className="store-btn store-btn-dark">
                {t("Browse products")}
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHeading title={t("Order Confirmation")} crumb={t("Confirmation")} />

      <section className="section">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 col-md-12">
              <div className="confirmation-card">
                <div className="confirmation-icon">
                  <i className="fa fa-circle-check" aria-hidden="true"></i>
                </div>

                <h3>{t("Thank you,")} {order.customer.fullName.split(' ')[0]}!</h3>
                <p className="confirmation-lead">
                  {t("Your order is confirmed. We will call you on")} {order.customer.phone} {t("before the delivery to agree on a time.")}
                </p>

                <div className="confirmation-number">
                  <span>{t("Order number")}</span>
                  <strong>{order.orderNumber}</strong>
                </div>

                <ul className="confirmation-meta">
                  <li>
                    <span>{t("Placed on")}</span>
                    <strong>{formatDate(order.placedAt)}</strong>
                  </li>
                  <li>
                    <span>{t("Payment")}</span>
                    <strong>{t(order.paymentMethod)}</strong>
                  </li>
                  <li>
                    <span>{t("Delivering to")}</span>
                    <strong>
                      {order.customer.address}, {order.customer.city} {order.customer.governorate && t(order.customer.governorate)} {order.customer.postalCode}
                    </strong>
                  </li>
                </ul>

                <ul className="confirmation-items">
                  {order.items.map((item) => (
                    <li key={item.id}>
                      <img src={item.image} alt={t(item.name)} loading="lazy" />
                      <div>
                        <span className="summary-item-name">{t(item.name)}</span>
                        <span className="summary-item-qty">
                          {item.quantity} × {formatPrice(item.price)}
                        </span>
                      </div>
                      <span className="summary-item-total">{formatPrice(item.itemTotal)}</span>
                    </li>
                  ))}
                </ul>

                <ul className="summary-list">
                  <li>
                    <span>{t("Subtotal")}</span>
                    <span>{formatPrice(order.subtotal)}</span>
                  </li>
                  <DiscountRow discount={order.discount} />
                  <li>
                    <span>{t("Shipping")}</span>
                    <span>{order.shipping === 0 ? t("Free") : formatPrice(order.shipping)}</span>
                  </li>
                  <li className="summary-total">
                    <span>{t("Total paid")}</span>
                    <span>{formatPrice(order.total)}</span>
                  </li>
                </ul>

                <div className="confirmation-actions">
                  <Link to="/products" className="store-btn store-btn-dark">
                    {t("Continue shopping")}
                  </Link>
                  <Link to="/contact" className="text-link">
                    {t("Need help with this order?")}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default OrderConfirmation;
