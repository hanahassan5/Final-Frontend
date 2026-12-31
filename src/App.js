// layout
import React from 'react';
import { SettingsProvider } from './Settings';
import { WishlistProvider } from './components/Wishlist';
import { Outlet } from 'react-router-dom';
import Preloader from './temp/Preloader';
import SubNav from './temp/SubNav';
import Navbar from './temp/Navbar';
import Footer from './temp/Footer';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <SettingsProvider>
      <WishlistProvider>
        <ScrollToTop />
        <Preloader />
        <SubNav />
        <Navbar />
        <Outlet />
        <Footer />
      </WishlistProvider>
    </SettingsProvider>
  );
}

export default App;
