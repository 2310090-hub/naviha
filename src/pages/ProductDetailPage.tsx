import React, { useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronRight,
  Heart,
  MapPin,
  Minus,
  Play,
  Plus,
  ShoppingBag,
  Star,
  Truck,
  X,
  ZoomIn,
} from 'lucide-react';
import { ALL_DISTRICTS } from '../data/bangladesh';
import { CUSTOMER_REVIEWS, PRODUCTS } from '../data/catalog';
import { Language, Product, RouteId } from '../types';
import { formatBDT, getDeliveryEstimate } from '../utils/format';
import { ProductCard } from '../components/ProductCard';
import { PaymentMethodBadges, ResilientImage, SareeWeaveVisual } from '../components/TextileArtwork';

interface ProductDetailPageProps {
  slug: string;
  lang: Language;
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product, colorwayId: string, quantity: number, openDrawer?: boolean) => void;
  onBuyNow: (product: Product, colorwayId: string, quantity: number) => void;
  onNavigate: (route: RouteId, param?: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  slug,
  lang,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onNavigate,
}) => {
  const product = PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [activeMedia, setActiveMedia] = useState<'main' | 'macro' | 'drape-motion'>('main');
  const [zoomOpen, setZoomOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedDistrict, setSelectedDistrict] = useState('Dhaka');
  const [openAccordion, setOpenAccordion] = useState<string>('description');

  const activeColor = product.colorways[selectedColorIdx] ?? product.colorways[0];
  const isWishlisted = wishlist.includes(product.id);
  const deliveryEst = getDeliveryEstimate(selectedDistrict);

  const completeTheLook = PRODUCTS.filter((p) => p.id !== product.id && p.fabric !== product.fabric).slice(0, 2);
  const youMayAlsoLike = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);
  const productReviews = CUSTOMER_REVIEWS.filter(
    (r) => r.productId === product.id || r.language === 'en'
  ).slice(0, 3);

  return (
    <div className="pb-28 lg:pb-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#5C4E53] mb-6">
          <button type="button" onClick={() => onNavigate('home')} className="hover:text-[#733F50]">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button type="button" onClick={() => onNavigate('shop')} className="hover:text-[#733F50]">
            Shop
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button
            type="button"
            onClick={() => onNavigate('collection-detail', product.collection)}
            className="hover:text-[#733F50] capitalize"
          >
            {product.collection.replace(/-/g, ' ')}
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#2A2024] font-medium truncate">{product.name}</span>
        </nav>

        {/* Main 12-Col Product Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Gallery with Zoom & Drape Video Preview */}
          <div className="lg:col-span-7 space-y-3 lg:sticky lg:top-24">
            <div className="relative aspect-[4/5] w-full rounded-[4px] overflow-hidden border border-[#E3D9CB] bg-[#FAF6F0]">
              {activeMedia === 'main' && product.image && selectedColorIdx === 0 ? (
                <ResilientImage
                  src={product.image}
                  alt={`${product.name} — ${activeColor.name}`}
                  fallbackHex={activeColor.hex}
                  fallbackBorderHex={activeColor.borderHex}
                  weaveStyle={product.weaveStyle}
                  eager
                  className="w-full h-full object-cover object-top"
                />
              ) : activeMedia === 'macro' ? (
                <SareeWeaveVisual
                  hex={activeColor.hex}
                  borderHex={activeColor.borderHex}
                  weaveStyle={product.weaveStyle}
                  mode="macro"
                  subtitle="Close-Up Weave Inspection"
                  title={`${product.fabric} · ${activeColor.name}`}
                />
              ) : activeMedia === 'drape-motion' ? (
                <div className="relative w-full h-full">
                  <SareeWeaveVisual
                    hex={activeColor.hex}
                    borderHex={activeColor.borderHex}
                    weaveStyle={product.weaveStyle}
                    mode="drape"
                    subtitle="Drape & Pallu Motion Study"
                    title={product.artDirectionNote}
                  />
                  <div className="absolute top-4 left-4 px-3 py-1.5 bg-[#2A2024]/80 text-[#F5EFE6] text-xs rounded-[3px] inline-flex items-center gap-1.5">
                    <Play className="w-3.5 h-3.5 fill-current" />
                    5.5m Fall &amp; Pleat Preview
                  </div>
                </div>
              ) : (
                <SareeWeaveVisual
                  hex={activeColor.hex}
                  borderHex={activeColor.borderHex}
                  weaveStyle={product.weaveStyle}
                  mode="drape"
                  subtitle={`${product.fabric} · ${activeColor.name}`}
                  title={product.name}
                />
              )}

              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label="Inspect weave close-up"
                className="absolute bottom-4 right-4 min-h-[40px] px-3 py-2 bg-[#F5EFE6]/95 border border-[#E3D9CB] text-[#2A2024] hover:border-[#733F50] text-xs font-semibold rounded-[3px] inline-flex items-center gap-1.5 shadow-sm"
              >
                <ZoomIn className="w-3.5 h-3.5" />
                Inspect Weave
              </button>
            </div>

            {/* Thumbnail Strip */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'main' as const, label: 'Full Drape' },
                { id: 'macro' as const, label: 'Border & Weave' },
                { id: 'drape-motion' as const, label: 'Pallu Study' },
              ].map((thumb) => (
                <button
                  key={thumb.id}
                  type="button"
                  onClick={() => setActiveMedia(thumb.id)}
                  className={`p-2.5 text-left rounded-[3px] border text-xs font-medium transition-colors ${
                    activeMedia === thumb.id
                      ? 'border-[#733F50] bg-white text-[#733F50]'
                      : 'border-[#E3D9CB] bg-[#FAF6F0] text-[#5C4E53] hover:border-[#B89563]'
                  }`}
                >
                  {thumb.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3 pb-5 border-b border-[#E3D9CB]">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.1em] text-[#5C4E53]">
                  <span>{lang === 'bn' ? product.fabricBn : product.fabric}</span>
                  <span>·</span>
                  <span>{lang === 'bn' ? product.occasionBn : product.occasion}</span>
                </div>
                <span className="text-xs font-semibold text-[#526B59]">
                  {product.stockCount <= 5
                    ? `Only ${product.stockCount} left in studio`
                    : 'In Stock · Ready to Dispatch'}
                </span>
              </div>

              <h1 className="font-editorial text-3xl sm:text-4xl font-medium text-[#2A2024] leading-tight">
                {lang === 'bn' ? product.nameBn : product.name}
              </h1>
              <p className="text-sm text-[#5C4E53]">
                {lang === 'bn' ? product.subtitleBn : product.subtitle}
              </p>

              <div className="flex items-center justify-between pt-1">
                <div className="flex items-baseline gap-2.5 tabular-nums">
                  <span className="text-2xl font-semibold text-[#2A2024]">
                    {formatBDT(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-base text-[#5C4E53] line-through">
                      {formatBDT(product.originalPrice)}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5 text-xs text-[#2A2024]">
                  <Star className="w-4 h-4 fill-[#B89563] text-[#B89563]" />
                  <span className="font-semibold tabular-nums">{product.rating.toFixed(1)}</span>
                  <span className="text-[#5C4E53] tabular-nums">({product.reviewCount} reviews)</span>
                </div>
              </div>
            </div>

            {/* Colour Swatches */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold uppercase tracking-[0.1em] text-[#5C4E53]">
                  Colourway
                </span>
                <span className="font-medium text-[#2A2024]">
                  {lang === 'bn' ? activeColor.nameBn : activeColor.name}
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.colorways.map((cw, idx) => (
                  <button
                    key={cw.id}
                    type="button"
                    onClick={() => setSelectedColorIdx(idx)}
                    aria-label={`Select colourway ${cw.name}`}
                    aria-pressed={selectedColorIdx === idx}
                    className={`flex items-center gap-2 px-3 py-2 rounded-[3px] border text-xs transition-all ${
                      selectedColorIdx === idx
                        ? 'border-[#733F50] bg-white font-semibold text-[#2A2024]'
                        : 'border-[#E3D9CB] bg-[#FAF6F0] text-[#5C4E53] hover:border-[#B89563]'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-[2px] border border-black/15"
                      style={{ backgroundColor: cw.hex }}
                    />
                    <span>{cw.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Blouse Piece & Length Note */}
            <div className="p-3.5 bg-[#FAF6F0] border border-[#E3D9CB] rounded-[3px] text-xs text-[#2A2024] space-y-1">
              <p className="font-semibold text-[#733F50]">Includes Unstitched Blouse Piece</p>
              <p className="text-[#5C4E53]">{product.blouseNote}</p>
              <p className="text-[#5C4E53]">Dimensions: {product.lengthSpec}</p>
            </div>

            {/* Quantity + Primary CTAs */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center border border-[#E3D9CB] bg-white rounded-[3px] h-12">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-full flex items-center justify-center hover:bg-[#FAF6F0]"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(product.stockCount, q + 1))}
                    aria-label="Increase quantity"
                    className="w-11 h-full flex items-center justify-center hover:bg-[#FAF6F0]"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onAddToCart(product, activeColor.id, quantity, true)}
                  className="flex-1 h-12 px-6 bg-[#733F50] hover:bg-[#582939] text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px] inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  {lang === 'bn' ? 'ব্যাগে যোগ করুন' : 'Add to Bag'}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label="Toggle wishlist"
                  className="w-12 h-12 flex items-center justify-center border border-[#E3D9CB] bg-white hover:border-[#733F50] rounded-[3px]"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      isWishlisted ? 'fill-[#C98291] text-[#C98291]' : 'text-[#2A2024]'
                    }`}
                  />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onBuyNow(product, activeColor.id, quantity)}
                className="w-full h-11 border border-[#733F50] text-[#733F50] hover:bg-[#733F50] hover:text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px] transition-colors"
              >
                Buy Now · Express Guest Checkout
              </button>
            </div>

            {/* District Delivery Estimator */}
            <div className="p-4 bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2A2024]">
                  <MapPin className="w-3.5 h-3.5 text-[#733F50]" />
                  Delivery Estimator (64 Districts)
                </span>
                <select
                  aria-label="Select district for delivery estimate"
                  value={selectedDistrict}
                  onChange={(e) => setSelectedDistrict(e.target.value)}
                  className="px-2.5 py-1.5 bg-white border border-[#E3D9CB] rounded-[3px] text-xs font-medium text-[#2A2024]"
                >
                  {ALL_DISTRICTS.map((d) => (
                    <option key={d.district} value={d.district}>
                      {d.district} ({d.division})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-between text-xs pt-1 border-t border-[#E3D9CB]">
                <span className="inline-flex items-center gap-1.5 text-[#526B59] font-medium">
                  <Truck className="w-3.5 h-3.5" />
                  Estimated arrival: {deliveryEst.eta}
                </span>
                <span className="font-semibold tabular-nums text-[#2A2024]">
                  {product.price * quantity >= 2500
                    ? 'Free Delivery'
                    : `Charge: ${formatBDT(deliveryEst.fee)}`}
                </span>
              </div>

              <div className="pt-1">
                <PaymentMethodBadges compact />
              </div>
            </div>

            {/* Accordions */}
            <div className="divide-y divide-[#E3D9CB] border-y border-[#E3D9CB]">
              {[
                {
                  id: 'description',
                  title: 'Description & Craft',
                  content: `${lang === 'bn' ? product.descriptionBn : product.description} Origin: ${product.originWeave}.`,
                },
                {
                  id: 'care',
                  title: 'Fabric & Care',
                  content: `${product.fabric} weave. ${product.careNote}`,
                },
                {
                  id: 'size',
                  title: 'Size & Length (5.5m + 0.8m)',
                  content: `${product.lengthSpec}. Standard 46-inch width suitable for classic Nivi, Bengali Aatpoure, or modern belted drapes.`,
                },
                {
                  id: 'delivery',
                  title: 'Delivery & 7-Day Easy Exchange',
                  content: 'Dhaka delivery in 1–2 business days (৳70). Nationwide across all 64 districts in 3–5 business days (৳130). Free delivery on orders over ৳2,500. Unused sarees with intact tag can be exchanged within 7 days.',
                },
              ].map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id}>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? '' : acc.id)}
                      className="w-full py-3.5 flex items-center justify-between text-left text-sm font-semibold text-[#2A2024] hover:text-[#733F50]"
                    >
                      <span>{acc.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-4 text-sm text-[#5C4E53] leading-relaxed">{acc.content}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Complete the Look */}
        <section className="mt-16 pt-12 border-t border-[#E3D9CB]">
          <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#2A2024] mb-6">
            Complete the Look
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {completeTheLook.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 p-4 bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px]"
              >
                <div className="w-24 h-28 rounded-[3px] overflow-hidden border border-[#E3D9CB] shrink-0">
                  {item.image ? (
                    <img src={item.image} alt={item.name} referrerPolicy="no-referrer" className="w-full h-full object-cover object-top" />
                  ) : (
                    <SareeWeaveVisual hex={item.colorways[0].hex} borderHex={item.colorways[0].borderHex} weaveStyle={item.weaveStyle} />
                  )}
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.08em] text-[#5C4E53]">
                      {item.fabric} · {item.occasion}
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate('product', item.slug)}
                      className="font-editorial text-lg text-[#2A2024] hover:text-[#733F50] text-left"
                    >
                      {item.name}
                    </button>
                    <p className="text-sm font-semibold tabular-nums text-[#2A2024] mt-0.5">
                      {formatBDT(item.price)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onAddToCart(item, item.colorways[0].id, 1, true)}
                    className="self-start px-3.5 py-1.5 border border-[#733F50] text-[#733F50] hover:bg-[#733F50] hover:text-white text-xs font-semibold rounded-[3px] transition-colors"
                  >
                    + Add to Bag
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Customer Reviews */}
        <section className="mt-16 pt-12 border-t border-[#E3D9CB]">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#2A2024]">
              Customer Reviews
            </h2>
            <span className="text-xs font-semibold text-[#526B59] inline-flex items-center gap-1">
              <Check className="w-3.5 h-3.5" /> 100% Verified Orders
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {productReviews.map((rev) => (
              <div key={rev.id} className="p-5 bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] space-y-2.5">
                <div className="flex items-center gap-0.5 text-[#B89563]">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#B89563]" />
                  ))}
                </div>
                <p className="font-editorial text-lg text-[#2A2024]">“{rev.title}”</p>
                <p className="text-sm text-[#5C4E53] leading-relaxed">{rev.body}</p>
                <p className="text-xs text-[#2A2024] font-semibold pt-2 border-t border-[#E3D9CB]">
                  {rev.author} · <span className="font-normal text-[#5C4E53]">{rev.location}</span>
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* You May Also Like */}
        <section className="mt-16 pt-12 border-t border-[#E3D9CB]">
          <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#2A2024] mb-6">
            You May Also Like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {youMayAlsoLike.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                lang={lang}
                isWishlisted={wishlist.includes(item.id)}
                onToggleWishlist={onToggleWishlist}
                onQuickAdd={(p, cid) => onAddToCart(p, cid, 1, true)}
                onOpenProduct={(s) => onNavigate('product', s)}
              />
            ))}
          </div>
        </section>
      </div>

      {/* Weave Zoom Modal */}
      {zoomOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2A2024]/70 backdrop-blur-xs">
          <div className="relative w-full max-w-2xl bg-[#F5EFE6] border border-[#E3D9CB] rounded-[4px] overflow-hidden shadow-2xl">
            <div className="px-5 py-3.5 border-b border-[#E3D9CB] flex items-center justify-between bg-[#FAF6F0]">
              <div>
                <p className="font-editorial text-lg text-[#2A2024]">{product.name} — Weave Detail</p>
                <p className="text-xs text-[#5C4E53]">{product.fabric} · {activeColor.name}</p>
              </div>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Close zoom modal"
                className="w-9 h-9 flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-[4/3] w-full">
              <SareeWeaveVisual
                hex={activeColor.hex}
                borderHex={activeColor.borderHex}
                weaveStyle={product.weaveStyle}
                mode="macro"
                subtitle={product.originWeave}
                title={product.artDirectionNote}
              />
            </div>
          </div>
        </div>
      )}

      {/* Sticky Mobile Add-to-Cart Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-[#F5EFE6]/95 backdrop-blur-md border-t border-[#E3D9CB] px-4 py-2.5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-editorial text-sm font-medium text-[#2A2024] truncate">{product.name}</p>
          <p className="text-xs font-semibold tabular-nums text-[#733F50]">
            {formatBDT(product.price)} · {activeColor.name}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onAddToCart(product, activeColor.id, quantity, true)}
          className="min-h-[44px] px-5 py-2.5 bg-[#733F50] text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px] whitespace-nowrap shrink-0"
        >
          Add to Bag
        </button>
      </div>
    </div>
  );
};
