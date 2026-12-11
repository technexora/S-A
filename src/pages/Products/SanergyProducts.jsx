import React from 'react';
import CompanyProductCatalog from '../../components/CompanyProductCatalog';
import { getCompanyBySlug } from '../../data/companies';
import { SANERGY_PRODUCTS, SANERGY_CATEGORIES } from '../../data/sanergyProducts';

export default function SanergyProducts() {
  const company = getCompanyBySlug('sanergy');

  return (
    <CompanyProductCatalog
      company={company}
      products={SANERGY_PRODUCTS}
      categories={SANERGY_CATEGORIES}
      seoTitle="S&A Synergy Products | Fibre Glass, Insulation & Transformer Components"
      seoDescription="Browse S&A Synergy's fibre glass, electrical insulation, and transformer component product catalog."
    />
  );
}
