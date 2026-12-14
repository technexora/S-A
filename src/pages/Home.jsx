import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Smile,
  Truck,
  Headset,
  Handshake,
  ArrowRight,
  Layers,
  FileSpreadsheet,
} from 'lucide-react';

import Hero from '../components/Hero';
import CompanyCard from '../components/CompanyCard';
import ProductCard from '../components/ProductCard';
import ClienteleMarquee from '../components/ClienteleMarquee';
import { COMPANIES } from '../data/companies';
import { SANERGY_PRODUCTS } from '../data/sanergyProducts';
import { MARKETING_PRODUCTS } from '../data/marketingProducts';
import { MEDIA } from '../assets/media';

const WHY_CHOOSE_US = [
  {
    title: 'Product Quality',
    description:
      'Clear product information, careful sourcing, and dependable quality across every business division.',
    icon: ShieldCheck,
  },
  {
    title: 'Customer Satisfaction',
    description:
      'Responsive order coordination, clear specifications, and attentive post-order support tailored to commercial and industrial buyers.',
    icon: Smile,
  },
  {
    title: 'Reliable Supply',
    description:
      'Dependable inventory readiness and structured dispatch workflows supporting both recurring orders and project timelines.',
    icon: Truck,
  },
  {
    title: 'Professional Service',
    description:
      'Transparent B2B communication, accurate documentation, and dedicated division points of contact.',
    icon: Headset,
  },
  {
    title: 'Business Commitment',
    description:
      'Long-term partnership mindset focused on integrity, steady growth, and mutual trust across all three companies.',
    icon: Handshake,
  },
];

const FEATURED_PRODUCTS = [
  SANERGY_PRODUCTS[0],
  MARKETING_PRODUCTS[0],
];
const HOME_TEXTILE_COMPANY = COMPANIES.find((company) => company.slug === 'third-company');

function FeaturedCollectionCard({ company }) {
  const quoteUrl = `/contact?company=${encodeURIComponent(company.name)}&intent=quote`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-silver-200/90 bg-white shadow-glass transition-all duration-300 hover:-translate-y-1 hover:border-royal-500/30 hover:shadow-card-hover">
      <Link
        to={company.detailsRoute}
        className="relative block aspect-[16/9] overflow-hidden bg-silver-100"
        aria-label={`Explore ${company.associatedName}`}
      >
        <img
          src={MEDIA.homeTextilesHero}
          alt="COZIANA COMFORT bedding and home textiles collection"
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/45 via-transparent to-navy-950/5" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <span className="rounded-full border border-white/60 bg-white/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-navy-900 shadow-sm">
            Home Textiles
          </span>
          <span className="rounded-full border border-white/15 bg-navy-950/80 px-3 py-1.5 text-[10px] font-bold text-cyan-200">
            COZIANA COMFORT
          </span>
        </div>
      </Link>

      <div className="flex min-h-[255px] flex-1 flex-col p-5 sm:p-6">
        <Link to={company.detailsRoute} className="block">
          <h3 className="line-clamp-2 min-h-[3.25rem] font-display text-lg font-bold leading-snug text-navy-900 transition-colors group-hover:text-royal-700">
            Home Textiles Collection
          </h3>
        </Link>
        <p className="mt-1 text-xs font-semibold text-royal-700">{company.name}</p>
        <p className="mt-2.5 min-h-[4.5rem] text-sm leading-relaxed text-silver-500">
          {company.shortDescription}
        </p>
        <div className="mt-auto grid grid-cols-2 gap-2.5 border-t border-silver-100 pt-5">
          <Link
            to={company.detailsRoute}
            className="btn-primary min-w-0 px-3 py-3 text-xs"
          >
            Explore Collection <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
          <Link to={quoteUrl} className="btn-secondary min-w-0 px-3 py-3 text-xs">
            <FileSpreadsheet className="h-4 w-4 shrink-0 text-royal-600" />
            Request Quote
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <Helmet>
        <title>S&amp;A Synergy | Quality Products. Trusted Businesses. Better Future.</title>
        <meta
          name="description"
          content="S&A Synergy Group brings together S&A Synergy fibre glass and transformer products, S&A Marketing industrial supplies, and Advay Bharat Enterprises home textiles."
        />
      </Helmet>

      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Company Introduction */}
      <section className="relative overflow-hidden border-b border-silver-200/70 bg-white py-16 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute left-0 top-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-royal-500/[0.035] blur-3xl" />
        <div className="corporate-container relative">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-14">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-royal-600/10 bg-royal-600/[0.07] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-royal-700">
                <Layers className="h-3.5 w-3.5 text-royal-600" />
                About The Group
              </span>
              <h2 className="mt-5 max-w-2xl font-display text-3xl font-bold leading-[1.12] tracking-tight text-navy-900 sm:text-4xl lg:text-[2.8rem]">
                One Group. Three Focused Business Divisions.
              </h2>
              <p className="mt-5 max-w-xl text-[15px] leading-7 text-silver-500 sm:text-base">
                S&amp;A Synergy brings together fibre glass and transformer products, industrial supplies, and home textiles. Each division serves its market with clear accountability and dependable business support.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/about" className="btn-secondary py-3 px-5">
                  Read Our Story
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/companies" className="btn-primary py-3 px-5">
                  Explore All 3 Companies
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="grid grid-cols-5 grid-rows-3 gap-3">
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2 }}
                  className="group relative col-span-3 row-span-3 h-[360px] overflow-hidden rounded-2xl bg-navy-900 shadow-[0_18px_40px_-20px_rgba(10,22,40,0.4)]"
                >
                  <img
                    src={MEDIA.prodTransformer}
                    alt="S&A Synergy electrical insulation and transformer products"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="font-display text-sm font-bold text-white sm:text-base">S&amp;A Synergy</p>
                    <p className="mt-1 text-xs text-silver-200">Fibre Glass &amp; Transformer Products</p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2 }}
                  className="group relative col-span-2 h-[112px] overflow-hidden rounded-2xl bg-navy-900 shadow-[0_14px_32px_-18px_rgba(10,22,40,0.35)]"
                >
                  <img
                    src={MEDIA.companyMarketing}
                    alt="S&A Marketing industrial supplies"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3">
                    <p className="font-display text-xs font-bold text-white sm:text-sm">S&amp;A Marketing</p>
                    <p className="mt-0.5 text-[10px] text-silver-200 sm:text-xs">Industrial &amp; Hardware</p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2 }}
                  className="group relative col-span-2 h-[112px] overflow-hidden rounded-2xl bg-navy-900 shadow-[0_14px_32px_-18px_rgba(10,22,40,0.35)]"
                >
                  <img
                    src={MEDIA.homeTextiles}
                    alt="COZIANA COMFORT home textiles"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3">
                    <p className="font-display text-xs font-bold text-white sm:text-sm">COZIANA COMFORT</p>
                    <p className="mt-0.5 text-[10px] text-silver-200 sm:text-xs">Home Textiles</p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2 }}
                  className="group relative col-span-2 h-[112px] overflow-hidden rounded-2xl bg-navy-900 shadow-[0_14px_32px_-18px_rgba(10,22,40,0.35)]"
                >
                  <img
                    src={MEDIA.aboutEditorial}
                    alt="Female engineer carrying out a product quality inspection"
                    loading="lazy"
                    className="h-full w-full object-cover object-[68%_center] transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3">
                    <p className="font-display text-xs font-bold text-white sm:text-sm">Product Quality</p>
                    <p className="mt-0.5 text-[10px] text-silver-200 sm:text-xs">Inspection &amp; Testing</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Our Companies Section */}
      <section className="py-16 sm:py-24 bg-silver-50">
        <div className="corporate-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full bg-royal-600/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-royal-700">
              Our Companies
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Three Dedicated Divisions Under S&amp;A Synergy
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-silver-500 sm:text-base">
              Select a company below to inspect its specialized business profile or browse its exclusive, strictly separated product catalog.
            </p>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {COMPANIES.map((company) => (
              <CompanyCard key={company.id} company={company} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#07111f] via-navy-950 to-[#102b45] py-16 text-white sm:py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(125, 211, 252, 0.22) 1px, transparent 0)',
            backgroundSize: '44px 44px',
          }}
        />
        <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-royal-500/10 blur-3xl" />
        <div className="corporate-container relative z-10">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full border border-cyan-300/25 bg-cyan-300/[0.08] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-cyan-200">
              Why Choose Us
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              Built on <span className="text-cyan-200">Reliability, Precision</span> &amp; Business Commitment
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
              The standards that shape how we serve our customers and support every division.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {WHY_CHOOSE_US.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group flex h-full flex-col rounded-2xl border border-white/[0.12] bg-white/[0.045] p-5 shadow-[0_12px_36px_-24px_rgba(0,0,0,0.8)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-cyan-300/35 hover:bg-white/[0.075] sm:p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-300/20 bg-gradient-to-br from-cyan-300/15 to-royal-500/20 text-cyan-200 shadow-inner shadow-white/5 transition group-hover:border-cyan-200/40 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-base font-bold leading-snug text-white sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-[1.7] text-slate-300">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Featured Products */}
      <section className="border-t border-silver-200/70 bg-silver-50 py-14 sm:py-20">
        <div className="corporate-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full bg-royal-600/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-royal-700">
              Featured Range
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Featured Products &amp; Collections
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-silver-500 sm:text-base">
              Explore electrical, industrial, and home-textile offerings from across the S&amp;A group.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_PRODUCTS.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                showCompanyBadge
                compact
              />
            ))}
            {HOME_TEXTILE_COMPANY && (
              <FeaturedCollectionCard company={HOME_TEXTILE_COMPANY} />
            )}
          </div>
        </div>
      </section>

      {/* 6. Clientele */}
      <section className="overflow-hidden border-t border-silver-200/80 bg-white pt-12 pb-8 sm:pt-16 sm:pb-10">
        <div className="corporate-container">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-royal-600/15 bg-royal-600/[0.06] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-royal-700">
              Our Network
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Trusted by Leading Organizations
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-silver-500 sm:text-base">
              We value the relationships we have built across the electrical, energy, and industrial sectors.
            </p>
          </div>
        </div>
        <div className="mt-10 w-full">
          <ClienteleMarquee />
        </div>
      </section>

    </>
  );
}
