import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileSpreadsheet } from 'lucide-react';

export default function CatalogProductCard({ product }) {
  const detailsUrl = `/products/${product.companySlug}/${product.slug}`;
  const quoteUrl = `/contact?company=${encodeURIComponent(product.companyName)}&product=${encodeURIComponent(product.name)}&intent=quote`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-silver-200 bg-white shadow-[0_8px_24px_-18px_rgba(10,22,40,0.35)] transition duration-300 hover:-translate-y-1 hover:border-royal-500/30 hover:shadow-card-hover">
      <Link
        to={detailsUrl}
        className="relative block aspect-[4/3] overflow-hidden bg-silver-100"
        aria-label={`View ${product.name} details`}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full border border-white/80 bg-white/95 px-2.5 py-1 text-[10px] font-semibold text-navy-800 shadow-sm">
          {product.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <h2 className="min-h-12 font-display text-base font-bold leading-snug text-navy-900">
          {product.name}
        </h2>
        <p className="mt-1.5 text-xs leading-5 text-silver-500">
          Product specifications and available options on enquiry.
        </p>
        <div className="mt-auto grid grid-cols-2 gap-2 border-t border-silver-100 pt-4">
          <Link to={detailsUrl} className="btn-primary min-w-0 px-2 py-2.5 text-[11px]">
            View Details <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link to={quoteUrl} className="btn-secondary min-w-0 px-2 py-2.5 text-[11px]">
            <FileSpreadsheet className="h-3.5 w-3.5 text-royal-600" />
            Get Quote
          </Link>
        </div>
      </div>
    </article>
  );
}
