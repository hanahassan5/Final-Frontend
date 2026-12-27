// layout
import React from 'react';
import { SettingsProvider } from './Settings';
import { Outlet } from 'react-router-dom';
import Preloader from './temp/Preloader';
import SubNav from './temp/SubNav';
import Navbar from './temp/Navbar';
import Footer from './temp/Footer';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <SettingsProvider>
      <ScrollToTop />
      <Preloader />
      <SubNav />
      <Navbar />
      <Outlet />
      <Footer />
    </SettingsProvider>
  );
}

export default App;
