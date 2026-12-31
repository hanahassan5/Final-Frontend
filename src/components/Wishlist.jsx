// saved products
import React, { createContext, useContext, useState } from 'react';
import { useSettings } from '../Settings';

const Wishlist = createContext([]);

export function WishlistProvider({ children }) {
  const [ids, setIds] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('villa-wishlist'));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  function toggle(id) {
    const next = ids.includes(id) ? ids.filter((value) => value !== id) : [...ids, id];
    setIds(next);
    localStorage.setItem('villa-wishlist', JSON.stringify(next));
  }

  return <Wishlist.Provider value={{ ids, toggle }}>{children}</Wishlist.Provider>;
}

export function useWishlist() {
  return useContext(Wishlist);
}

export function SaveButton({ product }) {
  const { ids, toggle } = useWishlist();
  const { t } = useSettings();
  const saved = ids.includes(product.id);
  const label = t(saved ? 'Remove from wishlist' : 'Save to wishlist');
  return (
    <button type="button" className="save-product" aria-pressed={saved}
      aria-label={label + ' · ' + t(product.title)} title={label} onClick={() => toggle(product.id)}>
      <i className={saved ? 'fa-solid fa-heart' : 'fa-regular fa-heart'} aria-hidden="true" />
    </button>
  );
}
