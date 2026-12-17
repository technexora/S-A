import React from 'react';
import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

import ScrollToTop from './components/ScrollToTop';
import Header from './components/Header';
import Footer from './components/Footer';
import AppRoutes from './routes/AppRoutes';

function RouteSeo() {
  const { pathname } = useLocation();
  const canonicalPath = pathname === '/' || pathname.endsWith('/') ? pathname : `${pathname}/`;
  const canonicalUrl = `https://snasynergy.in${canonicalPath}`;

  return (
    <Helmet>
      <link rel="canonical" href={canonicalUrl} />
      <meta property="og:url" content={canonicalUrl} />
    </Helmet>
  );
}

export default function App() {
  return (
    <>
      <RouteSeo />
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-silver-50 text-navy-900">
        <Header />
        <main className="flex-1">
          <AppRoutes />
        </main>
        <Footer />
      </div>
    </>
  );
}
