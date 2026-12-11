import React from 'react';
import { Helmet } from 'react-helmet-async';
import { COMPANIES } from '../../data/companies';
import CompanyCard from '../../components/CompanyCard';

export default function ProductOverview() {
  return (
    <>
      <Helmet>
        <title>Product Divisions | S&amp;A Sanergy</title>
        <meta
          name="description"
          content="Browse product catalogs for S&A Synergy, S&A Marketing, and Advay Bharat Enterprises."
        />
      </Helmet>

      <section className="bg-silver-50 py-14 sm:py-20">
        <div className="corporate-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full bg-royal-600/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-royal-700">
              Product Catalogs
            </span>
            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Explore Products Across Our Divisions
            </h1>
            <p className="mt-4 text-sm leading-6 text-silver-500 sm:text-base">
              Choose a division to browse its dedicated product catalog and company profile.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            {COMPANIES.map((company) => (
              <CompanyCard key={company.id} company={company} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
