// home banner
import React, { useEffect, useState } from 'react';
import { useSettings } from '../Settings';

const SLIDES = [
  {
    id: 1,
    city: 'Cairo,',
    country: 'Egypt',
    title: 'Refresh your home',
    subtitle: 'With furniture you love'
  },
  {
    id: 2,
    city: 'Alexandria,',
    country: 'Egypt',
    title: 'A fresh touch',
    subtitle: 'For every corner'
  },
  {
    id: 3,
    city: 'Giza,',
    country: 'Egypt',
    title: 'Explore our collection',
    subtitle: 'For a cosy home'
  }
];

function Banner() {
  const { t } = useSettings();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const move = (step) => setIndex((current) => (current + step + SLIDES.length) % SLIDES.length);
  const slide = SLIDES[index];

  return (
    <div className="main-banner">
      <div className={`item item-${slide.id} banner-slide`} key={slide.id}>
        <div className="header-text">
          <span className="category">
            {t(slide.city)} <em>{t(slide.country)}</em>
          </span>
          <h2>{t(slide.title)}<br />{t(slide.subtitle)}</h2>
        </div>
      </div>

      <div className="owl-nav">
        <div
          className="owl-prev"
          role="button"
          tabIndex={0}
          aria-label={t("Previous slide")}
          onClick={() => move(-1)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') move(-1);
          }}
        >
          <span>
            <i className="fa fa-angle-left" aria-hidden="true"></i>
          </span>
        </div>
        <div
          className="owl-next"
          role="button"
          tabIndex={0}
          aria-label={t("Next slide")}
          onClick={() => move(1)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') move(1);
          }}
        >
          <span>
            <i className="fa fa-angle-right" aria-hidden="true"></i>
          </span>
        </div>
      </div>

      <div className="owl-dots">
        {SLIDES.map((item, position) => (
          <button
            type="button"
            key={item.id}
            className={`owl-dot${position === index ? ' active' : ''}`}
            aria-label={`Go to slide ${position + 1}`}
            onClick={() => setIndex(position)}
          />
        ))}
      </div>
    </div>
  );
}

export default Banner;
