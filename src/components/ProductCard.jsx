import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquarePlus, FileSpreadsheet } from 'lucide-react';

export default function ProductCard({ product, showCompanyBadge = true, compact = false }) {
  const detailsUrl = `/products/${product.companySlug}/${product.slug}`;
  const enquiryUrl = `/contact?company=${encodeURIComponent(product.companyName)}&product=${encodeURIComponent(product.name)}&intent=enquiry`;
  const quoteUrl = `/contact?company=${encodeURIComponent(product.companyName)}&product=${encodeURIComponent(product.name)}&intent=quote`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-silver-200/90 bg-white shadow-glass transition-all duration-300 hover:-translate-y-1 hover:border-royal-500/30 hover:shadow-card-hover">
      {/* Product Image */}
      <Link to={detailsUrl} className="relative aspect-[16/9] overflow-hidden bg-silver-100">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover object-[center_65%] transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/25 via-transparent to-navy-950/10" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <span className="rounded-full border border-white/60 bg-white/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-navy-900 shadow-sm backdrop-blur">
            {product.category}
          </span>
          {showCompanyBadge && (
            <span className="rounded-full border border-white/15 bg-navy-950/80 px-3 py-1.5 text-[10px] font-bold text-cyan-200 backdrop-blur">
              {product.companyName}
            </span>
          )}
        </div>
      </Link>

      {/* Body */}
      <div className={`flex flex-1 flex-col p-5 sm:p-6 ${compact ? 'min-h-[255px]' : ''}`}>
        <Link to={detailsUrl} className="block">
          <h3 className="line-clamp-2 min-h-[3.25rem] font-display text-lg font-bold leading-snug text-navy-900 transition-colors group-hover:text-royal-700">
            {product.name}
          </h3>
        </Link>

        {compact && (
          <p className="mt-1 text-xs font-semibold text-royal-700">
            {product.associatedName || product.companyName}
          </p>
        )}

        <p className={`mt-2.5 text-sm leading-relaxed text-silver-500 ${
          compact ? 'min-h-[4.5rem]' : 'line-clamp-2'
        }`}>
          {product.shortDescription}
        </p>

        {/* Key Specifications Preview */}
        {!compact && product.specifications?.length > 0 && (
          <dl className="mt-4 space-y-1.5 rounded-2xl border border-silver-100 bg-silver-50/75 p-3.5 text-xs">
            {product.specifications.slice(0, 2).map((spec) => (
              <div key={spec.label} className="flex items-start justify-between gap-3">
                <dt className="font-medium text-silver-500 shrink-0">{spec.label}</dt>
                <dd className="text-right font-semibold text-navy-800">{spec.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {/* Actions */}
        {compact ? (
          <div className="mt-auto space-y-2.5 border-t border-silver-100 pt-5">
            <div className="grid grid-cols-2 gap-2.5">
              <Link to={detailsUrl} className="btn-primary min-w-0 px-3 py-3 text-xs">
                <ArrowRight className="h-4 w-4" />
                View Product
              </Link>
              <Link to={quoteUrl} className="btn-secondary min-w-0 px-3 py-3 text-xs">
                <FileSpreadsheet className="h-4 w-4 text-royal-600" />
                Get Quote
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-5 flex flex-col gap-2 border-t border-silver-100 pt-3">
            <Link to={detailsUrl} className="btn-primary w-full py-2.5 text-xs">
              View Details
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <div className="grid grid-cols-2 gap-2">
              <Link
                to={enquiryUrl}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-silver-200 bg-silver-50 px-3 py-2 text-xs font-semibold text-navy-800 transition hover:border-royal-500/40 hover:bg-white hover:text-royal-700"
              >
                <MessageSquarePlus className="h-3.5 w-3.5 text-royal-600" />
                Enquiry
              </Link>
              <Link
                to={quoteUrl}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-silver-200 bg-silver-50 px-3 py-2 text-xs font-semibold text-navy-800 transition hover:border-royal-500/40 hover:bg-white hover:text-royal-700"
              >
                <FileSpreadsheet className="h-3.5 w-3.5 text-cyan-500" />
                Quote
              </Link>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
