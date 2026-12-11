import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, PackageCheck } from 'lucide-react';
import { DivisionBadgeLogo } from './BrandLogo';

export default function CompanyCard({ company }) {
  const associatedName = company.isPlaceholder
    ? 'Business profile coming soon'
    : company.associatedName;
  const industry = company.isPlaceholder
    ? 'Business division'
    : company.industry;
  const description = company.isPlaceholder
    ? 'This division is being developed. Company details and product information will be added when confirmed.'
    : company.shortDescription;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-silver-200/90 bg-white shadow-[0_12px_36px_-22px_rgba(10,22,40,0.28)] transition-all duration-300 hover:-translate-y-1.5 hover:border-royal-500/30 hover:shadow-card-hover">
      {/* Industry Image */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy-900">
        <img
          src={company.image}
          alt={`${company.name} — ${industry}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/15 to-navy-950/5" />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="rounded-full border border-white/20 bg-navy-950/70 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-md">
            Division {company.code.replace('DIV-', '')}
          </span>
          {company.isPlaceholder && (
            <span className="rounded-full border border-white/20 bg-white/90 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-navy-800 backdrop-blur-md">
              In Development
            </span>
          )}
        </div>
        <div className="absolute inset-x-5 bottom-4">
          <p className="line-clamp-2 text-[11px] font-bold uppercase leading-5 tracking-[0.1em] text-cyan-200">
            {industry}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <DivisionBadgeLogo slug={company.slug} />
          <div className="min-w-0 pt-0.5">
            <h3 className="font-display text-lg font-bold leading-tight text-navy-900 sm:text-xl">
              {company.name}
            </h3>
            <p className="mt-1 text-xs font-semibold text-royal-700">
              {associatedName}
            </p>
          </div>
        </div>

        <p className="mt-4 flex-1 text-[13px] leading-6 text-silver-500 sm:text-sm">
          {description}
        </p>

        {/* Actions */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-silver-100 pt-5">
          <Link
            to={company.productRoute}
            className="btn-primary min-w-0 px-2.5 py-3 text-[11px] sm:px-3 sm:text-xs"
          >
            <PackageCheck className="h-4 w-4 shrink-0" />
            <span>Products</span>
          </Link>
          <Link
            to={company.detailsRoute}
            className="btn-secondary min-w-0 px-2.5 py-3 text-[11px] sm:px-3 sm:text-xs"
          >
            <Building2 className="h-4 w-4 shrink-0" />
            <span>Profile</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </Link>
        </div>
      </div>
    </article>
  );
}
