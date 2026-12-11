import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Eye, Target, Compass, Layers, ArrowRight } from 'lucide-react';
import { COMPANIES } from '../data/companies';
import { DivisionBadgeLogo } from '../components/BrandLogo';

const CORE_VALUES = [
  {
    title: 'Quality Integrity',
    description:
      'Offering fibre glass, transformer components, industrial supplies, and home textiles aligned with product enquiries.',
  },
  {
    title: 'Transparent Dealings',
    description:
      'Honest communication, clear documentation, and straightforward commercial commitments across every order.',
  },
  {
    title: 'Dependable Fulfillment',
    description:
      'Consistent responsiveness and structured supply coordination for institutional, commercial, and industrial partners.',
  },
  {
    title: 'Continuous Improvement',
    description:
      'Expanding capabilities thoughtfully across our unified three-company corporate structure.',
  },
];

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Us | S&amp;A Sanergy Corporate Group</title>
        <meta
          name="description"
          content="Learn about S&A Sanergy's corporate overview, vision, mission, core values, and three unified business divisions."
        />
      </Helmet>

      {/* Page Header */}
      <section className="border-b border-navy-800/30 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-800 text-white">
        <div className="corporate-container py-10 sm:py-12">
          <nav className="text-xs text-silver-300" aria-label="Breadcrumb">
            <Link to="/" className="transition hover:text-white">Home</Link>
            <span className="mx-2 text-silver-500">/</span>
            <span className="font-semibold text-cyan-300">About Us</span>
          </nav>
          <div className="mt-4 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-cyan-300">
                Corporate Profile
              </span>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                About S&amp;A Sanergy
              </h1>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-silver-200">
              A unified group delivering fibre glass and transformer products, industrial supplies, home textiles, and dependable business support.
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="bg-white py-14 sm:py-20">
        <div className="corporate-container grid items-start gap-10 lg:grid-cols-12">
          <article className="lg:col-span-8">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-royal-600">
              Company Overview
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-navy-900 sm:text-4xl">
              Building Trust Through Quality Products &amp; Practical Supply
            </h2>
            <div className="mt-6 h-[3px] w-12 rounded-full bg-royal-600" />

            <p className="mt-6 text-[15px] leading-7 text-silver-500 sm:text-base">
              S&amp;A Sanergy is a unified corporate group connecting three focused business divisions across fibre glass and transformer products, industrial supplies, and home textiles. Our structure gives every division a clear identity while maintaining one consistent standard of service, accountability, and commercial responsiveness.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-silver-200 bg-silver-50/60 p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-royal-600/10 text-royal-600">
                  <Eye className="h-5 w-5" />
                </div>
                <span className="mt-5 block text-[11px] font-bold uppercase tracking-wider text-royal-600">
                  Our Vision
                </span>
                <h3 className="mt-1.5 font-display text-xl font-bold text-navy-900">
                  Long-Term Industrial Trust
                </h3>
                <p className="mt-2 text-sm leading-6 text-silver-500">
                  To build a respected corporate group recognized for dependable quality, disciplined business ethics, and lasting partnerships.
                </p>
              </div>

              <div className="rounded-2xl border border-silver-200 bg-silver-50/60 p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600">
                  <Target className="h-5 w-5" />
                </div>
                <span className="mt-5 block text-[11px] font-bold uppercase tracking-wider text-cyan-600">
                  Our Mission
                </span>
                <h3 className="mt-1.5 font-display text-xl font-bold text-navy-900">
                  Consistent B2B Value
                </h3>
                <p className="mt-2 text-sm leading-6 text-silver-500">
                  To provide reliable products and responsive commercial support tailored to institutional, commercial, and industrial requirements.
                </p>
              </div>
            </div>
          </article>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 overflow-hidden rounded-2xl border border-silver-200 bg-white shadow-[0_18px_45px_-24px_rgba(10,22,40,0.28)]">
              <div className="border-b border-silver-200 bg-silver-50/80 px-6 py-5">
                <h2 className="text-sm font-bold uppercase tracking-[0.12em] text-navy-900">
                  Group Divisions
                </h2>
              </div>
              <div className="p-3">
                {COMPANIES.map((company, idx) => (
                  <Link
                    key={company.id}
                    to={company.detailsRoute}
                    className="group flex items-center gap-3 rounded-xl px-3 py-3.5 transition hover:bg-silver-50"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-royal-600/10 text-xs font-bold text-royal-700">
                      0{idx + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-sm font-bold text-navy-900">
                        {company.name}
                      </span>
                      <span className="mt-0.5 block text-xs leading-5 text-silver-500">
                        {company.associatedName}
                      </span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-silver-400 transition group-hover:translate-x-0.5 group-hover:text-royal-600" />
                  </Link>
                ))}
              </div>
              <div className="border-t border-silver-200 p-4">
                <Link to="/companies" className="btn-primary w-full py-3 text-xs">
                  View All Companies
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-20 bg-silver-50 border-y border-silver-200/70">
        <div className="corporate-container">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-royal-600">
              <Compass className="h-4 w-4" />
              05 · Our Core Values
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy-900">
              Principles Guiding Every Division
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val, idx) => (
              <div
                key={val.title}
                className="rounded-3xl border border-silver-200 bg-white p-6 shadow-glass"
              >
                <span className="font-display text-xs font-bold text-royal-600">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-navy-900">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-silver-500">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Business Divisions */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="corporate-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-royal-600">
                <Layers className="h-4 w-4" />
                06 · Our Business Divisions
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-navy-900">
                Three Companies. One Standard.
              </h2>
            </div>
            <Link to="/companies" className="btn-secondary text-xs py-2.5 px-5">
              Compare All Divisions
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {COMPANIES.map((company) => (
              <article
                key={company.id}
                className="group overflow-hidden rounded-[1.5rem] border border-silver-200 bg-white shadow-[0_12px_35px_-20px_rgba(10,22,40,0.25)] transition duration-300 hover:-translate-y-1 hover:border-royal-500/30 hover:shadow-[0_22px_45px_-20px_rgba(29,78,216,0.22)]"
              >
                <div className="relative h-44 overflow-hidden bg-navy-900">
                  <img
                    src={company.image}
                    alt={`${company.name} division`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5">
                    <span className="inline-flex rounded-full border border-white/20 bg-navy-950/60 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-cyan-300 backdrop-blur-md">
                      {company.code}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start gap-3.5">
                    <DivisionBadgeLogo slug={company.slug} />
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-bold text-navy-900">
                        {company.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-semibold text-royal-600">
                        {company.associatedName}
                      </p>
                    </div>
                  </div>
                  <p className="mt-5 text-[11px] font-bold uppercase leading-5 tracking-[0.08em] text-silver-500">
                    {company.industry}
                  </p>
                  <p className="mt-2 flex-1 text-sm leading-6 text-silver-500">
                    {company.shortDescription}
                  </p>
                  <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-silver-200/80 pt-5">
                    <Link
                      to={company.productRoute}
                      className="btn-primary py-2.5 px-3 text-xs"
                    >
                      Products
                    </Link>
                    <Link
                      to={company.detailsRoute}
                      className="btn-secondary py-2.5 px-3 text-xs"
                    >
                      Profile
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
