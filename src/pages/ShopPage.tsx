import React, { useMemo, useState } from 'react';
import { ChevronRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { COLLECTIONS, PRODUCTS } from '../data/catalog';
import {
  CollectionSlug,
  FabricType,
  FilterState,
  Language,
  OccasionType,
  Product,
  RouteId,
  SareeColorway,
} from '../types';
import { formatBDT } from '../utils/format';
import { ProductCard } from '../components/ProductCard';

interface ShopPageProps {
  lang: Language;
  filters: FilterState;
  onChangeFilters: (next: FilterState) => void;
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
  onQuickAdd: (product: Product, colorwayId: string) => void;
  onNavigate: (route: RouteId, param?: string) => void;
}

const FABRICS: Array<FabricType | 'All'> = [
  'All',
  'Cotton',
  'Linen',
  'Muslin',
  'Georgette',
  'Silk Blend',
  'Soft Jamdani',
];

const OCCASIONS: Array<OccasionType | 'All'> = [
  'All',
  'Everyday',
  'Office',
  'Festive',
  'Party',
  'After Dark',
  'Heritage',
];

const COLOR_GROUPS: Array<{ label: SareeColorway['colorGroup'] | 'All'; hex: string }> = [
  { label: 'All', hex: '#FAF6F0' },
  { label: 'Berry', hex: '#733F50' },
  { label: 'Dusty Rose', hex: '#C98291' },
  { label: 'Ink Blue', hex: '#314B70' },
  { label: 'Forest Green', hex: '#526B59' },
  { label: 'Ivory & Gold', hex: '#E8DEC9' },
];

export const ShopPage: React.FC<ShopPageProps> = ({
  lang,
  filters,
  onChangeFilters,
  wishlist,
  onToggleWishlist,
  onQuickAdd,
  onNavigate,
}) => {
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(8);

  const filtered = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (filters.fabric !== 'All' && p.fabric !== filters.fabric) return false;
      if (filters.occasion !== 'All' && p.occasion !== filters.occasion) return false;
      if (filters.collection !== 'All' && p.collection !== filters.collection) return false;
      if (p.price < filters.minPrice || p.price > filters.maxPrice) return false;
      if (
        filters.colorGroup !== 'All' &&
        !p.colorways.some((c) => c.colorGroup === filters.colorGroup)
      ) {
        return false;
      }
      if (q) {
        const hay = `${p.name} ${p.nameBn} ${p.fabric} ${p.occasion} ${p.subtitle} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (filters.sortBy === 'price-asc') return a.price - b.price;
      if (filters.sortBy === 'price-desc') return b.price - a.price;
      if (filters.sortBy === 'bestselling') return (a.bestsellerRank ?? 99) - (b.bestsellerRank ?? 99);
      if (filters.sortBy === 'top-rated') return b.rating - a.rating;
      return Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival));
    });
  }, [filters]);

  const activeChips: Array<{ label: string; clear: () => void }> = [];
  if (filters.fabric !== 'All') {
    activeChips.push({
      label: `Fabric: ${filters.fabric}`,
      clear: () => onChangeFilters({ ...filters, fabric: 'All' }),
    });
  }
  if (filters.occasion !== 'All') {
    activeChips.push({
      label: `Occasion: ${filters.occasion}`,
      clear: () => onChangeFilters({ ...filters, occasion: 'All' }),
    });
  }
  if (filters.colorGroup !== 'All') {
    activeChips.push({
      label: `Colour: ${filters.colorGroup}`,
      clear: () => onChangeFilters({ ...filters, colorGroup: 'All' }),
    });
  }
  if (filters.collection !== 'All') {
    const colName = COLLECTIONS.find((c) => c.slug === filters.collection)?.title ?? filters.collection;
    activeChips.push({
      label: `Collection: ${colName}`,
      clear: () => onChangeFilters({ ...filters, collection: 'All' }),
    });
  }
  if (filters.maxPrice < 3500) {
    activeChips.push({
      label: `Max ${formatBDT(filters.maxPrice)}`,
      clear: () => onChangeFilters({ ...filters, maxPrice: 3500 }),
    });
  }
  if (filters.search.trim()) {
    activeChips.push({
      label: `“${filters.search}”`,
      clear: () => onChangeFilters({ ...filters, search: '' }),
    });
  }

  const clearAll = () => {
    onChangeFilters({
      search: '',
      fabric: 'All',
      occasion: 'All',
      colorGroup: 'All',
      collection: 'All',
      minPrice: 1500,
      maxPrice: 3500,
      sortBy: 'newest',
    });
  };

  const FilterControls = () => (
    <div className="space-y-6">
      {/* Price Slider */}
      <div className="space-y-3 pb-5 border-b border-[#E3D9CB]">
        <div className="flex items-center justify-between">
          <label htmlFor="price-range" className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4E53]">
            Price Ceiling
          </label>
          <span className="text-xs font-semibold tabular-nums text-[#733F50]">
            Up to {formatBDT(filters.maxPrice)}
          </span>
        </div>
        <input
          id="price-range"
          type="range"
          min={1500}
          max={3500}
          step={100}
          value={filters.maxPrice}
          onChange={(e) => onChangeFilters({ ...filters, maxPrice: Number(e.target.value) })}
          className="w-full accent-[#733F50]"
        />
        <div className="flex justify-between text-[11px] text-[#5C4E53] tabular-nums">
          <span>৳1,500</span>
          <span>৳2,500</span>
          <span>৳3,500</span>
        </div>
      </div>

      {/* Colour Swatches */}
      <div className="space-y-3 pb-5 border-b border-[#E3D9CB]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4E53]">
          Colour Family
        </p>
        <div className="flex flex-wrap gap-2">
          {COLOR_GROUPS.map((cg) => (
            <button
              key={cg.label}
              type="button"
              onClick={() => onChangeFilters({ ...filters, colorGroup: cg.label })}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[3px] border text-xs transition-colors ${
                filters.colorGroup === cg.label
                  ? 'border-[#733F50] bg-[#733F50] text-[#F5EFE6] font-semibold'
                  : 'border-[#E3D9CB] bg-white text-[#2A2024] hover:border-[#733F50]'
              }`}
            >
              {cg.label !== 'All' && (
                <span
                  className="w-3 h-3 rounded-[2px] border border-black/15"
                  style={{ backgroundColor: cg.hex }}
                />
              )}
              <span>{cg.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Fabric */}
      <div className="space-y-2.5 pb-5 border-b border-[#E3D9CB]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4E53]">
          Fabric
        </p>
        <div className="space-y-1">
          {FABRICS.map((fab) => (
            <button
              key={fab}
              type="button"
              onClick={() => onChangeFilters({ ...filters, fabric: fab })}
              className={`w-full text-left px-2.5 py-1.5 rounded-[3px] text-sm transition-colors ${
                filters.fabric === fab
                  ? 'bg-[#733F50] text-[#F5EFE6] font-medium'
                  : 'text-[#2A2024] hover:bg-[#FAF6F0]'
              }`}
            >
              {fab}
            </button>
          ))}
        </div>
      </div>

      {/* Occasion */}
      <div className="space-y-2.5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4E53]">
          Occasion
        </p>
        <div className="space-y-1">
          {OCCASIONS.map((occ) => (
            <button
              key={occ}
              type="button"
              onClick={() => onChangeFilters({ ...filters, occasion: occ })}
              className={`w-full text-left px-2.5 py-1.5 rounded-[3px] text-sm transition-colors ${
                filters.occasion === occ
                  ? 'bg-[#733F50] text-[#F5EFE6] font-medium'
                  : 'text-[#2A2024] hover:bg-[#FAF6F0]'
              }`}
            >
              {occ}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 sm:py-12 pb-20">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#5C4E53] mb-6">
        <button type="button" onClick={() => onNavigate('home')} className="hover:text-[#733F50]">
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#2A2024] font-medium">Shop All Sarees</span>
      </nav>

      {/* Page Title & Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E3D9CB]">
        <div>
          <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-[#2A2024]">
            {lang === 'bn' ? 'সব শাড়ি' : 'The Saree Catalogue'}
          </h1>
          <p className="text-sm text-[#5C4E53] mt-1.5 tabular-nums">
            Showing {Math.min(visibleCount, filtered.length)} of {filtered.length} handcrafted weaves · ৳1,550–৳3,450
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Search Input */}
          <div className="relative flex-1 sm:w-56">
            <Search className="w-4 h-4 text-[#5C4E53] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={filters.search}
              onChange={(e) => onChangeFilters({ ...filters, search: e.target.value })}
              placeholder="Search saree or weave..."
              aria-label="Filter sarees by keyword"
              className="w-full min-h-[42px] pl-9 pr-3 py-2 bg-white border border-[#E3D9CB] rounded-[3px] text-sm focus:border-[#733F50] focus:outline-none"
            />
          </div>

          {/* Mobile Filter Trigger */}
          <button
            type="button"
            onClick={() => setMobileSheetOpen(true)}
            className="lg:hidden min-h-[42px] px-3.5 py-2 border border-[#E3D9CB] bg-[#FAF6F0] rounded-[3px] inline-flex items-center gap-1.5 text-xs font-semibold text-[#2A2024]"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filters
          </button>

          {/* Sort Select */}
          <select
            aria-label="Sort sarees"
            value={filters.sortBy}
            onChange={(e) =>
              onChangeFilters({ ...filters, sortBy: e.target.value as FilterState['sortBy'] })
            }
            className="min-h-[42px] px-3 py-2 bg-white border border-[#E3D9CB] rounded-[3px] text-xs font-medium text-[#2A2024] focus:border-[#733F50] focus:outline-none"
          >
            <option value="newest">Sort: Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="bestselling">Bestselling</option>
            <option value="top-rated">Top Rated</option>
          </select>
        </div>
      </div>

      {/* Active Filter Chips */}
      {activeChips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 py-4 border-b border-[#E3D9CB]">
          {activeChips.map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={chip.clear}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FAF6F0] border border-[#733F50]/40 text-xs font-medium text-[#733F50] rounded-[3px] hover:bg-[#733F50] hover:text-white transition-colors"
            >
              <span>{chip.label}</span>
              <X className="w-3 h-3" />
            </button>
          ))}
          <button
            type="button"
            onClick={clearAll}
            className="text-xs font-semibold text-[#314B70] underline underline-offset-4 ml-1"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Main Content Layout: Desktop Sidebar + Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-24 bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] p-5">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E3D9CB]">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#2A2024]">
                Refine Weaves
              </span>
              {activeChips.length > 0 && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="text-xs text-[#314B70] hover:underline"
                >
                  Reset
                </button>
              )}
            </div>
            <FilterControls />
          </div>
        </aside>

        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] p-10 text-center space-y-4">
              <h2 className="font-editorial text-2xl text-[#2A2024]">
                No sarees match your current selection
              </h2>
              <p className="text-sm text-[#5C4E53] max-w-md mx-auto">
                Try widening your price ceiling or switching fabric filters. Here are quick ways back into our collection:
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={clearAll}
                  className="px-4 py-2 bg-[#733F50] text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px]"
                >
                  Reset All Filters
                </button>
                <button
                  type="button"
                  onClick={() => onChangeFilters({ ...filters, fabric: 'Cotton', colorGroup: 'All', search: '', maxPrice: 3500 })}
                  className="px-4 py-2 border border-[#733F50] text-[#733F50] text-xs font-semibold rounded-[3px]"
                >
                  Browse Everyday Cotton
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.slice(0, visibleCount).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    lang={lang}
                    isWishlisted={wishlist.includes(product.id)}
                    onToggleWishlist={onToggleWishlist}
                    onQuickAdd={onQuickAdd}
                    onOpenProduct={(slug) => onNavigate('product', slug)}
                  />
                ))}
              </div>

              {visibleCount < filtered.length && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 6)}
                    className="min-h-[44px] px-7 py-2.5 border border-[#733F50] text-[#733F50] hover:bg-[#733F50] hover:text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px] transition-colors"
                  >
                    Load More Sarees ({filtered.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Filter Bottom Sheet */}
      {mobileSheetOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex items-end">
          <div
            className="fixed inset-0 bg-[#2A2024]/50 backdrop-blur-xs"
            onClick={() => setMobileSheetOpen(false)}
          />
          <div className="relative w-full max-h-[82vh] bg-[#F5EFE6] rounded-t-[8px] border-t border-[#E3D9CB] flex flex-col overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E3D9CB] flex items-center justify-between bg-[#FAF6F0]">
              <h2 className="font-editorial text-xl font-medium text-[#2A2024]">Filter Sarees</h2>
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                aria-label="Close filters"
                className="w-10 h-10 flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto">
              <FilterControls />
            </div>
            <div className="p-4 border-t border-[#E3D9CB] bg-[#FAF6F0] flex gap-3">
              <button
                type="button"
                onClick={clearAll}
                className="flex-1 min-h-[44px] border border-[#733F50] text-[#733F50] text-xs font-semibold uppercase rounded-[3px]"
              >
                Clear All
              </button>
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                className="flex-1 min-h-[44px] bg-[#733F50] text-[#F5EFE6] text-xs font-semibold uppercase rounded-[3px]"
              >
                Show {filtered.length} Results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
