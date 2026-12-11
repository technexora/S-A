import React from 'react';
import CompanyProductCatalog from '../../components/CompanyProductCatalog';
import { getCompanyBySlug } from '../../data/companies';
import {
  THIRD_COMPANY_PRODUCTS,
  THIRD_COMPANY_CATEGORIES,
} from '../../data/thirdCompanyProducts';

export default function ThirdCompanyProducts() {
  const company = getCompanyBySlug('third-company');

  return (
    <CompanyProductCatalog
      company={company}
      products={THIRD_COMPANY_PRODUCTS}
      categories={THIRD_COMPANY_CATEGORIES}
      seoTitle="Advay Bharat Enterprises | COZIANA COMFORT Home Textiles"
      seoDescription="Browse COZIANA COMFORT bed sheets, pillows, comforters, quilts, blankets, and cushions."
    />
  );
}
