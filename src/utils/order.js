// order email
import { sendStoreEmail } from '../data/contact';

export function orderMessage(order) {
  const { customer, items, orderNumber } = order;
  const products = items.map((item) =>
    '#' + item.id + ' ' + item.name + ' | ' + item.quantity + ' × ' + item.price + ' = ' + item.itemTotal + ' EGP'
  );

  return [
    'رقم الطلب: ' + orderNumber,
    'تاريخ الطلب: ' + new Date(order.placedAt).toLocaleString('ar-EG', { timeZone: 'Africa/Cairo' }),
    'المحافظة: ' + customer.governorate,
    'المدينة: ' + customer.city,
    'عنوان التوصيل: ' + customer.address,
    'الرمز البريدي: ' + customer.postalCode,
    'ملاحظات التوصيل: ' + (customer.notes || 'لا توجد'),
    'الدفع: ' + order.paymentMethod,
    '',
    'المنتجات:',
    ...products,
    '',
    'قيمة المنتجات: ' + order.subtotal + ' EGP',
    ...(order.discount ? ['خصم VILLA10: ' + order.discount + ' EGP'] : []),
    'الشحن: ' + order.shipping + ' EGP',
    'الإجمالي: ' + order.total + ' EGP'
  ].join('\n');
}

export function sendOrder(order) {
  return sendStoreEmail({
    _subject: 'Villa Store | New order ' + order.orderNumber,
    name: order.customer.fullName,
    email: order.customer.email,
    phone: order.customer.phone,
    message: orderMessage(order)
  });
}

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
