import React from 'react';
import CompanyProductCatalog from '../../components/CompanyProductCatalog';
import { getCompanyBySlug } from '../../data/companies';
import { MARKETING_PRODUCTS, MARKETING_CATEGORIES } from '../../data/marketingProducts';

export default function MarketingProducts() {
  const company = getCompanyBySlug('marketing');

  return (
    <CompanyProductCatalog
      company={company}
      products={MARKETING_PRODUCTS}
      categories={MARKETING_CATEGORIES}
      seoTitle="S&A Marketing Products | Industrial Supplies, Hardware & Electrical"
      seoDescription="Browse S&A Marketing's industrial supplies, hardware, safety material, protective covers, and electrical products."
    />
  );
}
