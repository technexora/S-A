import React, { useRef, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, CheckCircle2, MessageCircle, Layers } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Thumbs } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

import { getCompanyBySlug, GROUP_INFO } from '../../data/companies';
import { SANERGY_PRODUCTS } from '../../data/sanergyProducts';
import { MARKETING_PRODUCTS } from '../../data/marketingProducts';
import { THIRD_COMPANY_PRODUCTS } from '../../data/thirdCompanyProducts';
import ProductCard from '../../components/ProductCard';
import EnquiryForm from '../../components/EnquiryForm';
import NotFound from '../NotFound';

const PRODUCTS_BY_COMPANY = {
  sanergy: SANERGY_PRODUCTS,
  marketing: MARKETING_PRODUCTS,
  'third-company': THIRD_COMPANY_PRODUCTS,
};

export default function ProductDetails() {
  const { companySlug, productSlug } = useParams();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const gallery = useRef(null);

  if (companySlug === 'marketing' && productSlug === 'cotton-tape') {
    return <Navigate replace to="/products/marketing/tapes" />;
  }

  if (companySlug === 'sanergy' && /^fiber-glass-link-board-and-component-(?:type-)?(?:0[1-9]|1[0-6])$/.test(productSlug)) {
    return <Navigate replace to="/products/sanergy/fiber-glass-link-and-components" />;
  }

  const company = getCompanyBySlug(companySlug);
  const companyProducts = PRODUCTS_BY_COMPANY[companySlug] || [];
  const product = companyProducts.find((item) => item.slug === productSlug);

  if (!company || !product) {
    return <NotFound />;
  }

  // Strictly filter related products from the SAME company only
  const relatedProducts = companyProducts
    .filter((item) => item.slug !== product.slug)
    .slice(0, 3);

  const images = product.gallery?.length ? product.gallery : [product.image];

  return (
    <>
      <Helmet>
        <title>
          {product.name} | {company.name} | S&amp;A Synergy
        </title>
        <meta name="description" content={product.shortDescription} />
      </Helmet>

      {/* Breadcrumb Bar */}
      <div className="border-b border-silver-200 bg-white py-4">
        <div className="corporate-container flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-2 text-silver-500">
            <Link to="/" className="hover:text-royal-700">
              Home
            </Link>
            <span>/</span>
            <Link to={company.productRoute} className="font-medium text-navy-800 hover:text-royal-700">
              {company.name} Products
            </Link>
            <span>/</span>
            <span className="font-semibold text-royal-700">{product.name}</span>
          </div>

          <Link
            to={company.productRoute}
            className="inline-flex items-center gap-1.5 font-semibold text-royal-700 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to {company.name} Catalog
          </Link>
        </div>
      </div>

      {/* Main Product Showcase */}
      <section className="py-12 sm:py-16 bg-silver-50">
        <div className="corporate-container">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Gallery Column */}
            <div className="min-w-0 lg:col-span-6 space-y-4">
              <div className="overflow-hidden rounded-3xl border border-silver-200 bg-white p-3 shadow-glass">
                <Swiper
                  key={product.slug}
                  onSwiper={(swiper) => {
                    gallery.current = swiper;
                    setActiveImageIndex(swiper.activeIndex);
                  }}
                  modules={[Pagination, Thumbs]}
                  pagination={{ clickable: true }}
                  onSlideChange={(swiper) => setActiveImageIndex(swiper.activeIndex)}
                  className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-white"
                >
                  {images.map((imgSrc, idx) => (
                    <SwiperSlide key={`${imgSrc}-${idx}`}>
                      <img
                        src={imgSrc}
                        alt={`${product.name} view ${idx + 1}`}
                        className="h-full w-full object-contain p-4 sm:p-6"
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>

              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {images.map((imgSrc, idx) => (
                    <button
                      type="button"
                      aria-pressed={activeImageIndex === idx}
                      onClick={() => gallery.current?.slideTo(idx)}
                      key={`thumb-${idx}`}
                      className={`overflow-hidden rounded-2xl border p-1 bg-white transition ${
                        activeImageIndex === idx
                          ? 'border-royal-600 ring-2 ring-royal-500/20'
                          : 'border-silver-200 opacity-75'
                      }`}
                    >
                      <img
                        src={imgSrc}
                        alt={`${product.name} thumbnail ${idx + 1}`}
                        className="aspect-[4/3] w-full rounded-xl object-contain p-1"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Details & Specifications */}
            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-3xl border border-silver-200 bg-white p-6 sm:p-8 shadow-glass space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-royal-600/10 px-3.5 py-1 text-xs font-semibold text-royal-700">
                    {company.name}
                  </span>
                  <span className="rounded-full border border-silver-200 bg-silver-50 px-3.5 py-1 text-xs font-medium text-navy-800">
                    {product.category}
                  </span>
                </div>

                <h1 className="font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
                  {product.name}
                </h1>

                {company.associatedName && (
                  <p className="text-xs font-semibold uppercase tracking-wider text-silver-500">
                    Division: {company.associatedName}
                  </p>
                )}

                <p className="text-sm leading-relaxed text-silver-500 sm:text-base">
                  {product.description}
                </p>

                {/* Specifications Table */}
                <div className="pt-2">
                  <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-navy-900">
                    <Layers className="h-4 w-4 text-royal-600" />
                    {product.specifications.length ? 'Available Specifications' : 'Product Information'}
                  </h2>
                  {product.specifications.length ? (
                    <dl className="mt-3 divide-y divide-silver-100 rounded-2xl border border-silver-200/80 bg-silver-50/70 px-4">
                      {product.specifications.map((spec) => (
                        <div
                          key={spec.label}
                          className="flex flex-col justify-between gap-1 py-3 text-sm sm:flex-row sm:items-center"
                        >
                          <dt className="font-medium text-silver-500">{spec.label}</dt>
                          <dd className="font-semibold text-navy-900 sm:text-right">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : (
                    <p className="mt-3 rounded-2xl border border-silver-200/80 bg-silver-50/70 p-4 text-sm leading-6 text-silver-500">
                      Contact us for product specifications, variants, and availability.
                    </p>
                  )}
                </div>

                {/* Quick Direct Actions */}
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href="#product-enquiry"
                    className="btn-primary flex-1 sm:flex-initial"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Enquire / Request Quote
                  </a>
                  <a
                    href={`https://wa.me/${GROUP_INFO.primaryWhatsapp}?text=${encodeURIComponent(
                      `Hello, I am interested in "${product.name}" under ${company.name}. Please share specifications and quotation.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-700 sm:flex-initial"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Enquiry
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Embedded Product Enquiry Form */}
          <div id="product-enquiry" className="mt-12">
            <EnquiryForm
              defaultCompany={company.name}
              defaultProduct={product.name}
              intent="quote"
            />
          </div>

          {/* Related Products from the SAME Company */}
          {relatedProducts.length > 0 && (
            <div className="mt-16">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-royal-600">
                    Same Division Catalog
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                    More Products from {company.name}
                  </h2>
                </div>
                <Link
                  to={company.productRoute}
                  className="text-sm font-semibold text-royal-700 hover:underline"
                >
                  View all {company.name} products &rarr;
                </Link>
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {relatedProducts.map((rel) => (
                  <ProductCard
                    key={rel.id}
                    product={rel}
                    showCompanyBadge={false}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
