// stars
import React from 'react';

function Rating({ value = 0, showValue = true }) {
  const score = Number(value) || 0;
  const rounded = Math.round(score * 2) / 2;

  return (
    <span className="rating" aria-label={`Rated ${score.toFixed(1)} out of 5`}>
      {[1, 2, 3, 4, 5].map((star) => {
        let icon = 'fa-regular fa-star';
        if (rounded >= star) icon = 'fa fa-star';
        else if (rounded >= star - 0.5) icon = 'fa fa-star-half-stroke';
        return <i key={star} className={icon} aria-hidden="true"></i>;
      })}
      {showValue && <span className="rating-value">{score.toFixed(1)}</span>}
    </span>
  );
}

export default Rating;
