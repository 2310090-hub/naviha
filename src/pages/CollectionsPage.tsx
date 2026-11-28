import React from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { COLLECTIONS, PRODUCTS } from '../data/catalog';
import { CollectionSlug, Language, Product, RouteId } from '../types';
import { ProductCard } from '../components/ProductCard';
import { ResilientImage } from '../components/TextileArtwork';

interface CollectionsPageProps {
  activeSlug?: CollectionSlug;
  lang: Language;
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
  onQuickAdd: (product: Product, colorwayId: string) => void;
  onNavigate: (route: RouteId, param?: string) => void;
}

export const CollectionsPage: React.FC<CollectionsPageProps> = ({
  activeSlug,
  lang,
  wishlist,
  onToggleWishlist,
  onQuickAdd,
  onNavigate,
}) => {
  const activeCollection = activeSlug
    ? COLLECTIONS.find((c) => c.slug === activeSlug)
    : undefined;

  if (activeCollection) {
    const items = PRODUCTS.filter((p) => p.collection === activeCollection.slug);

    return (
      <div className="pb-20">
        {/* Collection Hero */}
        <section
          className="border-b border-[#E3D9CB]"
          style={{ backgroundColor: activeCollection.surfaceHex }}
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 sm:py-16">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#5C4E53] mb-6">
              <button type="button" onClick={() => onNavigate('home')} className="hover:text-[#733F50]">
                Home
              </button>
              <ChevronRight className="w-3.5 h-3.5" />
              <button type="button" onClick={() => onNavigate('collections')} className="hover:text-[#733F50]">
                Collections
              </button>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-[#2A2024] font-medium">{activeCollection.title}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <p
                  className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                  style={{ color: activeCollection.accentHex }}
                >
                  {activeCollection.eyebrow} · {activeCollection.festiveTag}
                </p>
                <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium text-[#2A2024]">
                  {lang === 'bn' ? activeCollection.titleBn : activeCollection.title}
                </h1>
                <p className="text-base sm:text-lg text-[#2A2024] leading-relaxed max-w-xl">
                  {lang === 'bn' ? activeCollection.moodCopyBn : activeCollection.moodCopy}
                </p>
                <p className="text-sm text-[#5C4E53] max-w-xl leading-relaxed">
                  {activeCollection.story}
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="aspect-[4/3] rounded-[4px] overflow-hidden border border-[#E3D9CB]">
                  <ResilientImage
                    src={activeCollection.heroImage}
                    alt={activeCollection.title}
                    fallbackHex={activeCollection.accentHex}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Collection Sarees */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-12">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#E3D9CB]">
            <p className="text-sm text-[#5C4E53] tabular-nums">
              {items.length} curated sarees in {activeCollection.title}
            </p>
            <div className="flex flex-wrap gap-2">
              {COLLECTIONS.map((col) => (
                <button
                  key={col.slug}
                  type="button"
                  onClick={() => onNavigate('collection-detail', col.slug)}
                  className={`px-3 py-1.5 text-xs rounded-[3px] transition-colors ${
                    col.slug === activeCollection.slug
                      ? 'bg-[#733F50] text-[#F5EFE6] font-semibold'
                      : 'bg-[#FAF6F0] border border-[#E3D9CB] text-[#2A2024] hover:border-[#733F50]'
                  }`}
                >
                  {col.title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((product) => (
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
        </section>
      </div>
    );
  }

  // Collections Index
  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 sm:py-14 pb-20 space-y-12">
      <div className="max-w-2xl space-y-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4E53]">
          Bindle Curations · 5 Worlds
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-[#2A2024]">
          {lang === 'bn' ? 'সিগনেচার কালেকশনসমূহ' : 'Collections'}
        </h1>
        <p className="text-base text-[#5C4E53] leading-relaxed">
          Five seasonal edits woven across cotton, linen, muslin, georgette, and silk blends—each designed for a distinct mood of your week.
        </p>
      </div>

      <div className="space-y-8">
        {COLLECTIONS.map((col, idx) => (
          <article
            key={col.slug}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch border border-[#E3D9CB] rounded-[4px] overflow-hidden"
            style={{ backgroundColor: col.surfaceHex }}
          >
            <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
              <div className="h-full min-h-[280px]">
                <ResilientImage
                  src={col.heroImage}
                  alt={col.title}
                  fallbackHex={col.accentHex}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center space-y-4">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em]">
                <span style={{ color: col.accentHex }}>{col.eyebrow}</span>
                <span className="text-[#5C4E53]">·</span>
                <span className="text-[#5C4E53]">{col.festiveTag}</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#2A2024]">
                {lang === 'bn' ? col.titleBn : col.title}
              </h2>
              <p className="text-base text-[#2A2024] leading-relaxed">
                {lang === 'bn' ? col.moodCopyBn : col.moodCopy}
              </p>
              <p className="text-sm text-[#5C4E53] leading-relaxed">{col.story}</p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('collection-detail', col.slug)}
                  className="min-h-[44px] px-5 py-2.5 bg-[#733F50] hover:bg-[#582939] text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px] inline-flex items-center gap-2 transition-colors"
                >
                  Explore {col.title}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
