// checkout page
import React, { useState } from 'react';
import { useSettings } from '../Settings';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from 'react-use-cart';
import { DiscountRow, useTotals } from '../components/Coupon';
import Governorate from '../components/Governorate';
import PageHeading from '../components/PageHeading';
import { WHATSAPP } from '../data/contact';
import { createOrderNumber, orderMessage, saveOrder, sendOrder } from '../utils/order';

const EMPTY_FORM = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postalCode: '',
  payment: 'cod',
  notes: ''
};

function validate(form) {
  const errors = {};

  if (form.fullName.trim().length < 3) errors.fullName = 'Please write your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) errors.email = 'Please write a valid email address.';
  if (!/^\+?[0-9][0-9\s\-()]{7,19}$/.test(form.phone.trim())) errors.phone = 'Please write a phone number we can call.';
  if (form.address.trim().length < 10) errors.address = 'Please write the street, building and apartment.';
  if (form.city.trim().length < 2) errors.city = 'Please write your city.';
  if (!/^[0-9]{4,6}$/.test(form.postalCode.trim())) errors.postalCode = 'Postal code should be 4 to 6 digits.';

  return errors;
}

function CheckoutPage() {
  const { t, formatPrice } = useSettings();
  const { items, isEmpty, cartTotal, emptyCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [pending, setPending] = useState(null);
  const placing = status === 'sending' || status === 'slow';

  const { governorate, shipping, discount, total } = useTotals();

  const update = (field) => (event) => {
    const { value } = event.target;
    setForm((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => {
      if (!previous[field]) return previous;
      const next = { ...previous };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (placing || isEmpty) return;
    setStatus('idle');
    const found = validate(form);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      const firstField = Object.keys(found)[0];
      const field = document.querySelector(`[name="${firstField}"]`);
      if (field) field.focus();
      return;
    }

    setStatus('sending');

    const order = {
      orderNumber: pending?.orderNumber || createOrderNumber(),
      placedAt: new Date().toISOString(),
      customer: {
        governorate,
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
        postalCode: form.postalCode.trim(),
        notes: form.notes.trim()
      },
      paymentMethod: form.payment === 'cod' ? 'Cash on delivery' : 'Card on delivery',
      items: items.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        itemTotal: item.itemTotal,
        image: item.image
      })),
      subtotal: cartTotal,
      discount,
      shipping,
      total
    };

    setPending(order);
    const timer = setTimeout(() => setStatus('slow'), 12000);
    const result = await sendOrder(order);
    clearTimeout(timer);
    if (result !== 'sent') {
      setStatus(result);
      return;
    }

    saveOrder(order);
    emptyCart();
    navigate('/order-confirmation', { state: { order } });
  };

  if (isEmpty && !placing) {
    return (
      <>
        <PageHeading title={t("Checkout")} crumb={t("Checkout")} />
        <section className="section">
          <div className="container">
            <div className="empty-state">
              <i className="fa fa-shopping-cart" aria-hidden="true"></i>
              <h4>{t("There is nothing to check out")}</h4>
              <p>{t("Your cart is empty, so there is no order to place yet.")}</p>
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
      <PageHeading title={t("Checkout")} crumb={t("Checkout")} />

      <section className="section">
        <div className="container">
          <div className="row">
            <div className="col-lg-7 col-md-12">
              <form className="form-card checkout-form" onSubmit={handleSubmit} noValidate>
                <h4>{t("Delivery details")}</h4>

                <fieldset disabled={placing}>
                  <div className="row">
                    <div className="col-md-6">
                      <label htmlFor="fullName">{t("Full name")}</label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={update('fullName')}
                        className={errors.fullName ? 'has-error' : ''}
                        placeholder={t("Hana Hassan")}
                      />
                      {errors.fullName && <span className="field-error">{t(errors.fullName)}</span>}
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="email">{t("Email")}</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={update('email')}
                        className={errors.email ? 'has-error' : ''}
                        placeholder="you@example.com"
                      />
                      {errors.email && <span className="field-error">{t(errors.email)}</span>}
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="phone">{t("Phone")}</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={update('phone')}
                        className={errors.phone ? 'has-error' : ''}
                        placeholder="+20 100 000 0000"
                      />
                      {errors.phone && <span className="field-error">{t(errors.phone)}</span>}
                    </div>

                    <div className="col-md-6">
                      <Governorate value={governorate} />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="city">{t("City")}</label>
                      <input
                        id="city"
                        name="city"
                        type="text"
                        value={form.city}
                        onChange={update('city')}
                        className={errors.city ? 'has-error' : ''}
                        placeholder={t("Cairo")}
                      />
                      {errors.city && <span className="field-error">{t(errors.city)}</span>}
                    </div>

                    <div className="col-md-12">
                      <label htmlFor="address">{t("Street address")}</label>
                      <input
                        id="address"
                        name="address"
                        type="text"
                        value={form.address}
                        onChange={update('address')}
                        className={errors.address ? 'has-error' : ''}
                        placeholder={t("12 El-Nasr Street, building 4, apartment 7")}
                      />
                      {errors.address && <span className="field-error">{t(errors.address)}</span>}
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="postalCode">{t("Postal code")}</label>
                      <input
                        id="postalCode"
                        name="postalCode"
                        type="text"
                        inputMode="numeric"
                        value={form.postalCode}
                        onChange={update('postalCode')}
                        className={errors.postalCode ? 'has-error' : ''}
                        placeholder="11511"
                      />
                      {errors.postalCode && <span className="field-error">{t(errors.postalCode)}</span>}
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="notes">{t("Delivery notes (optional)")}</label>
                      <input
                        id="notes"
                        name="notes"
                        type="text"
                        value={form.notes}
                        onChange={update('notes')}
                        placeholder={t("Ring the bell twice")}
                      />
                    </div>
                  </div>

                  <h4 className="form-subheading">{t("Payment")}</h4>

                  <div className="payment-options">
                    <label className={form.payment === 'cod' ? 'is_selected' : ''}>
                      <input
                        type="radio"
                        name="payment"
                        value="cod"
                        checked={form.payment === 'cod'}
                        onChange={update('payment')}
                      />
                      <span>
                        <strong>{t("Cash on delivery")}</strong>
                        <small>{t("Pay the courier when your order arrives.")}</small>
                      </span>
                    </label>

                    <label className={form.payment === 'card' ? 'is_selected' : ''}>
                      <input
                        type="radio"
                        name="payment"
                        value="card"
                        checked={form.payment === 'card'}
                        onChange={update('payment')}
                      />
                      <span>
                        <strong>{t("Card on delivery")}</strong>
                        <small>{t("The courier brings a card reader.")}</small>
                      </span>
                    </label>
                  </div>
                </fieldset>
                <button type="submit" disabled={placing} className="store-btn store-btn-dark checkout-submit">
                  {placing ? t('Sending…') : t('Place order ·')} {formatPrice(total)}
                </button>
                {status === 'inactive' && <p role="alert">{t('Order email is awaiting activation. Please contact the store.')}</p>}
                {status === 'error' && <p role="alert">{t('Could not confirm your order. Please try again.')}</p>}
                {status === 'slow' && <p role="status">{t('Still waiting for confirmation. Please do not submit twice.')}</p>}
                {status === 'timeout' && <p role="alert">{t('Confirmation timed out. Check with the store before retrying.')}</p>}
                {pending && !['idle', 'sending'].includes(status) && (
                  <a className="text-link" target="_blank" rel="noreferrer"
                    href={WHATSAPP + '?text=' + encodeURIComponent([pending.customer.fullName, pending.customer.phone, orderMessage(pending)].join('\n'))}>
                    {t('Check order on WhatsApp')} {pending.orderNumber}
                  </a>
                )}
              </form>
            </div>

            <div className="col-lg-5 col-md-12">
              <div className="summary-card">
                <h4>{t("Your order")}</h4>

                <ul className="summary-items">
                  {items.map((item) => (
                    <li key={item.id}>
                      <img src={item.image} alt={t(item.name)} loading="lazy" />
                      <div>
                        <span className="summary-item-name">{t(item.name)}</span>
                        <span className="summary-item-qty">{t("Qty")} {item.quantity}</span>
                      </div>
                      <span className="summary-item-total">{formatPrice(item.itemTotal)}</span>
                    </li>
                  ))}
                </ul>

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

                <Link to="/cart" className="text-link">
                  <i className="fa fa-arrow-left" aria-hidden="true"></i> {t("Edit your cart")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default CheckoutPage;
