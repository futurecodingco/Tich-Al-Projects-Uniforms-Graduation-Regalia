import { ChevronRight, SlidersHorizontal, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { CategoryId, PageRoute, Product } from '../types';

interface ShopPageProps {
  initialCategory: CategoryId;
  styleFilter?: string;
  searchQuery: string;
  wishlistIds: string[];
  onToggleSave: (productId: string) => void;
  onSearchChange: (q: string) => void;
  onNavigate: (next: PageRoute) => void;
  onQuickAdd: (product: Product, size: string, color: string) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc';
type PriceBracket = 'all' | 'under-350' | '350-750' | 'over-750';

export function ShopPage({
  initialCategory,
  styleFilter,
  searchQuery,
  wishlistIds,
  onToggleSave,
  onSearchChange,
  onNavigate,
  onQuickAdd,
}: ShopPageProps) {
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [priceBracket, setPriceBracket] = useState<PriceBracket>('all');

  const activeCategoryMeta =
    CATEGORIES.find((c) => c.id === initialCategory) ?? CATEGORIES[0];

  const availableStyles = useMemo(() => {
    const base =
      initialCategory === 'all'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === initialCategory);
    return Array.from(new Set(base.map((p) => p.styleTag)));
  }, [initialCategory]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (initialCategory !== 'all' && p.category !== initialCategory) return false;
      if (styleFilter && p.styleTag.toLowerCase() !== styleFilter.toLowerCase()) return false;
      if (priceBracket === 'under-350' && p.price >= 350) return false;
      if (priceBracket === '350-750' && (p.price < 350 || p.price > 750)) return false;
      if (priceBracket === 'over-750' && p.price <= 750) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.styleTag.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return [...list].sort((a, b) => a.featuredOrder - b.featuredOrder);
  }, [initialCategory, priceBracket, searchQuery, sortBy, styleFilter]);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-zinc-500" aria-label="Breadcrumb">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          className="hover:text-[#0A0A0A] cursor-pointer"
        >
          Home
        </button>
        <ChevronRight className="h-3.5 w-3.5" />
        <button
          type="button"
          onClick={() => onNavigate({ page: 'shop', category: 'all' })}
          className="hover:text-[#0A0A0A] cursor-pointer"
        >
          Shop
        </button>
        {initialCategory !== 'all' && (
          <>
            <ChevronRight className="h-3.5 w-3.5" />
            <button
              type="button"
              onClick={() => onNavigate({ page: 'shop', category: initialCategory })}
              className="hover:text-[#0A0A0A] cursor-pointer"
            >
              {activeCategoryMeta.label}
            </button>
          </>
        )}
        {styleFilter && (
          <>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-[#0A0A0A]">{styleFilter}</span>
          </>
        )}
      </nav>

      {/* Page Heading & Filters (Single Search Bar lives in Header—no duplicate search here) */}
      <div className="mt-5 flex flex-col gap-4 border-b border-zinc-200 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-display text-3xl font-extrabold uppercase tracking-tight text-[#0A0A0A] sm:text-4xl">
            {styleFilter ? `${activeCategoryMeta.shortLabel} · ${styleFilter}` : activeCategoryMeta.label}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-zinc-600">
            {activeCategoryMeta.description}{' '}
            <span className="font-mono text-xs text-zinc-500 tabular-nums">
              ({filteredProducts.length} styles)
            </span>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="col-span-2 inline-flex items-center justify-between gap-1.5 border border-zinc-300 bg-zinc-50 px-3 py-2 text-xs font-medium text-[#0A0A0A] cursor-pointer"
            >
              <span>Search: &ldquo;{searchQuery}&rdquo;</span>
              <X className="h-3.5 w-3.5" />
            </button>
          )}

          {styleFilter && (
            <button
              type="button"
              onClick={() => onNavigate({ page: 'shop', category: initialCategory })}
              className="col-span-2 inline-flex items-center justify-between gap-1.5 border border-[#0A0A0A] bg-zinc-50 px-3 py-2 text-xs font-medium text-[#0A0A0A] cursor-pointer"
            >
              <span>Style: {styleFilter}</span>
              <X className="h-3.5 w-3.5" />
            </button>
          )}

          <select
            value={priceBracket}
            onChange={(e) => setPriceBracket(e.target.value as PriceBracket)}
            aria-label="Filter by price range"
            className="border border-zinc-300 bg-white px-3 py-2.5 text-xs font-semibold text-[#0A0A0A] focus:outline-none cursor-pointer"
          >
            <option value="all">Price: All</option>
            <option value="under-350">Under R 350</option>
            <option value="350-750">R 350 – R 750</option>
            <option value="over-750">R 750+</option>
          </select>

          <div className="flex items-center gap-2 border border-zinc-300 bg-white px-3 py-2.5">
            <SlidersHorizontal className="h-3.5 w-3.5 text-zinc-500 shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort products"
              className="w-full bg-transparent text-xs font-semibold text-[#0A0A0A] focus:outline-none cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Style Sub-Filters */}
      {availableStyles.length > 1 && (
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto py-4">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'shop', category: initialCategory })}
            className={`px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 cursor-pointer ${
              !styleFilter
                ? 'bg-[#0A0A0A] text-white'
                : 'border border-zinc-200 bg-white text-zinc-700 hover:border-[#0A0A0A]'
            }`}
          >
            All Styles
          </button>
          {availableStyles.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() =>
                onNavigate({ page: 'shop', category: initialCategory, style: st })
              }
              className={`px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 cursor-pointer ${
                styleFilter?.toLowerCase() === st.toLowerCase()
                  ? 'bg-[#0A0A0A] text-white'
                  : 'border border-zinc-200 bg-white text-zinc-700 hover:border-[#0A0A0A]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      )}

      {/* 4-Column Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-6 border border-zinc-200 bg-zinc-50 py-16 text-center">
          <p className="font-display text-lg font-bold text-[#0A0A0A]">
            No products matched your filters
          </p>
          <p className="mt-1 text-sm text-zinc-500">
            Clear your search, style, or price range to see all Tich &amp; Al uniform lines.
          </p>
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              setPriceBracket('all');
              onNavigate({ page: 'shop', category: 'all' });
            }}
            className="mt-5 bg-[#0A0A0A] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-12">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isSaved={wishlistIds.includes(product.id)}
              onToggleSave={onToggleSave}
              onSelect={(p) => onNavigate({ page: 'product', productId: p.id })}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      )}
    </div>
  );
}
