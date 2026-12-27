// scroll
import React, { useEffect, useState } from 'react';
import { useSettings } from '../Settings';
import { useLocation } from 'react-router-dom';

function ScrollToTop() {
  const { t } = useSettings();
  const { pathname } = useLocation();
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setShowButton(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!showButton) return null;

  return (
    <button
      type="button"
      className="back-to-top"
      aria-label={t("Back to top")}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <i className="fa fa-angle-up" aria-hidden="true"></i>
    </button>
  );
}

export default ScrollToTop;
