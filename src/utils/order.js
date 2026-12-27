// last order
const STORAGE_KEY = 'villa-last-order';

export function createOrderNumber() {
  const random = Math.floor(100000 + Math.random() * 900000);
  return `VA-${random}`;
}

export function saveOrder(order) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(order));
  } catch (error) {
  }
}

export function readLastOrder() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    return null;
  }
}
