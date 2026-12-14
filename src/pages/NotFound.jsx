import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Home, Building2 } from 'lucide-react';

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | S&amp;A Synergy</title>
      </Helmet>

      <section className="py-24 sm:py-32 bg-silver-50">
        <div className="corporate-container">
          <div className="glass-panel mx-auto max-w-xl rounded-3xl p-8 sm:p-12 text-center space-y-5">
            <span className="inline-flex rounded-full bg-royal-600/10 px-4 py-1.5 font-display text-xs font-bold uppercase tracking-widest text-royal-700">
              Error 404
            </span>
            <h1 className="font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
              Page Not Found
            </h1>
            <p className="text-sm leading-relaxed text-silver-500">
              The page or product entry you requested could not be found. Return to the S&amp;A Synergy homepage or explore our three company divisions.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link to="/" className="btn-primary py-2.5 px-5 text-xs">
                <Home className="h-4 w-4" />
                Back to Home
              </Link>
              <Link to="/companies" className="btn-secondary py-2.5 px-5 text-xs">
                <Building2 className="h-4 w-4" />
                Our Companies
              </Link>
              <button
                type="button"
                onClick={() => window.history.back()}
                className="btn-secondary py-2.5 px-4 text-xs"
              >
                <ArrowLeft className="h-4 w-4" />
                Go Back
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
