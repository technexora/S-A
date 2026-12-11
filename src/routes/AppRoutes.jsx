import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Home from '../pages/Home';
import About from '../pages/About';
import Companies from '../pages/Companies';
import CompanyDetails from '../pages/CompanyDetails';
import SanergyProducts from '../pages/Products/SanergyProducts';
import MarketingProducts from '../pages/Products/MarketingProducts';
import ThirdCompanyProducts from '../pages/Products/ThirdCompanyProducts';
import ProductDetails from '../pages/Products/ProductDetails';
import ProductOverview from '../pages/Products/ProductOverview';
import Cart from '../pages/Cart';
import Contact from '../pages/Contact';
import NotFound from '../pages/NotFound';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/companies" element={<Companies />} />
      <Route path="/companies/:companySlug" element={<CompanyDetails />} />

      {/* Strictly separated per-company product catalog pages */}
      <Route path="/products" element={<ProductOverview />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/products/sanergy" element={<SanergyProducts />} />
      <Route path="/products/marketing" element={<MarketingProducts />} />
      <Route path="/products/third-company" element={<ThirdCompanyProducts />} />

      {/* Reusable Product Details page scoped by companySlug */}
      <Route path="/products/:companySlug/:productSlug" element={<ProductDetails />} />

      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
