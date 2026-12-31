// price and shipping
const currency = {
  en: new Intl.NumberFormat('en-EG', { style: 'currency', currency: 'EGP' }),
  ar: new Intl.NumberFormat('ar-EG', { style: 'currency', currency: 'EGP' })
};

export function formatPrice(value, language) {
  const number = Number(value) || 0;
  return currency[language].format(number);
}

export const FREE_SHIPPING_OVER = 2000;
export const deliveryRates = {
  "Cairo": 75,
  "Giza": 75,
  "Alexandria": 85,
  "Qalyubia": 85,
  "Sharqia": 85,
  "Monufia": 85,
  "Gharbia": 85,
  "Beheira": 85,
  "Dakahlia": 85,
  "Faiyum": 85,
  "Beni Suef": 85,
  "Damietta": 95,
  "Kafr El Sheikh": 95,
  "Port Said": 95,
  "Suez": 95,
  "Ismailia": 95,
  "Minya": 95,
  "Asyut": 95,
  "Sohag": 110,
  "Qena": 110,
  "Luxor": 110,
  "Aswan": 110,
  "Red Sea": 110,
  "Matrouh": 110,
  "New Valley": 125,
  "North Sinai": 125,
  "South Sinai": 125
};

export const MIN_SHIPPING = Math.min(...Object.values(deliveryRates));

export function shippingFor(subtotal, governorate) {
  const amount = Number(subtotal) || 0;
  if (amount <= 0) return 0;
  return amount > FREE_SHIPPING_OVER ? 0 : deliveryRates[governorate] ?? MIN_SHIPPING;
}
