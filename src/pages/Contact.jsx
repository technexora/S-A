import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Phone, Mail, MapPin, MessageCircle, Building2 } from 'lucide-react';
import EnquiryForm from '../components/EnquiryForm';
import { COMPANIES, GROUP_INFO } from '../data/companies';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const defaultCompany = searchParams.get('company') || 'S&A Synergy';
  const defaultProduct = searchParams.get('product') || '';
  const intent = searchParams.get('intent') === 'quote' ? 'quote' : 'enquiry';

  return (
    <>
      <Helmet>
        <title>Contact Us | S&amp;A Synergy Corporate Group</title>
        <meta
          name="description"
          content="Contact S&A Synergy, S&A Marketing, or Advay Bharat Enterprises for product enquiries and business quotes."
        />
      </Helmet>

      {/* Header Banner */}
      <section className="bg-navy-950 py-16 text-white sm:py-20">
        <div className="corporate-container max-w-4xl space-y-4">
          <span className="inline-flex items-center rounded-full border border-cyan-400/30 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
            Contact &amp; B2B Enquiries
          </span>
          <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Connect With S&amp;A Synergy
          </h1>
          <p className="text-base leading-relaxed text-silver-200 sm:text-lg">
            Reach out for product catalogues, bulk order quotations, technical specifications, or division-specific enquiries.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 sm:py-20 bg-silver-50">
        <div className="corporate-container grid gap-10 lg:grid-cols-12">
          {/* Left Column: Company Contact Profiles */}
          <div className="lg:col-span-5 space-y-6">
            {/* Verified Business Contact Details */}
            <div className="rounded-3xl border border-royal-500/20 bg-white p-6 sm:p-7 shadow-glass space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-royal-600">
                    Verified Business Details
                  </span>
                  <h2 className="mt-1 font-display text-xl font-bold text-navy-900">
                    Advay Bharat Enterprises
                  </h2>
                  <p className="text-xs font-semibold text-silver-500">
                    COZIANA COMFORT · Home Textiles
                  </p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-royal-600/10 text-royal-600">
                  <Building2 className="h-5 w-5" />
                </div>
              </div>

              <div className="space-y-3.5 text-sm">
                <a
                  href="tel:8799726122"
                  className="flex items-start gap-3 rounded-2xl bg-silver-50 p-3.5 transition hover:bg-royal-600/5"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" />
                  <div>
                    <div className="text-xs text-silver-500">Mobile</div>
                    <div className="font-semibold text-navy-900">8799726122</div>
                  </div>
                </a>

                <a
                  href="mailto:advaybharatent@gmail.com"
                  className="flex items-start gap-3 rounded-2xl bg-silver-50 p-3.5 transition hover:bg-royal-600/5"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" />
                  <div className="min-w-0">
                    <div className="text-xs text-silver-500">Email</div>
                    <div className="break-all font-semibold text-navy-900">
                      advaybharatent@gmail.com
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-3 rounded-2xl bg-silver-50 p-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" />
                  <div>
                    <div className="text-xs text-silver-500">Business Address</div>
                    <div className="font-medium leading-relaxed text-navy-900">
                      Plot No. 33/G5, Rajbagh, Sahibabad, Ghaziabad, Uttar Pradesh – 201005.
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={`https://wa.me/${GROUP_INFO.primaryWhatsapp}?text=${encodeURIComponent(
                  'Hello S&A Synergy / Advay Bharat Enterprises, I have a business enquiry.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp (8799726122)
              </a>
            </div>

            {/* Other Divisions Contact Placeholders */}
            <div className="rounded-3xl border border-silver-200 bg-white p-6 shadow-glass space-y-4">
              <h3 className="font-display text-lg font-bold text-navy-900">
                Other Group Divisions
              </h3>
              <div className="space-y-3">
                {COMPANIES.filter((c) => c.slug !== 'marketing').map((company) => (
                  <div
                    key={company.id}
                    className="rounded-2xl border border-silver-200/80 bg-silver-50/70 p-4 space-y-1.5 text-xs"
                  >
                    <div className="font-display text-sm font-bold text-navy-900">
                      {company.name}
                    </div>
                    <div className="text-silver-500">{company.industry}</div>
                    <div className="pt-1 text-navy-800">
                      <strong>Phone:</strong> {company.contact.mobile}
                    </div>
                    <div className="text-navy-800">
                      <strong>Email:</strong> {company.contact.email}
                    </div>
                    <div className="text-navy-800">
                      <strong>Address:</strong> {company.contact.address}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Validated Frontend-Ready Contact Form */}
          <div className="lg:col-span-7">
            <EnquiryForm
              defaultCompany={defaultCompany}
              defaultProduct={defaultProduct}
              intent={intent}
            />
          </div>
        </div>
      </section>
    </>
  );
}
