// products page
import React, { useState } from 'react';
import { useSettings } from '../Settings';
import { useSearchParams } from 'react-router-dom';
import PageHeading from '../components/PageHeading';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../data/AllData';

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name', label: 'Name: A to Z' },
  { value: 'rating', label: 'Top rated' }
];

function ProductPage() {
  const { t } = useSettings();
  const { products, categories } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');

  const activeCategory = searchParams.get('category') || 'All';

  const setCategory = (category) => {
    if (category === 'All') setSearchParams({}, { replace: true });
    else setSearchParams({ category }, { replace: true });
  };

  function filterProducts() {
    const term = query.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesCategory = activeCategory === 'All' || product.categoryLabel === activeCategory;
      const matchesQuery =
        !term ||
        t(product.title).toLowerCase().includes(term) ||
        t(product.categoryLabel).toLowerCase().includes(term) ||
        String(product.brand || '').toLowerCase().includes(term);
      return matchesCategory && matchesQuery;
    });

    const sorted = [...filtered];
    switch (sort) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        sorted.sort((a, b) => t(a.title).localeCompare(t(b.title), document.documentElement.lang));
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      default:
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || a.id - b.id);
    }
    return sorted;
  }

  const visible = filterProducts();

  const resetFilters = () => {
    setQuery('');
    setSort('featured');
    setCategory('All');
  };

  return (
    <>
      <PageHeading title={t("Our Products")} crumb={t("Products")} />

      <section className="section properties">
        <div className="container">
          <ul className="properties-filter">
            <li>
              <a
                href="#all"
                className={activeCategory === 'All' ? 'is_active' : ''}
                onClick={(event) => {
                  event.preventDefault();
                  setCategory('All');
                }}
              >
                {t("All")}
              </a>
            </li>
            {categories.map((category) => (
              <li key={category}>
                <a
                  href={`#${t(category)}`}
                  className={activeCategory === category ? 'is_active' : ''}
                  onClick={(event) => {
                    event.preventDefault();
                    setCategory(category);
                  }}
                >
                  {t(category)}
                </a>
              </li>
            ))}
          </ul>

          <div className="products-toolbar">
            <div className="products-search">
              <i className="fa fa-magnifying-glass" aria-hidden="true"></i>
              <input
                type="search"
                autoFocus={searchParams.has('search')}
                value={query}
                placeholder={t("Search products")}
                aria-label={t("Search products")}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>

            <div className="products-sort">
              <label htmlFor="sort">{t("Sort by")}</label>
              <select id="sort" value={sort} onChange={(event) => setSort(event.target.value)}>
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {t(option.label)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="products-count">
            {t("Showing")} <strong>{visible.length}</strong> {t("of")} <strong>{products.length}</strong> {t("products")}
            {activeCategory !== 'All' && <span> {t("in")} {t(activeCategory)}</span>}
            {query.trim() && <span> {t("matching “")}{query.trim()}”</span>}
          </p>

          {visible.length === 0 ? (
            <div className="empty-state">
              <i className="fa fa-magnifying-glass" aria-hidden="true"></i>
              <h4>{t("No products match your search")}</h4>
              <p>{t("Try a different word, or clear the filters to see the whole catalogue again.")}</p>
              <button type="button" className="store-btn store-btn-dark" onClick={resetFilters}>
                {t("Clear filters")}
              </button>
            </div>
          ) : (
            <div className="row">
              {visible.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default ProductPage;
