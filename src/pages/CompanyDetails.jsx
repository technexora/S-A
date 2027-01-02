import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowLeft,
  PackageCheck,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { getCompanyBySlug, GROUP_INFO } from '../data/companies';
import { DivisionBadgeLogo } from '../components/BrandLogo';
import EnquiryForm from '../components/EnquiryForm';
import NotFound from './NotFound';

export default function CompanyDetails() {
  const { companySlug } = useParams();
  const company = getCompanyBySlug(companySlug);

  if (!company) {
    return <NotFound />;
  }

  return (
    <>
      <Helmet>
        <title>{company.name} | Company Profile | S&amp;A Synergy</title>
        <meta name="description" content={company.shortDescription} />
      </Helmet>

      {/* Hero Header */}
      <section className="relative overflow-hidden bg-navy-950 py-16 text-white sm:py-20">
        <div className="absolute inset-0">
          <img
            src={company.detailImage ?? company.image}
            alt={company.name}
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-900/70" />
        </div>

        <div className="corporate-container relative z-10">
          <Link
            to="/companies"
            className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-300 transition hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Our Companies
          </Link>

          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-4 max-w-3xl">
              <div className="flex items-center gap-4">
                <DivisionBadgeLogo slug={company.slug} />
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                    {company.code} · {company.associatedName}
                  </span>
                  <h1 className="font-display text-3xl font-extrabold sm:text-5xl">
                    {company.name}
                  </h1>
                </div>
              </div>
              <p className="text-sm font-medium text-cyan-300">
                Industry: {company.industry}
              </p>
              <p className="text-base leading-relaxed text-silver-200">
                {company.tagline}
              </p>
            </div>

            <Link to={company.productRoute} className="btn-primary shrink-0">
              <PackageCheck className="h-4 w-4" />
              View {company.name} Products
            </Link>
          </div>
        </div>
      </section>

      {company.facility && (
        <section className="border-b border-silver-200/80 bg-white py-12 sm:py-16">
          <div className="corporate-container grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="relative overflow-hidden rounded-3xl border border-silver-200 bg-silver-100 shadow-[0_20px_50px_-28px_rgba(10,22,40,0.42)] lg:col-span-7">
              <img
                src={company.facility.image}
                alt={company.facility.imageAlt}
                loading="lazy"
                className="aspect-[6/5] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/45 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-navy-950/75 px-4 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-cyan-300" />
                {company.facility.label} Manufacturing Facility
              </span>
            </div>

            <div className="lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-royal-600/15 bg-royal-600/[0.06] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-royal-700">
                Manufacturing Facility
              </span>
              <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
                {company.facility.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-silver-500 sm:text-base">
                {company.facility.description}
              </p>

              <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                {company.facility.certification}
              </div>

              <ul className="mt-5 space-y-3">
                {company.facility.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm leading-6 text-navy-800"
                  >
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-royal-600" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Profile Content & Enquiry */}
      <section className="py-14 sm:py-20 bg-silver-50">
        <div className="corporate-container grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-8">
            <div className="rounded-3xl border border-silver-200 bg-white p-6 sm:p-8 shadow-glass space-y-5">
              <h2 className="font-display text-2xl font-bold text-navy-900">
                Business Overview
              </h2>
              <p className="text-sm leading-relaxed text-silver-500 sm:text-base">
                {company.fullDescription}
              </p>

              <div className="pt-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-navy-800">
                  Core Product Categories
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {company.categories.map((cat) => (
                    <span
                      key={cat}
                      className="rounded-full border border-royal-500/20 bg-royal-600/5 px-4 py-1.5 text-xs font-semibold text-royal-700"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-silver-100">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-navy-800">
                  Division Highlights
                </h3>
                <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                  {company.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-2xl bg-silver-50 p-3.5 text-xs font-medium text-navy-800"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Direct Contact Card */}
            <div className="rounded-3xl border border-silver-200 bg-white p-6 sm:p-8 shadow-glass space-y-4">
              <h2 className="font-display text-xl font-bold text-navy-900">
                Division Contact Details
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 text-sm">
                <div className="flex items-start gap-3 rounded-2xl bg-silver-50 p-4">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" />
                  <div>
                    <div className="text-xs text-silver-500">Phone / Mobile</div>
                    <div className="font-semibold text-navy-900">{company.contact.mobile}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl bg-silver-50 p-4">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" />
                  <div className="min-w-0">
                    <div className="text-xs text-silver-500">Email</div>
                    <div className="break-all font-semibold text-navy-900">
                      {company.contact.email}
                    </div>
                  </div>
                </div>
                <div className="sm:col-span-2 flex items-start gap-3 rounded-2xl bg-silver-50 p-4">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" />
                  <div>
                    <div className="text-xs text-silver-500">Address</div>
                    <div className="font-semibold text-navy-900">{company.contact.address}</div>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={`https://wa.me/${GROUP_INFO.primaryWhatsapp}?text=${encodeURIComponent(
                    `Hello, I would like to connect regarding ${company.name}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-xs font-semibold text-white transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Enquiry for {company.name}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <EnquiryForm defaultCompany={company.name} compact />
          </div>
        </div>
      </section>
    </>
  );
}
