import React from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { Helmet, HelmetProvider } from 'react-helmet-async';

import ScrollToTop from './components/ScrollToTop';
import Header from './components/Header';
import Footer from './components/Footer';
import AppRoutes from './routes/AppRoutes';
import { CartProvider } from './context/CartContext';

function RouteSeo() {
  const { pathname } = useLocation();
  const canonicalUrl = `https://snasynergy.in${pathname === '/' ? '/' : pathname}`;

  return (
    <Helmet>
      <link rel="canonical" href={canonicalUrl} />
      <meta property="og:url" content={canonicalUrl} />
    </Helmet>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <CartProvider>
          <RouteSeo />
          <ScrollToTop />
          <div className="flex min-h-screen flex-col bg-silver-50 text-navy-900">
            <Header />
            <main className="flex-1">
              <AppRoutes />
            </main>
            <Footer />
          </div>
        </CartProvider>
      </BrowserRouter>
    </HelmetProvider>
  );
}
