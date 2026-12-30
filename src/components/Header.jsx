import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  Layers,
  Cpu,
  Building,
  Search,
  Phone,
  Mail,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import BrandLogo from './BrandLogo';
import { SANERGY_PRODUCTS } from '../data/sanergyProducts';
import { MARKETING_PRODUCTS } from '../data/marketingProducts';
import { THIRD_COMPANY_PRODUCTS } from '../data/thirdCompanyProducts';
import { COMPANIES, CONTACT_EMAILS } from '../data/companies';

const SEARCHABLE_PRODUCTS = [...SANERGY_PRODUCTS, ...MARKETING_PRODUCTS];
const MARKETING_CONTACT = COMPANIES.find((company) => company.slug === 'marketing')?.contact;
const PRODUCT_VARIANT_SUFFIX = /\s*-\s*(?:Type\s+\d+|Yellow|White|Red|Green)$/i;

function getProductMenuItems(company) {
  const items = new Map();

  company.products.forEach((product) => {
    const name = product.name.replace(PRODUCT_VARIANT_SUFFIX, '').trim();
    if (items.has(name)) return;

    const isVariant = name !== product.name;
    items.set(name, {
      id: product.id,
      name,
      to: isVariant
        ? `${company.to}?search=${encodeURIComponent(name)}`
        : `/products/${product.companySlug}/${product.slug}`,
    });
  });

  return [...items.values()];
}

function ProductSearch({ value, onChange, onSubmit, className = '' }) {
  return (
    <form
      onSubmit={onSubmit}
      role="search"
      className={`flex items-center rounded-full border border-silver-300 bg-white p-1 shadow-sm transition hover:border-silver-400 focus-within:border-royal-600 focus-within:ring-2 focus-within:ring-royal-600/15 ${className}`}
    >
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search products..."
        aria-label="Search products"
        className="h-9 min-w-0 flex-1 rounded-full border-0 bg-transparent pl-3.5 pr-2 text-sm text-navy-900 outline-none placeholder:text-silver-400 focus:ring-0"
      />
      <button
        type="submit"
        aria-label="Submit product search"
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#175c9d] text-white transition hover:bg-royal-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
      >
        <Search className="h-4 w-4" />
      </button>
    </form>
  );
}

const PRODUCT_COMPANIES = [
  {
    name: 'S&A Synergy',
    subtitle: 'A dedicated unit for Transformer insulating material and accessories',
    to: '/products/sanergy',
    icon: Layers,
    products: SANERGY_PRODUCTS,
  },
  {
    name: 'S&A Marketing',
    subtitle: 'Your Trusted Partner for Hardware, Electrical & Safety Supplies',
    to: '/products/marketing',
    icon: Cpu,
    products: MARKETING_PRODUCTS,
  },
  {
    name: 'Advay Bharat Enterprises',
    subtitle: 'COZIANA COMFORT · Home Furnishings',
    to: '/products/third-company',
    icon: Building,
    products: THIRD_COMPANY_PRODUCTS.filter((product) => !product.isPlaceholder),
  },
];

function ProductCatalogGroups() {
  return (
    <div className="grid max-h-[min(58vh,30rem)] grid-cols-1 gap-3 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
      {PRODUCT_COMPANIES.map((company) => {
        const Icon = company.icon;
        const menuProducts = getProductMenuItems(company);

        return (
          <section
            key={company.to}
            className="flex min-h-[15rem] flex-col rounded-2xl border border-white/10 bg-white/[0.035] p-3 transition hover:border-cyan-300/30 hover:bg-white/[0.055]"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-300">
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-semibold text-white">{company.name}</h3>
                <p className="mt-0.5 truncate text-[11px] text-[#a3a3a3]">
                  {company.subtitle}
                </p>
              </div>
              <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.06] px-2 py-1 text-[10px] font-semibold text-slate-300">
                {company.products.length || 'Updating'}
              </span>
            </div>
            <ul className="mt-3 max-h-40 flex-1 space-y-1 overflow-y-auto pr-1">
              {menuProducts.length ? (
                menuProducts.map((product) => (
                  <li key={product.id}>
                    <Link
                      to={product.to}
                      className="group/link flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-[11px] leading-4 text-slate-300 transition hover:bg-cyan-300/10 hover:text-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                    >
                      <span className="min-w-0 break-words">{product.name}</span>
                      <ArrowUpRight className="h-3 w-3 shrink-0 text-cyan-300 opacity-0 transition group-hover/link:opacity-100 group-focus-visible/link:opacity-100" />
                    </Link>
                  </li>
                ))
              ) : (
                <li className="px-2 py-2 text-xs leading-5 text-slate-400">
                  Product details are being prepared.
                </li>
              )}
            </ul>
            <Link
              to={company.to}
              className="mt-3 inline-flex items-center gap-1.5 border-t border-white/10 pt-2.5 text-xs font-semibold text-cyan-300 transition hover:text-cyan-100"
            >
              Browse catalog <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </section>
        );
      })}
    </div>
  );
}

export default function Header() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    function handleEscape(e) {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isProductsActive = location.pathname.startsWith('/products');
  const handleProductSearch = (event) => {
    event.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;

    const normalizedQuery = query.toLowerCase();
    const matchedProduct = SEARCHABLE_PRODUCTS.find((product) => {
      const searchableFields = [
        product.name,
        product.category,
        product.shortDescription,
        ...(product.specifications || []).flatMap(({ label, value }) => [label, value]),
      ];
      return searchableFields.some((field) => field.toLowerCase().includes(normalizedQuery));
    });

    navigate(`/products/${matchedProduct?.companySlug || 'sanergy'}?search=${encodeURIComponent(query)}`);
    setSearchQuery('');
    setMobileOpen(false);
  };

  const navLinkClass = ({ isActive }) =>
    `relative px-3.5 py-3 text-[14px] font-medium transition-colors duration-150 ${
      isActive
        ? 'text-white after:absolute after:bottom-0 after:left-3.5 after:right-3.5 after:h-[2px] after:rounded-full after:bg-cyan-300'
        : 'text-white/85 hover:text-white'
    }`;

  return (
    <header className="glass-nav sticky top-0 z-50 w-full transition-all">
      <div className="mx-auto w-full px-3 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <div className="mx-auto flex h-16 max-w-[1800px] items-center gap-3 sm:h-[76px] sm:gap-6">
          <Link to="/" aria-label="S&A Synergy Home" className="shrink-0">
            <BrandLogo size="sm" />
          </Link>
          <ProductSearch
            value={searchQuery}
            onChange={setSearchQuery}
            onSubmit={handleProductSearch}
            className="mx-auto hidden w-full max-w-[560px] flex-1 lg:flex"
          />
          <div className="ml-auto hidden shrink-0 items-center gap-2 text-xs lg:flex">
            {MARKETING_CONTACT?.mobile && (
              <a
                href={`tel:+91${MARKETING_CONTACT.mobile}`}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-2 py-1 font-medium text-navy-800 transition hover:bg-royal-600/[0.06] hover:text-royal-700"
              >
                <Phone className="h-4 w-4 shrink-0 text-royal-600" />
                +91 {MARKETING_CONTACT.mobile}
              </a>
            )}
            <div className="flex flex-col items-start">
              {CONTACT_EMAILS.map((email) => (
                <a
                  key={email}
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-2 py-0.5 font-medium text-navy-800 transition hover:bg-royal-600/[0.06] hover:text-royal-700"
                >
                  <Mail className="h-4 w-4 shrink-0 text-royal-600" />
                  {email}
                </a>
              ))}
            </div>
          </div>
          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <Link to="/contact?intent=quote" className="btn-primary px-5 py-3 text-xs shadow-md shadow-royal-600/10">
              Request a Quote
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="ml-auto inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-silver-200 bg-white/80 text-navy-900 transition hover:bg-silver-100 lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <nav className="hidden border-y border-white/10 bg-gradient-to-r from-navy-900 via-[#174a7a] to-navy-900 shadow-sm lg:block" aria-label="Main Navigation">
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
          <div className="mx-auto flex h-[48px] max-w-[1800px] items-center gap-1">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About Us
            </NavLink>
            <NavLink to="/companies" className={navLinkClass}>
              Our Companies
            </NavLink>

            <div
              className="relative"
              ref={dropdownRef}
              onMouseEnter={() => setDropdownOpen(true)}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen(true)}
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                className={`relative inline-flex items-center gap-1.5 px-3.5 py-3 text-[14px] font-medium transition-colors duration-150 ${
                  isProductsActive
                    ? 'font-semibold text-white after:absolute after:bottom-0 after:left-3.5 after:right-3.5 after:h-[2px] after:rounded-full after:bg-cyan-300'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                Products
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180 text-cyan-300' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                    className="pointer-events-none fixed inset-x-0 top-[7.75rem] z-[100] flex justify-center px-3 sm:px-5"
                  >
                    <div
                      className="pointer-events-auto max-h-[calc(100vh-9rem)] w-full max-w-[76rem] overflow-y-auto rounded-3xl border border-white/10 bg-[#111827]/[0.98] p-3 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:p-4"
                      role="region"
                      aria-label="Company Product Catalogs"
                    >
                      <div className="flex items-center justify-between gap-3 px-1 pb-2.5">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-cyan-300">
                            Product divisions
                          </span>
                          <p className="mt-0.5 text-xs text-slate-400">
                            Choose a product to view its details
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 text-[10px] font-semibold text-slate-300">
                          3 divisions
                        </span>
                      </div>
                      <Link
                        to="/products"
                        className={`mb-3 flex items-center justify-between rounded-xl border border-white/10 px-3 py-2.5 text-sm font-semibold transition ${
                          location.pathname === '/products'
                            ? 'bg-cyan-300/10 text-cyan-200'
                            : 'bg-white/[0.035] text-white hover:border-cyan-300/30 hover:bg-cyan-300/[0.08]'
                        }`}
                      >
                        <span>Browse all product divisions</span>
                        <ArrowUpRight className="h-4 w-4 text-cyan-300" />
                      </Link>
                      <ProductCatalogGroups />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink to="/contact" className={navLinkClass}>
              Contact Us
            </NavLink>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-silver-200/80 bg-white/95 backdrop-blur-xl lg:hidden"
          >
            <div className="corporate-container space-y-2 py-5">
              <ProductSearch
                value={searchQuery}
                onChange={setSearchQuery}
                onSubmit={handleProductSearch}
                className="mb-3 w-full"
              />
              {MARKETING_CONTACT?.mobile && (
                <a
                  href={`tel:+91${MARKETING_CONTACT.mobile}`}
                  className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm text-navy-800 hover:bg-silver-100"
                >
                  <Phone className="h-4 w-4 text-royal-600" />
                  +91 {MARKETING_CONTACT.mobile}
                </a>
              )}
              {CONTACT_EMAILS.map((email) => (
                <a
                  key={email}
                  href={`mailto:${email}`}
                  className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm text-navy-800 hover:bg-silver-100"
                >
                  <Mail className="h-4 w-4 text-royal-600" />
                  {email}
                </a>
              ))}
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `block rounded-xl px-4 py-3 text-sm font-semibold ${
                    isActive ? 'bg-royal-600/10 text-royal-700' : 'text-navy-900 hover:bg-silver-100'
                  }`
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `block rounded-xl px-4 py-3 text-sm font-semibold ${
                    isActive ? 'bg-royal-600/10 text-royal-700' : 'text-navy-900 hover:bg-silver-100'
                  }`
                }
              >
                About Us
              </NavLink>
              <NavLink
                to="/companies"
                className={({ isActive }) =>
                  `block rounded-xl px-4 py-3 text-sm font-semibold ${
                    isActive ? 'bg-royal-600/10 text-royal-700' : 'text-navy-900 hover:bg-silver-100'
                  }`
                }
              >
                Our Companies
              </NavLink>
              {/* Mobile Products Accordion */}
              <div className="rounded-xl border border-silver-200/70 bg-silver-50/70">
                <button
                  type="button"
                  onClick={() => setMobileProductsOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between px-4 py-3 text-sm font-semibold text-navy-900"
                  aria-expanded={mobileProductsOpen}
                >
                  <span>Products</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileProductsOpen ? 'rotate-180 text-royal-600' : ''
                    }`}
                  />
                </button>
                {mobileProductsOpen && (
                  <div className="space-y-1 rounded-b-xl border-t border-[#343434] bg-[#111111] px-2 py-2">
                    <Link
                      to="/products"
                      className={`mb-2 flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold ${
                        location.pathname === '/products'
                          ? 'bg-royal-500/15 text-cyan-300'
                          : 'text-white hover:bg-[#1d1d1d]'
                      }`}
                    >
                      Browse All Product Divisions
                      <ArrowUpRight className="h-4 w-4 text-cyan-300" />
                    </Link>
                    <ProductCatalogGroups />
                  </div>
                )}
              </div>

              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `block rounded-xl px-4 py-3 text-sm font-semibold ${
                    isActive ? 'bg-royal-600/10 text-royal-700' : 'text-navy-900 hover:bg-silver-100'
                  }`
                }
              >
                Contact Us
              </NavLink>

              <div className="pt-2">
                <Link to="/contact?intent=quote" className="btn-primary w-full justify-center">
                  Request a Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
