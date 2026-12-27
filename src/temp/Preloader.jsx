// preloader
import React, { useEffect, useState } from 'react';

function Preloader() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 450);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div id="js-preloader" className={`js-preloader${loaded ? ' loaded' : ''}`} aria-hidden="true">
      <div className="preloader-inner">
        <span className="dot"></span>
        <div className="dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  );
}

export default Preloader;
