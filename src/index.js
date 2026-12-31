// app routes
import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { CartProvider } from 'react-use-cart';

import App from './App';
import { AllData } from './data/AllData';
import Home from './Home/Home';
import ProductPage from './products/ProductPage';
import DetailsPage from './Details/DetailsPage';
import CartPage from './Cart/CartPage';
import CheckoutPage from './Checkout/CheckoutPage';
import OrderConfirmation from './Checkout/OrderConfirmation';
import AboutPage from './About/AboutPage';
import ContactPage from './Contact/ContactPage';
import WishlistPage from './products/WishlistPage';
import SizeGuide from './Guide/SizeGuide';
import FAQ from './Guide/FAQ';
import NotFound from './NotFound';
import './styles/store.css';
import './Home/storefront.css';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'products', element: <ProductPage /> },
      { path: 'details/:id', element: <DetailsPage /> },
      { path: 'cart', element: <CartPage /> },
      { path: 'checkout', element: <CheckoutPage /> },
      { path: 'order-confirmation', element: <OrderConfirmation /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'wishlist', element: <WishlistPage /> },
      { path: 'size-guide', element: <SizeGuide /> },
      { path: 'faq', element: <FAQ /> },
      { path: '*', element: <NotFound /> }
    ]
  }
], { basename: process.env.PUBLIC_URL || '/' });

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <AllData>
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  </AllData>
);
