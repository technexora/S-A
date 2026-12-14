import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart, getProductKey } from '../context/CartContext';
import { SANERGY_PRODUCTS } from '../data/sanergyProducts';
import { MARKETING_PRODUCTS } from '../data/marketingProducts';
import { THIRD_COMPANY_PRODUCTS } from '../data/thirdCompanyProducts';

const PRODUCT_LOOKUP = new Map(
  [...SANERGY_PRODUCTS, ...MARKETING_PRODUCTS, ...THIRD_COMPANY_PRODUCTS].map((product) => [
    getProductKey(product),
    product,
  ]),
);

export default function Cart() {
  const {
    items,
    totalItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  const cartItems = items
    .map((item) => ({
      ...item,
      product: PRODUCT_LOOKUP.get(item.id),
    }))
    .filter((item) => item.product);

  const quoteProducts = cartItems
    .map(({ product, quantity }) => `${product.name} (Qty: ${quantity})`)
    .join(', ');

  return (
    <>
      <Helmet>
        <title>Shopping Cart | S&amp;A Synergy</title>
        <meta
          name="description"
          content="Review products in your S&A Synergy cart, adjust quantities, and request a quotation."
        />
      </Helmet>

      <section className="bg-gradient-to-r from-navy-950 via-navy-900 to-navy-800 py-10 text-white sm:py-14">
        <div className="corporate-container">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
            Your Selection
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Shopping Cart</h1>
          <p className="mt-2 text-sm text-silver-200">
            Review your products and adjust quantities before requesting a quote.
          </p>
        </div>
      </section>

      <section className="bg-silver-50 py-10 sm:py-14">
        <div className="corporate-container">
          {cartItems.length === 0 ? (
            <div className="mx-auto max-w-xl rounded-3xl border border-silver-200 bg-white px-6 py-12 text-center shadow-glass sm:px-10">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-royal-600/10 text-royal-700">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-navy-900">
                Your cart is empty
              </h2>
              <p className="mt-2 text-sm leading-6 text-silver-500">
                Browse a division catalog and add products to prepare a quotation request.
              </p>
              <Link to="/products" className="btn-primary mt-6">
                Browse Product Divisions
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="grid items-start gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-8">
                {cartItems.map(({ id, quantity, product }) => (
                  <article
                    key={id}
                    className="flex flex-col gap-5 rounded-2xl border border-silver-200 bg-white p-4 shadow-glass sm:flex-row sm:items-center sm:p-5"
                  >
                    <Link
                      to={`/products/${product.companySlug}/${product.slug}`}
                      className="h-28 w-full shrink-0 overflow-hidden rounded-xl bg-silver-100 sm:h-24 sm:w-32"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    </Link>

                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-royal-700">
                        {product.companyName} · {product.category}
                      </p>
                      <Link
                        to={`/products/${product.companySlug}/${product.slug}`}
                        className="mt-1 block font-display text-lg font-bold text-navy-900 transition hover:text-royal-700"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-1 line-clamp-2 text-sm leading-5 text-silver-500">
                        {product.shortDescription}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                      <div className="inline-flex items-center rounded-xl border border-silver-200 bg-silver-50">
                        <button
                          type="button"
                          onClick={() => decreaseQuantity(id)}
                          className="flex h-10 w-10 items-center justify-center rounded-l-xl text-navy-800 transition hover:bg-white hover:text-royal-700"
                          aria-label={`Decrease quantity of ${product.name}`}
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="min-w-10 text-center text-sm font-bold text-navy-900" aria-live="polite">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => increaseQuantity(id)}
                          className="flex h-10 w-10 items-center justify-center rounded-r-xl text-navy-800 transition hover:bg-white hover:text-royal-700"
                          aria-label={`Increase quantity of ${product.name}`}
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(id)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-silver-500 transition hover:text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Remove
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              <aside className="rounded-2xl border border-silver-200 bg-white p-6 shadow-glass lg:sticky lg:top-28 lg:col-span-4">
                <h2 className="font-display text-xl font-bold text-navy-900">Quote Summary</h2>
                <div className="mt-5 flex items-center justify-between border-b border-silver-100 pb-4 text-sm">
                  <span className="text-silver-500">Products</span>
                  <span className="font-semibold text-navy-900">{cartItems.length} items</span>
                </div>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-silver-500">Total quantity</span>
                  <span className="font-semibold text-navy-900">{totalItems}</span>
                </div>
                <p className="mt-4 rounded-xl bg-silver-50 p-3 text-xs leading-5 text-silver-500">
                  Product pricing is provided on request. Submit your selection to receive a quotation.
                </p>
                <Link
                  to={`/contact?intent=quote&product=${encodeURIComponent(quoteProducts)}`}
                  className="btn-primary mt-5 w-full"
                >
                  Request a Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/products"
                  className="mt-3 inline-flex w-full justify-center text-xs font-semibold text-royal-700 hover:underline"
                >
                  Continue browsing
                </Link>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
