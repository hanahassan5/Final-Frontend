// quantity
import React from 'react';
import { useSettings } from '../Settings';

function QuantityStepper({ value, min = 1, max = 99, onChange, small = false }) {
  const { t } = useSettings();
  const clamp = (next) => Math.min(max, Math.max(min, next));

  return (
    <div className={`qty-stepper${small ? ' qty-stepper-small' : ''}`}>
      <button
        type="button"
        aria-label={t("Decrease quantity")}
        onClick={() => onChange(clamp(value - 1))}
        disabled={value <= min}
      >
        <i className="fa fa-minus" aria-hidden="true"></i>
      </button>
      <span aria-live="polite">{value}</span>
      <button
        type="button"
        aria-label={t("Increase quantity")}
        onClick={() => onChange(clamp(value + 1))}
        disabled={value >= max}
      >
        <i className="fa fa-plus" aria-hidden="true"></i>
      </button>
    </div>
  );
}

export default QuantityStepper;
