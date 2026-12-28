// products data
import axios from 'axios';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import productsData from '../data/products.json';

const localProducts = productsData.map((product) => ({
  ...product,
  image: process.env.PUBLIC_URL + product.image,
  gallery: product.gallery.map((image) => process.env.PUBLIC_URL + image)
}));

const apiValue = createContext({ products: [], categories: [] });

const REMOTE_REFRESH = process.env.REACT_APP_ALLOW_REMOTE_REFRESH === 'true';
const REMOTE_URL = 'https://dummyjson.com/products?limit=0&select=id,stock,rating';

function AllData({ children }) {
  const [products, setProducts] = useState(localProducts);

  useEffect(() => {
    if (!REMOTE_REFRESH) return undefined;
    let cancelled = false;

    axios
      .get(REMOTE_URL)
      .then(({ data }) => {
        if (cancelled || !data || !Array.isArray(data.products)) return;
        setProducts((previous) =>
          previous.map((product) => {
            const live = data.products.find((item) => item.id === product.id);
            if (!live) return product;
            return {
              ...product,
              stock: live.stock,
              rating: live.rating
            };
          })
        );
      })
      .catch(() => {
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo(() => {
    const categories = [];
    products.forEach((product) => {
      if (!categories.includes(product.categoryLabel)) categories.push(product.categoryLabel);
    });
    return { products, categories };
  }, [products]);

  return <apiValue.Provider value={value}>{children}</apiValue.Provider>;
}

function useProducts() {
  return useContext(apiValue);
}

export { AllData, apiValue, useProducts };
