// price and shipping
const currency = {
  en: new Intl.NumberFormat('en-EG', { style: 'currency', currency: 'EGP' }),
  ar: new Intl.NumberFormat('ar-EG', { style: 'currency', currency: 'EGP' })
};

export function formatPrice(value, language) {
  const number = Number(value) || 0;
  return currency[language].format(number);
}

export const FREE_SHIPPING_FROM = 200;
export const FLAT_SHIPPING = 15;

export function shippingFor(subtotal) {
  const amount = Number(subtotal) || 0;
  if (amount <= 0) return 0;
  return amount >= FREE_SHIPPING_FROM ? 0 : FLAT_SHIPPING;
}

export function totalFor(subtotal) {
  return (Number(subtotal) || 0) + shippingFor(subtotal);
}
