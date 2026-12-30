import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe, MessageCircle, ArrowRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { GROUP_INFO, CONTACT_EMAILS } from '../data/companies';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-[#0A1628] to-[#0B1C32] text-silver-200">
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-royal-500/[0.08] blur-3xl" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />

      <div className="relative mx-auto w-full max-w-[1600px] px-4 py-9 sm:px-6 sm:py-11 lg:px-8 2xl:px-12">
        <div className="grid gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-5">
          {/* Column 1: Company Introduction */}
          <div className="order-1 space-y-4 lg:col-span-3">
            <Link to="/" aria-label="S&A Synergy Home">
              <BrandLogo dark />
            </Link>
            <p className="max-w-sm text-sm leading-6 text-silver-300">
              {GROUP_INFO.shortIntro}
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={`https://wa.me/${GROUP_INFO.primaryWhatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Business Enquiry"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.045] text-silver-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-cyan-300"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href="mailto:advaybharatent@gmail.com"
                aria-label="Email S&A Marketing / Advay Bharat Enterprises"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.045] text-silver-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-cyan-300"
              >
                <Mail className="h-4 w-4" />
              </a>
              <Link
                to="/companies"
                aria-label="Explore company divisions"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.045] text-silver-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-cyan-300"
              >
                <Globe className="h-4 w-4" />
              </Link>
              <a
                href="tel:8799726122"
                aria-label="Call Advay Bharat Enterprises"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.045] text-silver-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-cyan-300"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="order-2 space-y-3 lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.1em] text-white">
              Quick Links
            </h3>
            <ul className="space-y-2 text-xs leading-5">
              <li>
                <Link to="/" className="text-silver-300 transition hover:text-cyan-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-silver-300 transition hover:text-cyan-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/companies" className="text-silver-300 transition hover:text-cyan-300">
                  Our Companies
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-silver-300 transition hover:text-cyan-300">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact?intent=quote"
                  className="inline-flex items-center gap-1 font-medium text-cyan-400 transition hover:text-white"
                >
                  Request a Quote <ArrowRight className="h-3 w-3 shrink-0" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Product Categories */}
          <div className="order-3 space-y-3 lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.1em] text-white">
              Product Categories
            </h3>
            <div className="space-y-3 text-sm">
              <div>
                <Link
                  to="/products/sanergy"
                  className="font-semibold text-white transition hover:text-cyan-400"
                >
                  S&amp;A Synergy
                </Link>
                <p className="mt-1 text-xs leading-5 text-silver-400">
                  Fibre Glass, Electrical Insulation, Transformer Components
                </p>
              </div>
              <div>
                <Link
                  to="/products/marketing"
                  className="font-semibold text-white transition hover:text-cyan-400"
                >
                  S&amp;A Marketing
                </Link>
                <p className="mt-1 text-xs leading-5 text-silver-400">
                  Industrial Supplies, Hardware, Safety &amp; Electrical Products
                </p>
              </div>
              <div>
                <Link
                  to="/products/third-company"
                  className="font-semibold text-white transition hover:text-cyan-400"
                >
                  Advay Bharat Enterprises
                </Link>
                <p className="mt-1 text-xs leading-5 text-silver-400">
                  COZIANA COMFORT · Home Textiles &amp; Bedding
                </p>
              </div>
            </div>
          </div>

          {/* Column 4: Contact Details */}
          <div className="order-4 space-y-3 lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.1em] text-white">
              Contact Details
            </h3>
            <div className="space-y-2.5 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.025] p-4 text-xs shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-cyan-300">
                Advay Bharat Enterprises
              </p>
              <a
                href="tel:8799726122"
                className="flex items-start gap-3 text-silver-300 transition hover:text-white"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                <span>8799726122</span>
              </a>
              {CONTACT_EMAILS.map((email) => (
                <a
                  key={email}
                  href={`mailto:${email}`}
                  className="flex items-start gap-3 break-all text-silver-300 transition hover:text-white"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                  <span>{email}</span>
                </a>
              ))}
              <div className="flex items-start gap-3 text-silver-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                <span className="text-xs leading-5">
                  Plot No. 33/G5, Rajbagh, Sahibabad, Ghaziabad, Uttar Pradesh – 201005.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-5 text-xs text-silver-400 sm:flex-row sm:gap-4">
          <p>&copy; {year} S&amp;A Synergy Corporate Group. All rights reserved.</p>
          <p className="text-center sm:text-right">
            Unified Business Identity · S&amp;A Synergy · S&amp;A Marketing · Advay Bharat Enterprises
          </p>
        </div>
      </div>
    </footer>
  );
}
