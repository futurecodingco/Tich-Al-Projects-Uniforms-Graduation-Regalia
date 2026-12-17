import { ChevronRight, Search, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PageRoute } from '../components/Navbar';
import { ProductCard } from '../components/ProductCard';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { CategoryId, Product } from '../types';

interface ShopPageProps {
  initialCategory: CategoryId;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onNavigate: (next: PageRoute) => void;
  onQuickAdd: (product: Product, size: string, color: string) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc';
type PriceBracket = 'all' | 'under-350' | '350-750' | 'over-750';

export function ShopPage({
  initialCategory,
  searchQuery,
  onSearchChange,
  onNavigate,
  onQuickAdd,
}: ShopPageProps) {
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [priceBracket, setPriceBracket] = useState<PriceBracket>('all');

  const activeCategoryMeta =
    CATEGORIES.find((c) => c.id === initialCategory) ?? CATEGORIES[0];

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (initialCategory !== 'all' && p.category !== initialCategory) return false;
      if (priceBracket === 'under-350' && p.price >= 350) return false;
      if (priceBracket === '350-750' && (p.price < 350 || p.price > 750)) return false;
      if (priceBracket === 'over-750' && p.price <= 750) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return [...list].sort((a, b) => a.featuredOrder - b.featuredOrder);
  }, [initialCategory, priceBracket, searchQuery, sortBy]);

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
            <span className="font-semibold text-[#0A0A0A]">{activeCategoryMeta.label}</span>
          </>
        )}
      </nav>

      {/* Page Heading & Toolbar */}
      <div className="mt-5 flex flex-col gap-4 border-b border-zinc-200 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-display text-3xl font-extrabold uppercase tracking-tight text-[#0A0A0A] sm:text-4xl">
            {activeCategoryMeta.label}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-zinc-600">
            {activeCategoryMeta.description}{' '}
            <span className="font-mono text-xs text-zinc-500 tabular-nums">
              ({filteredProducts.length} styles)
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 border border-zinc-300 bg-white px-3 py-2 focus-within:border-[#0A0A0A]">
            <Search className="h-3.5 w-3.5 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search styles or SKU..."
              aria-label="Search catalog"
              className="w-36 bg-transparent text-xs text-[#0A0A0A] placeholder:text-zinc-400 focus:outline-none sm:w-44"
            />
          </div>

          <select
            value={priceBracket}
            onChange={(e) => setPriceBracket(e.target.value as PriceBracket)}
            aria-label="Filter by price range"
            className="border border-zinc-300 bg-white px-3 py-2 text-xs font-semibold text-[#0A0A0A] focus:outline-none cursor-pointer"
          >
            <option value="all">Price: All</option>
            <option value="under-350">Under R 350</option>
            <option value="350-750">R 350 – R 750</option>
            <option value="over-750">R 750+</option>
          </select>

          <div className="flex items-center gap-2 border border-zinc-300 bg-white px-3 py-2">
            <SlidersHorizontal className="h-3.5 w-3.5 text-zinc-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort products"
              className="bg-transparent text-xs font-semibold text-[#0A0A0A] focus:outline-none cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Filter Strip */}
      <div className="flex items-center gap-2 overflow-x-auto py-5">
        {CATEGORIES.map((cat) => {
          const isSelected = initialCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onNavigate({ page: 'shop', category: cat.id })}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSelected
                  ? 'bg-[#0A0A0A] text-white'
                  : 'border border-zinc-200 bg-white text-zinc-700 hover:border-[#0A0A0A]'
              }`}
            >
              {cat.shortLabel}
            </button>
          );
        })}
      </div>

      {/* 4-Column Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="border border-zinc-200 bg-zinc-50 py-16 text-center">
          <p className="font-display text-lg font-bold text-[#0A0A0A]">
            No products matched your filters
          </p>
          <p className="mt-1 text-sm text-zinc-500">
            Clear your search or price range to see all Tich &amp; Al uniform lines.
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
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-12">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={(p) => onNavigate({ page: 'product', productId: p.id })}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      )}
    </div>
  );
}
