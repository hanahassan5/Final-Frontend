// cart discount
import React, { useState } from 'react';
import { useCart } from 'react-use-cart';
import { useSettings } from '../Settings';
import { shippingFor } from '../utils/format';

const CODE = 'VILLA10';

export function useTotals() {
  const { cartTotal, metadata } = useCart();
  const governorate = metadata?.governorate || 'Cairo';
  const shipping = shippingFor(cartTotal, governorate);
  const discount = metadata?.coupon === CODE ? Math.round(cartTotal * 10) / 100 : 0;
  return { governorate, shipping, discount, total: Number((cartTotal - discount + shipping).toFixed(2)) };
}

export function Coupon() {
  const { t } = useSettings();
  const { metadata, updateCartMetadata } = useCart();
  const [code, setCode] = useState('');
  const [invalid, setInvalid] = useState(false);
  const applied = metadata?.coupon === CODE;

  function submit(event) {
    event.preventDefault();
    if (!applied && code.trim().toUpperCase() !== CODE) {
      setInvalid(true);
      return;
    }
    updateCartMetadata({ coupon: applied ? null : CODE });
    setCode('');
    setInvalid(false);
  }

  return (
    <form className="coupon-form" onSubmit={submit}>
      <label htmlFor="coupon">{t('Discount code')}</label>
      <div>
        <input id="coupon" dir="ltr" value={applied ? CODE : code} disabled={applied}
          onChange={(event) => {
            setCode(event.target.value);
            setInvalid(false);
          }} />
        <button type="submit" className="store-btn">{t(applied ? 'Remove' : 'Apply')}</button>
      </div>
      {invalid && <span role="alert">{t('Invalid coupon code.')}</span>}
      {!applied && <small>{t('Use VILLA10 for 10% off.')}</small>}
    </form>
  );
}

export function DiscountRow({ discount }) {
  const { t, formatPrice } = useSettings();
  if (!discount) return null;
  return <li><span>{t('Discount')} · {CODE}</span><bdi>−{formatPrice(discount)}</bdi></li>;
}
