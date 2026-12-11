import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ArrowRight, Home, PackageSearch, RotateCcw } from 'lucide-react';

import CatalogProductCard from './CatalogProductCard';
import ProductFilter from './ProductFilter';

export default function CompanyProductCatalog({
  company,
  products,
  categories,
  seoTitle,
  seoDescription,
}) {
  const [searchParams] = useSearchParams();
  const searchFromUrl = searchParams.get('search') || '';
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState(searchFromUrl);
  const [sortBy, setSortBy] = useState('featured');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setSelectedCategory('All');
    setSearchQuery(searchFromUrl);
    setSortBy('featured');
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 180);
    return () => clearTimeout(timer);
  }, [company.slug, searchFromUrl]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const matching = products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });

    if (sortBy === 'name-asc') {
      return [...matching].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'name-desc') {
      return [...matching].sort((a, b) => b.name.localeCompare(a.name));
    }
    if (sortBy === 'category') {
      return [...matching].sort((a, b) => a.category.localeCompare(b.category));
    }
    return [...matching].sort((a, b) => a.sortOrder - b.sortOrder);
  }, [products, selectedCategory, searchQuery, sortBy]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <>
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription} />
      </Helmet>

      <div className="border-b border-silver-200 bg-white">
        <div className="corporate-container flex items-center gap-2 py-3 text-xs text-silver-500">
          <Link to="/" className="inline-flex items-center gap-1.5 transition hover:text-royal-700">
            <Home className="h-3.5 w-3.5" />
            Home
          </Link>
          <span>/</span>
          <Link to="/products" className="transition hover:text-royal-700">
            Products
          </Link>
          <span>/</span>
          <span className="font-semibold text-navy-800">{company.name}</span>
        </div>
      </div>

      <section className="border-b border-silver-200/80 bg-gradient-to-b from-white to-[#f5f8fc] py-9 sm:py-12">
        <div className="corporate-container">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-royal-600/15 bg-royal-600/[0.06] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-royal-700">
                {company.code} <span className="h-1 w-1 rounded-full bg-royal-500" /> Product Catalog
              </span>
              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
                {company.name}
              </h1>
              <p className="mt-1.5 text-sm font-semibold text-royal-700">
                {company.associatedName}
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-silver-500 sm:text-base">
                {company.industry}
              </p>
            </div>
            <Link
              to={`/contact?company=${encodeURIComponent(company.name)}&intent=quote`}
              className="btn-primary shrink-0 py-3 text-xs"
            >
              Request a Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-6 flex items-center gap-2 border-t border-silver-200/80 pt-4 text-xs text-silver-500">
            <PackageSearch className="h-4 w-4 text-royal-600" />
            <span>
              Browse <strong className="text-navy-900">{products.length}</strong>{' '}
              products in this division
            </span>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f8fc] py-8 sm:py-10">
        <div className="corporate-container space-y-6">
          <ProductFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortBy={sortBy}
            onSortChange={setSortBy}
            totalCount={filteredProducts.length}
          />

          {isLoading ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
              {Array.from({ length: 8 }, (_, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl border border-silver-200 bg-white p-3"
                >
                  <div className="aspect-[4/3] animate-pulse rounded-xl bg-silver-100" />
                  <div className="mt-4 h-5 w-3/4 animate-pulse rounded bg-silver-100" />
                  <div className="mt-3 h-9 animate-pulse rounded-lg bg-silver-100" />
                </div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="mx-auto max-w-xl rounded-3xl border border-silver-200 bg-white p-10 text-center shadow-sm">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-royal-600/10 text-royal-600">
                <PackageSearch className="h-7 w-7" />
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-navy-900">
                No Matching Products Found
              </h2>
              <p className="mt-2 text-sm text-silver-500">
                Try another search or category in the {company.name} catalog.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="btn-primary mt-6 py-2.5 text-xs"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset Filters
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4"
            >
              {filteredProducts.map((product) => (
                <CatalogProductCard key={product.id} product={product} />
              ))}
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}
