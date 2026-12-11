import React from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';

export default function ProductFilter({
  categories,
  selectedCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  totalCount,
}) {
  return (
    <div className="glass-panel rounded-3xl p-5 sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-silver-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search products by name or specification..."
            aria-label="Search products by name"
            className="w-full rounded-xl border border-silver-200 bg-white py-2.5 pl-10 pr-9 text-sm text-navy-900 placeholder:text-silver-400 focus:border-royal-500 focus:outline-none focus:ring-2 focus:ring-royal-500/20"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-silver-400 hover:text-navy-900"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Sort & Count */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-medium text-silver-500">
            Showing <strong className="text-navy-900">{totalCount}</strong>{' '}
            {totalCount === 1 ? 'product' : 'products'}
          </span>

          <div className="flex items-center gap-2 rounded-xl border border-silver-200 bg-white px-3 py-2">
            <SlidersHorizontal className="h-3.5 w-3.5 text-royal-600" />
            <label htmlFor="product-sort" className="sr-only">
              Sort products
            </label>
            <select
              id="product-sort"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="bg-transparent text-xs font-semibold text-navy-900 focus:outline-none"
            >
              <option value="featured">Sort: Default Order</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
              <option value="category">Category</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-4 flex flex-wrap gap-2 border-t border-silver-200/70 pt-4">
        {categories.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => onCategoryChange(category)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                active
                  ? 'bg-royal-600 text-white shadow-sm'
                  : 'border border-silver-200 bg-white text-navy-800 hover:border-royal-500/40 hover:text-royal-700'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
}
