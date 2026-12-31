// shipping destination
import React from 'react';
import { useCart } from 'react-use-cart';
import { useSettings } from '../Settings';
import { deliveryRates } from '../utils/format';

export default function Governorate({ value }) {
  const { t } = useSettings();
  const { updateCartMetadata } = useCart();

  return (
    <div className="shipping-destination">
      <label htmlFor="governorate">{t('Governorate')}</label>
      <select id="governorate" name="governorate" value={value}
        onChange={(event) => updateCartMetadata({ governorate: event.target.value })}>
        {Object.keys(deliveryRates).map((name) => (
          <option key={name} value={name}>{t(name)}</option>
        ))}
      </select>
    </div>
  );
}
