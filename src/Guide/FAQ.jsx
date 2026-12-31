// shopping questions
import React from 'react';
import { Link } from 'react-router-dom';
import { useSettings } from '../Settings';
import PageHeading from '../components/PageHeading';
import { FREE_SHIPPING_OVER, MIN_SHIPPING } from '../utils/format';

export default function FAQ() {
  const { t, formatPrice } = useSettings();
  const questions = [
    [t('How much is delivery?'), t('Free delivery on orders over') + ' ' + formatPrice(FREE_SHIPPING_OVER) + '. ' + t('Delivery costs vary by governorate, starting at') + ' ' + formatPrice(MIN_SHIPPING) + '.'],
    [t('When do I pay?'), t('Choose cash or card at checkout and pay the courier on delivery.')],
    [t('How do I use a coupon?'), t('Enter VILLA10 in your cart for 10% off the products. Shipping is calculated before the discount.')],
    [t('Where can I find my order number?'), t('Open your latest confirmation on the same device and browser.'), '/order-confirmation', t('Order Confirmation')],
    [t('Will my furniture fit?'), t('Check the space in your room and the route from the entrance.'), '/size-guide', t('Size guide')],
    [t('How do I request a return?'), t('Send us your order number and the name of the item you want to return.'), '/contact', t('Contact Us')]
  ];

  return (
    <>
      <PageHeading title={t('Frequently asked questions')} />
      <section className="section container shop-guide">
        {questions.map(([question, answer, path, label]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
            {path && <Link className="text-link" to={path}>{label}</Link>}
          </details>
        ))}
      </section>
    </>
  );
}
