import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  PackageCheck,
  CheckCircle2,
  Building2,
} from 'lucide-react';
import { COMPANIES } from '../data/companies';
import { DivisionBadgeLogo } from '../components/BrandLogo';

const isPlaceholderValue = (value = '') => value.includes('[Placeholder:');

export default function Companies() {
  return (
    <>
      <Helmet>
        <title>Our Companies | S&amp;A Sanergy Group Divisions</title>
        <meta
          name="description"
          content="Explore S&A Synergy's fibre glass and transformer products, S&A Marketing's industrial supplies, and Advay Bharat Enterprises' COZIANA COMFORT home textiles."
        />
      </Helmet>

      {/* Header Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-royal-500/15 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
        <div className="corporate-container relative max-w-4xl space-y-5">
          <span className="inline-flex items-center rounded-full border border-cyan-400/30 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
            Corporate Portfolio
          </span>
          <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Our Three Group Companies
          </h1>
          <p className="max-w-3xl text-base leading-7 text-silver-200 sm:text-lg">
            Each company within the S&amp;A Sanergy group maintains its own dedicated domain, product catalog, and commercial profile.
          </p>
        </div>
      </section>

      {/* Dedicated Profiles for All 3 Companies */}
      <section className="bg-[#f3f6fb] py-12 sm:py-16">
        <div className="corporate-container space-y-8 sm:space-y-10">
          {COMPANIES.map((company, idx) => (
            <article
              key={company.id}
              className="overflow-hidden rounded-3xl border border-silver-200/80 bg-white shadow-[0_20px_60px_-32px_rgba(10,22,40,0.3)] transition-shadow duration-300 hover:shadow-[0_24px_70px_-30px_rgba(10,22,40,0.36)]"
            >
              <div className="grid lg:grid-cols-12">
                {/* Image Column */}
                <div className="relative min-h-[280px] bg-silver-100 lg:col-span-5 lg:min-h-[420px]">
                  <img
                    src={company.image}
                    alt={`${company.name} industrial profile`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/65 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-navy-950/15" />
                  <div className="absolute left-5 top-5 flex items-center gap-2">
                    <span className="rounded-full bg-navy-950/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300 backdrop-blur">
                      Company 0{idx + 1}
                    </span>
                    {company.isPlaceholder && (
                      <span className="rounded-full border border-white/20 bg-white/90 px-3 py-1 text-xs font-semibold text-navy-800 backdrop-blur">
                        Profile in Development
                      </span>
                    )}
                  </div>
                </div>

                {/* Details Column */}
                <div className="space-y-7 p-6 sm:p-8 lg:col-span-7 lg:p-10">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <DivisionBadgeLogo slug={company.slug} />
                      <div>
                        <h2 className="font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
                          {company.name}
                        </h2>
                        <p className="mt-1 text-sm font-semibold text-royal-700">
                          {company.isPlaceholder ? 'Business profile coming soon' : company.associatedName}
                        </p>
                        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-silver-500">
                          {company.isPlaceholder ? 'Business division' : company.industry}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm leading-7 text-silver-500 sm:text-base">
                    {company.isPlaceholder
                      ? 'This division profile is being prepared. Company and product information will be published once confirmed.'
                      : company.fullDescription}
                  </p>

                  {/* Product Categories */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-navy-800">
                      Product Categories
                    </h3>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {company.isPlaceholder ? (
                        <p className="text-sm text-silver-500">
                          Product categories will be added when the division profile is finalized.
                        </p>
                      ) : (
                        company.categories.filter((cat) => !isPlaceholderValue(cat)).map((cat) => (
                          <span
                            key={cat}
                            className="rounded-full border border-silver-200 bg-silver-50 px-3.5 py-1.5 text-xs font-medium text-navy-800"
                          >
                            {cat}
                          </span>
                        ))
                      )}
                    </div>
                  </div>

                  {/* Highlights & Contact Card */}
                  <div className="grid gap-6 border-t border-silver-100 pt-6 sm:grid-cols-2">
                    <ul className="space-y-3 text-sm text-navy-800">
                      {(company.isPlaceholder
                        ? ['Company capabilities and services will be announced when this profile is finalized.']
                        : company.highlights.filter((item) => !isPlaceholderValue(item))
                      ).map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="space-y-3 rounded-2xl border border-silver-200/80 bg-silver-50/80 p-5 text-sm">
                      <div className="font-bold uppercase tracking-[0.12em] text-navy-900">
                        Contact Information
                      </div>
                      {company.isPlaceholder ||
                      [company.contact.mobile, company.contact.email, company.contact.address].every(
                        isPlaceholderValue
                      ) ? (
                        <div className="space-y-2 text-sm leading-6 text-silver-500">
                          <p>Contact details are being updated for this division.</p>
                          <Link
                            to="/contact"
                            className="inline-flex items-center gap-1.5 font-semibold text-royal-700 transition hover:text-royal-600"
                          >
                            Contact our team <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      ) : (
                        <>
                          {!isPlaceholderValue(company.contact.mobile) && (
                            <a
                              href={`tel:${company.contact.mobile}`}
                              className="flex items-start gap-2 text-navy-800 transition hover:text-royal-700"
                            >
                              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" />
                              <span className="font-medium">{company.contact.mobile}</span>
                            </a>
                          )}
                          {!isPlaceholderValue(company.contact.email) && (
                            <a
                              href={`mailto:${company.contact.email}`}
                              className="flex items-start gap-2 break-all text-navy-800 transition hover:text-royal-700"
                            >
                              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" />
                              <span className="font-medium">{company.contact.email}</span>
                            </a>
                          )}
                          {!isPlaceholderValue(company.contact.address) && (
                            <div className="flex items-start gap-2 text-navy-800">
                              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" />
                              <span className="leading-relaxed">{company.contact.address}</span>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link to={company.productRoute} className="btn-primary px-5 py-3 text-sm">
                      <PackageCheck className="h-4 w-4" />
                      Explore Products
                    </Link>
                    <Link to={company.detailsRoute} className="btn-secondary px-5 py-3 text-sm">
                      <Building2 className="h-4 w-4" />
                      Company Profile
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
