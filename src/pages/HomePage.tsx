import React, { useState } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight, Sparkles, Star } from 'lucide-react';
import {
  COLOUR_STORY_SWATCHES,
  CUSTOMER_REVIEWS,
  FABRIC_PROFILES,
  HERO_IMAGE,
  MOOD_TILES,
  PRODUCTS,
} from '../data/catalog';
import {
  CollectionSlug,
  FabricType,
  Language,
  OccasionType,
  Product,
  RouteId,
  SareeColorway,
} from '../types';
import { formatBDT } from '../utils/format';
import { ProductCard } from '../components/ProductCard';
import { ResilientImage, SareeWeaveVisual } from '../components/TextileArtwork';

interface HomePageProps {
  lang: Language;
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
  onQuickAdd: (product: Product, colorwayId: string) => void;
  onNavigate: (route: RouteId, param?: string) => void;
  onApplyShopFilter: (filter: {
    fabric?: FabricType | 'All';
    occasion?: OccasionType | 'All';
    collection?: CollectionSlug | 'All';
    colorGroup?: SareeColorway['colorGroup'] | 'All';
  }) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  lang,
  wishlist,
  onToggleWishlist,
  onQuickAdd,
  onNavigate,
  onApplyShopFilter,
}) => {
  const [featuredTab, setFeaturedTab] = useState<'all' | 'new' | 'everyday' | 'festive'>('all');
  const [activeLookHotspot, setActiveLookHotspot] = useState<'saree' | 'blouse' | 'evening'>('saree');
  const [bestsellerOffset, setBestsellerOffset] = useState(0);
  const [newsletterInput, setNewsletterInput] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);

  const featuredProducts = PRODUCTS.filter((p) => {
    if (featuredTab === 'new') return p.isNewArrival;
    if (featuredTab === 'everyday') return p.occasion === 'Everyday' || p.occasion === 'Office';
    if (featuredTab === 'festive') return p.occasion === 'Festive' || p.occasion === 'After Dark' || p.occasion === 'Heritage';
    return true;
  }).slice(0, 4);

  const bestsellers = PRODUCTS.filter((p) => p.bestsellerRank).sort(
    (a, b) => (a.bestsellerRank ?? 99) - (b.bestsellerRank ?? 99)
  );

  const visibleBestsellers = bestsellers.slice(bestsellerOffset, bestsellerOffset + 4);

  const lookbookWays = {
    saree: {
      eyebrow: 'Way 01 · Morning Courtyard',
      title: 'Rongon Cotton Saree + Handcrafted Jhumkas',
      desc: 'Crisp waist pleats with an unpinned flowing pallu for sunlit Pohela Boishakh mornings or gallery visits.',
      product: PRODUCTS[0],
    },
    blouse: {
      eyebrow: 'Way 02 · Studio & Office',
      title: 'Meghla Soft Linen + Crisp Elbow-Sleeve Blouse',
      desc: 'Pair ink-blue linen with tailored cotton sleeves and subtle oxidized brass bangles for a 9-to-6 Dhaka day.',
      product: PRODUCTS[1],
    },
    evening: {
      eyebrow: 'Way 03 · Evening Dawaat',
      title: 'Raat Silk Blend + Antique Gold Potli',
      desc: 'Swap to deeper berry silk with a gold zari pallu and delicate pearl choker for candlelit terrace dinners.',
      product: PRODUCTS[4],
    },
  };

  const activeLook = lookbookWays[activeLookHotspot];

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterInput.trim()) {
      setNewsletterDone(true);
      setNewsletterInput('');
    }
  };

  return (
    <div className="space-y-20 sm:space-y-24 pb-20">
      {/* a. Editorial Hero */}
      <section className="relative w-full overflow-hidden border-b border-[#E3D9CB]">
        <div className="relative min-h-[540px] lg:min-h-[680px] flex items-end">
          <img
            src={HERO_IMAGE}
            alt="Bangladeshi model wearing a deep berry and antique gold Bindle saree in a sunlit Old Dhaka courtyard"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#1E1418]/85 via-[#1E1418]/35 to-transparent lg:bg-gradient-to-r lg:from-[#1E1418]/82 lg:via-[#1E1418]/45 lg:to-transparent"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-24">
            <div className="max-w-xl space-y-5 text-[#F5EFE6]">
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#F5EFE6]/85">
                {lang === 'bn' ? 'শরৎ-হেমন্ত ২০২৬ · ঢাকা থেকে বোনা' : 'Autumn–Festive 2026 · Woven in Bangladesh'}
              </p>
              <h1 className="font-editorial text-[40px] leading-[1.1] sm:text-[56px] lg:text-[64px] lg:leading-[72px] font-medium tracking-tight">
                {lang === 'bn' ? (
                  <>রঙের বুননে <em className="italic font-normal">অমলিন</em> আভিজাত্য।</>
                ) : (
                  <>
                    Elegance, <em className="italic font-normal">woven</em> in colour.
                  </>
                )}
              </h1>
              <p className="text-base sm:text-lg text-[#F5EFE6]/90 leading-relaxed max-w-md">
                {lang === 'bn'
                  ? 'টাঙ্গাইল সুতি, নরম লিনেন, মসলিন ও সিল্ক ব্লেন্ড শাড়ি—১,৫০০ থেকে ৩,৫০০ টাকার মধ্যে।'
                  : 'Breathable handloom cottons, muslins, linens, and evening silks crafted for the modern Bangladeshi wardrobe—priced ৳1,500 to ৳3,500.'}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onApplyShopFilter({ fabric: 'All', occasion: 'All', collection: 'All' })}
                  className="min-h-[46px] px-6 py-3 bg-[#733F50] hover:bg-[#582939] text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.1em] rounded-[3px] inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  {lang === 'bn' ? 'নতুন কালেকশন দেখুন' : 'Shop New Arrivals'}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('collections')}
                  className="min-h-[46px] px-6 py-3 border border-[#F5EFE6]/80 text-[#F5EFE6] hover:bg-[#F5EFE6] hover:text-[#2A2024] text-xs font-semibold uppercase tracking-[0.1em] rounded-[3px] transition-colors whitespace-nowrap"
                >
                  {lang === 'bn' ? 'সব কালেকশন' : 'Explore Collections'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* b. Shop by Mood (6 mood tiles) */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4E53]">
              Curated Edits
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#2A2024] mt-1">
              {lang === 'bn' ? 'আপনার আমেজ বেছে নিন' : 'Shop by Mood'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('collections')}
            className="text-sm font-medium text-[#314B70] underline underline-offset-4 hover:text-[#733F50] self-start sm:self-auto"
          >
            View all 5 signature collections →
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {MOOD_TILES.map((tile) => (
            <button
              key={tile.id}
              type="button"
              onClick={() => {
                if (tile.filterCollection) {
                  onNavigate('collection-detail', tile.filterCollection);
                } else if (tile.filterOccasion) {
                  onApplyShopFilter({ occasion: tile.filterOccasion, fabric: 'All', collection: 'All' });
                }
              }}
              className="group text-left bg-[#FAF6F0] border border-[#E3D9CB] hover:border-[#733F50] rounded-[4px] overflow-hidden transition-all"
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                {tile.image ? (
                  <ResilientImage
                    src={tile.image}
                    alt={tile.title}
                    fallbackHex={tile.accentHex}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <SareeWeaveVisual
                    hex={tile.accentHex}
                    borderHex="#F5EFE6"
                    weaveStyle="linen-slub"
                    mode="drape"
                  />
                )}
              </div>
              <div className="p-3">
                <h3 className="font-editorial text-base font-medium text-[#2A2024] group-hover:text-[#733F50]">
                  {lang === 'bn' ? tile.titleBn : tile.title}
                </h3>
                <p className="text-[11px] text-[#5C4E53] mt-0.5 line-clamp-1">
                  {tile.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* c. Featured Products (4-up grid with filters-lite tabs) */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-[#E3D9CB] mb-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4E53]">
              The Edit · ৳1,550 – ৳3,450
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#2A2024] mt-1">
              {lang === 'bn' ? 'বাছাইকৃত শাড়ি' : 'Featured Drapes'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter featured sarees">
            {[
              { id: 'all' as const, label: lang === 'bn' ? 'সবগুলো' : 'All Featured' },
              { id: 'new' as const, label: lang === 'bn' ? 'নতুন' : 'New In' },
              { id: 'everyday' as const, label: lang === 'bn' ? 'প্রতিদিন' : 'Everyday & Office' },
              { id: 'festive' as const, label: lang === 'bn' ? 'উৎসব' : 'Festive & Evening' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={featuredTab === tab.id}
                onClick={() => setFeaturedTab(tab.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-[3px] transition-colors whitespace-nowrap shrink-0 ${
                  featuredTab === tab.id
                    ? 'bg-[#733F50] text-[#F5EFE6]'
                    : 'bg-[#FAF6F0] text-[#2A2024] border border-[#E3D9CB] hover:border-[#733F50]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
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

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => onApplyShopFilter({ fabric: 'All', occasion: 'All', collection: 'All' })}
            className="min-h-[44px] px-6 py-2.5 border border-[#733F50] text-[#733F50] hover:bg-[#733F50] hover:text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px] transition-colors"
          >
            {lang === 'bn' ? 'সব ১৪টি শাড়ি দেখুন' : 'Shop All 14 Sarees'}
          </button>
        </div>
      </section>

      {/* d. Colour Story */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4E53]">
                Season’s Palette · Colour Story
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#2A2024]">
                Dyed in mineral berry, courtyard green &amp; monsoon ink.
              </h2>
              <p className="text-sm sm:text-base text-[#5C4E53] leading-relaxed">
                Select a shade from this season’s dye bath to explore every saree woven in that colour family—from soft sunlit pastels to evening jewel tones.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-5 gap-3">
              {COLOUR_STORY_SWATCHES.map((swatch) => (
                <button
                  key={swatch.name}
                  type="button"
                  onClick={() => onApplyShopFilter({ colorGroup: swatch.colorGroup, fabric: 'All', occasion: 'All' })}
                  className="group text-left bg-white border border-[#E3D9CB] hover:border-[#733F50] rounded-[3px] p-2.5 transition-all"
                >
                  <div
                    className="h-24 w-full rounded-[2px] border border-[#E3D9CB]/60 mb-2.5 transition-transform group-hover:scale-[1.02]"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <p className="text-xs font-semibold text-[#2A2024] group-hover:text-[#733F50]">
                    {swatch.name}
                  </p>
                  <p className="text-[11px] text-[#5C4E53] leading-snug mt-0.5">
                    {swatch.note}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* e. Brand Story (Split image/text) */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6">
            <div className="h-full min-h-[380px] rounded-[4px] overflow-hidden border border-[#E3D9CB]">
              <img
                src="/src/assets/images/saree_shobuj_muslin_1795852901849.jpg"
                alt="Bindle muslin saree draped in an Old Dhaka courtyard"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-5 py-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4E53]">
              Our Philosophy · Dhaka to Tangail
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#2A2024] leading-tight">
              Heritage weaves, tailored for the rhythm of your week.
            </h2>
            <p className="text-base text-[#5C4E53] leading-relaxed">
              Bindle began with a simple belief: a great Bangladeshi saree shouldn’t wait in a cedar trunk for a once-a-year wedding. Working directly with small weaver families in Pathrail (Tangail) and Sonargaon, we soften traditional counts, refine borders into quiet antique gold, and dye in expressive contemporary hues.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-2 border-t border-[#E3D9CB]">
              <div>
                <p className="font-editorial text-2xl font-semibold text-[#733F50] tabular-nums">64</p>
                <p className="text-xs text-[#5C4E53]">Districts delivered</p>
              </div>
              <div>
                <p className="font-editorial text-2xl font-semibold text-[#733F50] tabular-nums">5.5m</p>
                <p className="text-xs text-[#5C4E53]">Full drape + 0.8m blouse</p>
              </div>
              <div>
                <p className="font-editorial text-2xl font-semibold text-[#733F50] tabular-nums">৳1.5k+</p>
                <p className="text-xs text-[#5C4E53]">Fair studio pricing</p>
              </div>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="text-sm font-semibold text-[#733F50] underline underline-offset-4 hover:text-[#582939]"
              >
                Read the Bindle &amp; Weaver Story →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* f. Styling Inspiration: "Style it three ways" shoppable lookbook */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4E53]">
            Shoppable Lookbook
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#2A2024] mt-1">
            Style it three ways
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] p-4 sm:p-6">
          {/* Interactive Hotspot Photo */}
          <div className="lg:col-span-7 relative min-h-[360px] sm:min-h-[460px] rounded-[3px] overflow-hidden border border-[#E3D9CB]">
            <img
              src={activeLook.product.image ?? HERO_IMAGE}
              alt={activeLook.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top transition-all duration-300"
            />
            {/* Interactive Hotspots */}
            <button
              type="button"
              onClick={() => setActiveLookHotspot('saree')}
              aria-label="Inspect Way 1 Morning Courtyard"
              className={`absolute top-[28%] left-[44%] w-9 h-9 rounded-full border-2 flex items-center justify-center text-xs font-semibold transition-transform ${
                activeLookHotspot === 'saree'
                  ? 'bg-[#733F50] text-white border-white scale-110'
                  : 'bg-[#F5EFE6]/95 text-[#2A2024] border-[#733F50] hover:scale-105'
              }`}
            >
              1
            </button>
            <button
              type="button"
              onClick={() => setActiveLookHotspot('blouse')}
              aria-label="Inspect Way 2 Studio & Office"
              className={`absolute top-[48%] left-[58%] w-9 h-9 rounded-full border-2 flex items-center justify-center text-xs font-semibold transition-transform ${
                activeLookHotspot === 'blouse'
                  ? 'bg-[#314B70] text-white border-white scale-110'
                  : 'bg-[#F5EFE6]/95 text-[#2A2024] border-[#314B70] hover:scale-105'
              }`}
            >
              2
            </button>
            <button
              type="button"
              onClick={() => setActiveLookHotspot('evening')}
              aria-label="Inspect Way 3 Evening Dawaat"
              className={`absolute bottom-[22%] left-[48%] w-9 h-9 rounded-full border-2 flex items-center justify-center text-xs font-semibold transition-transform ${
                activeLookHotspot === 'evening'
                  ? 'bg-[#582939] text-white border-white scale-110'
                  : 'bg-[#F5EFE6]/95 text-[#2A2024] border-[#582939] hover:scale-105'
              }`}
            >
              3
            </button>
          </div>

          {/* Look Selector & Quick Shop */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6 p-2">
            <div className="space-y-4">
              <div className="flex gap-2">
                {(['saree', 'blouse', 'evening'] as const).map((key, idx) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveLookHotspot(key)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-[3px] transition-colors ${
                      activeLookHotspot === key
                        ? 'bg-[#733F50] text-[#F5EFE6]'
                        : 'bg-white border border-[#E3D9CB] text-[#2A2024]'
                    }`}
                  >
                    Look 0{idx + 1}
                  </button>
                ))}
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4E53]">
                  {activeLook.eyebrow}
                </p>
                <h3 className="font-editorial text-2xl font-medium text-[#2A2024] mt-1">
                  {activeLook.title}
                </h3>
                <p className="text-sm text-[#5C4E53] leading-relaxed mt-2">
                  {activeLook.desc}
                </p>
              </div>
            </div>

            <div className="p-4 bg-white border border-[#E3D9CB] rounded-[3px] space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-editorial text-lg text-[#2A2024]">{activeLook.product.name}</p>
                  <p className="text-xs text-[#5C4E53]">
                    {activeLook.product.fabric} · {activeLook.product.subtitle}
                  </p>
                </div>
                <span className="text-base font-semibold tabular-nums text-[#2A2024]">
                  {formatBDT(activeLook.product.price)}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => onNavigate('product', activeLook.product.slug)}
                  className="py-2.5 px-3 border border-[#733F50] text-[#733F50] hover:bg-[#FAF6F0] text-xs font-semibold uppercase tracking-[0.06em] rounded-[3px]"
                >
                  View Details
                </button>
                <button
                  type="button"
                  onClick={() => onQuickAdd(activeLook.product, activeLook.product.colorways[0].id)}
                  className="py-2.5 px-3 bg-[#733F50] hover:bg-[#582939] text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.06em] rounded-[3px]"
                >
                  Add to Bag
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* g. Bestsellers Carousel with Rank Badges */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4E53]">
              Most Loved Across Bangladesh
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#2A2024] mt-1">
              Bestsellers
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setBestsellerOffset((prev) => Math.max(0, prev - 1))}
              disabled={bestsellerOffset === 0}
              aria-label="Previous bestsellers"
              className="w-10 h-10 flex items-center justify-center border border-[#E3D9CB] bg-[#FAF6F0] rounded-[3px] disabled:opacity-40 hover:border-[#733F50]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                setBestsellerOffset((prev) => (prev + 4 < bestsellers.length ? prev + 1 : 0))
              }
              aria-label="Next bestsellers"
              className="w-10 h-10 flex items-center justify-center border border-[#E3D9CB] bg-[#FAF6F0] rounded-[3px] hover:border-[#733F50]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleBestsellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              lang={lang}
              isWishlisted={wishlist.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onQuickAdd={onQuickAdd}
              onOpenProduct={(slug) => onNavigate('product', slug)}
              rankBadge={product.bestsellerRank}
            />
          ))}
        </div>
      </section>

      {/* h. Fabric Details (6 weaves with texture close-ups, feel & care notes) */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4E53]">
            Material Library
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#2A2024] mt-1">
            Know Your Weave
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FABRIC_PROFILES.map((fab) => (
            <div
              key={fab.id}
              className="bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] overflow-hidden flex flex-col"
            >
              <div className="h-44 w-full overflow-hidden border-b border-[#E3D9CB]">
                <SareeWeaveVisual
                  hex={fab.accentHex}
                  borderHex="#B89563"
                  weaveStyle={fab.weaveType}
                  mode="macro"
                  subtitle={fab.origin}
                  title={lang === 'bn' ? fab.nameBn : fab.name}
                />
              </div>
              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#5C4E53]">
                    <span className="font-semibold text-[#2A2024]">{fab.weight}</span>
                    <span>{fab.origin}</span>
                  </div>
                  <p className="text-sm text-[#2A2024] leading-relaxed">{fab.feel}</p>
                  <p className="text-xs text-[#5C4E53]">
                    <strong className="font-semibold text-[#2A2024]">Care:</strong> {fab.care}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onApplyShopFilter({ fabric: fab.name, occasion: 'All', collection: 'All' })}
                  className="pt-2 text-left text-xs font-semibold uppercase tracking-[0.08em] text-[#733F50] hover:underline"
                >
                  Shop {fab.name} Sarees →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* i. Reviews (EN & BN with verified-buyer badges) */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4E53]">
              Worn &amp; Reviewed Across 64 Districts
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#2A2024] mt-1">
              From Our Community
            </h2>
          </div>

          <div className="flex items-center gap-3 px-4 py-2.5 bg-[#FAF6F0] border border-[#E3D9CB] rounded-[3px]">
            <div className="flex items-center gap-0.5 text-[#B89563]" aria-label="4.9 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#B89563]" />
              ))}
            </div>
            <span className="text-sm font-semibold text-[#2A2024] tabular-nums">4.9 / 5</span>
            <span className="text-xs text-[#5C4E53] tabular-nums">· 240+ verified reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {CUSTOMER_REVIEWS.map((rev) => (
            <article
              key={rev.id}
              className="bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-[#B89563]">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#B89563]" />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-[#526B59]">
                    ✓ Verified Buyer
                  </span>
                </div>

                <h3 className="font-editorial text-lg font-medium text-[#2A2024] leading-snug">
                  “{rev.title}”
                </h3>
                <p className="text-sm text-[#5C4E53] leading-relaxed">{rev.body}</p>
              </div>

              <div className="pt-3 border-t border-[#E3D9CB] flex items-center gap-2.5">
                <div
                  className="w-8 h-8 rounded-[3px] flex items-center justify-center text-white text-xs font-semibold shrink-0"
                  style={{ backgroundColor: rev.avatarColor }}
                >
                  {rev.author[0]}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#2A2024] truncate">{rev.author}</p>
                  <p className="text-[11px] text-[#5C4E53] truncate">
                    {rev.location} · {rev.occasion}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* j. Instagram Gallery @bindle.bd */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4E53]">
              In Real Light · @bindle.bd
            </p>
            <h2 className="font-editorial text-3xl font-medium text-[#2A2024] mt-1">
              Styled Across Dhaka &amp; Beyond
            </h2>
          </div>
          <span className="text-xs font-semibold text-[#733F50]">#BindleWovenInColour</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { src: '/src/assets/images/hero_bindle_editorial_1795852900336.jpg', caption: 'Old Dhaka Courtyard', slug: 'rongon-cotton-saree' },
            { src: '/src/assets/images/saree_rongon_berry_1795852901140.jpg', caption: '80-Count Cotton', slug: 'rongon-cotton-saree' },
            { src: '/src/assets/images/saree_meghla_ink_1795852901718.jpg', caption: 'Terrace Linen', slug: 'meghla-soft-linen-drape' },
            { src: '/src/assets/images/saree_shobuj_muslin_1795852901849.jpg', caption: 'Sonargaon Muslin', slug: 'shobuj-muslin-bloom' },
            { src: '/src/assets/images/saree_golapi_rose_1795852902078.jpg', caption: 'Golden Hour Georgette', slug: 'golapi-georgette-whisper' },
            { src: '/src/assets/images/saree_raat_silk_1795852903064.jpg', caption: 'After Dark Zari', slug: 'raat-silk-blend' },
          ].map((tile, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onNavigate('product', tile.slug)}
              className="group relative aspect-[4/5] rounded-[3px] overflow-hidden border border-[#E3D9CB] text-left"
            >
              <img
                src={tile.src}
                alt={tile.caption}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/75 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-[11px] font-medium text-[#F5EFE6]">{tile.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* k. Newsletter (Berry background, 10% off first order) */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="bg-[#733F50] text-[#F5EFE6] rounded-[4px] px-6 py-10 sm:px-12 sm:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-lg space-y-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F5EFE6]/80 inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#E7C08B]" />
              10% Off Your First Order
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium">
              Be first to see our festive loom drops.
            </h2>
            <p className="text-sm text-[#F5EFE6]/85">
              Early previews for Pohela Boishakh, Eid, and Durga Puja edits—sent calmly by email or SMS.
            </p>
          </div>

          <div className="w-full lg:w-auto lg:min-w-[380px]">
            {newsletterDone ? (
              <div className="p-4 bg-[#582939] border border-[#F5EFE6]/25 rounded-[3px] flex items-center gap-2.5 text-sm">
                <Check className="w-4 h-4 text-[#E7C08B] shrink-0" />
                <span>You’re on the list! Use code <strong>BINDLE10</strong> at checkout.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  required
                  value={newsletterInput}
                  onChange={(e) => setNewsletterInput(e.target.value)}
                  placeholder="Email or +880 1XXX-XXXXXX"
                  aria-label="Email or Bangladesh phone number"
                  className="flex-1 min-h-[46px] px-4 py-2.5 bg-white text-[#2A2024] placeholder:text-[#5C4E53]/70 rounded-[3px] text-sm focus:outline-none"
                />
                <button
                  type="submit"
                  className="min-h-[46px] px-6 py-2.5 bg-[#F5EFE6] text-[#733F50] hover:bg-white text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px] whitespace-nowrap transition-colors"
                >
                  Claim 10% Off
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
