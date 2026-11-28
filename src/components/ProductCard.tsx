import React, { useState } from 'react';
import { Heart, Plus } from 'lucide-react';
import { Language, Product } from '../types';
import { formatBDT } from '../utils/format';
import { ResilientImage, SareeWeaveVisual } from './TextileArtwork';

interface ProductCardProps {
  product: Product;
  lang: Language;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onQuickAdd: (product: Product, colorwayId: string) => void;
  onOpenProduct: (slug: string) => void;
  rankBadge?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  lang,
  isWishlisted,
  onToggleWishlist,
  onQuickAdd,
  onOpenProduct,
  rankBadge,
}) => {
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const activeColor = product.colorways[selectedColorIdx] ?? product.colorways[0];
  const displayName = lang === 'bn' ? product.nameBn : product.name;
  const displayFabric = lang === 'bn' ? product.fabricBn : product.fabric;
  const displayOccasion = lang === 'bn' ? product.occasionBn : product.occasion;

  return (
    <article
      className="group flex flex-col bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B89563]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 4:5 Portrait Product Media */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[3px] bg-[#EFE6D8]">
        <button
          type="button"
          onClick={() => onOpenProduct(product.slug)}
          className="block w-full h-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#733F50]"
          aria-label={`View ${product.name}`}
        >
          {/* Primary Image (Photography when available & first swatch, or bespoke colourway weave) */}
          <div
            className={`absolute inset-0 transition-opacity duration-300 ${
              isHovered ? 'opacity-0' : 'opacity-100'
            }`}
          >
            {product.image && selectedColorIdx === 0 ? (
              <ResilientImage
                src={product.image}
                alt={`${product.name} — ${activeColor.name}`}
                fallbackHex={activeColor.hex}
                fallbackBorderHex={activeColor.borderHex}
                weaveStyle={product.weaveStyle}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            ) : (
              <SareeWeaveVisual
                hex={activeColor.hex}
                borderHex={activeColor.borderHex}
                weaveStyle={product.weaveStyle}
                subtitle={`${product.fabric} · ${activeColor.name}`}
                title={product.artDirectionNote.split(';')[0]}
                mode="drape"
              />
            )}
          </div>

          {/* Hover-swap secondary weave macro image */}
          <div
            className={`absolute inset-0 transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <SareeWeaveVisual
              hex={activeColor.hex}
              borderHex={activeColor.borderHex}
              weaveStyle={product.weaveStyle}
              subtitle="Weave & Border Macro"
              title={`${product.fabric} · ${activeColor.name}`}
              mode="macro"
            />
          </div>
        </button>

        {/* Top-left subtle editorial marker (max 1 text label, zero pill spam) */}
        {(rankBadge || product.badge) && (
          <div className="pointer-events-none absolute top-3 left-3 bg-[#F5EFE6]/95 px-2.5 py-1 rounded-[2px] border border-[#E3D9CB]">
            <span
              className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${
                product.badge === 'Few Left'
                  ? 'text-[#733F50]'
                  : product.badge === 'New'
                  ? 'text-[#526B59]'
                  : 'text-[#2A2024]'
              }`}
            >
              {rankBadge ? `No. 0${rankBadge}` : product.badge}
            </span>
          </div>
        )}

        {/* Top-right Wishlist Heart (44px touch target) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={isWishlisted}
          className="absolute top-2 right-2 w-10 h-10 flex items-center justify-center rounded-[3px] bg-[#F5EFE6]/90 text-[#2A2024] hover:bg-white transition-colors"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isWishlisted ? 'fill-[#C98291] text-[#C98291]' : 'text-[#2A2024]'
            }`}
          />
        </button>

        {/* Quick-Add action bar on hover / touch */}
        <div className="absolute inset-x-3 bottom-3 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-within:opacity-100 transition-opacity duration-200">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickAdd(product, activeColor.id);
            }}
            className="w-full min-h-[40px] flex items-center justify-center gap-1.5 px-3 py-2 bg-[#733F50] hover:bg-[#582939] text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px] transition-colors whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            {lang === 'bn' ? 'ব্যাগে যোগ করুন' : 'Quick Add'}
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        {/* Clean unboxed metadata separated by dot */}
        <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#5C4E53]">
          <span className="truncate">{displayFabric}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{displayOccasion}</span>
        </div>

        <button
          type="button"
          onClick={() => onOpenProduct(product.slug)}
          className="text-left group-hover:text-[#733F50] transition-colors"
        >
          <h3 className="font-editorial text-[18px] leading-snug font-medium text-[#2A2024] line-clamp-1">
            {displayName}
          </h3>
          <p className="text-xs text-[#5C4E53] mt-0.5 line-clamp-1">
            {lang === 'bn' ? product.subtitleBn : product.subtitle}
          </p>
        </button>

        {/* Colour Swatches & BDT Price row */}
        <div className="mt-auto pt-2.5 border-t border-[#E3D9CB] flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5" role="group" aria-label="Colour options">
            {product.colorways.slice(0, 4).map((cw, idx) => (
              <button
                key={cw.id}
                type="button"
                onClick={() => setSelectedColorIdx(idx)}
                title={cw.name}
                aria-label={`Select colour ${cw.name}`}
                aria-pressed={selectedColorIdx === idx}
                className={`w-5 h-5 rounded-[2px] border transition-transform ${
                  selectedColorIdx === idx
                    ? 'border-[#2A2024] ring-1 ring-[#733F50] ring-offset-1 ring-offset-[#FAF6F0] scale-110'
                    : 'border-[#D5C9B8] hover:scale-105'
                }`}
                style={{ backgroundColor: cw.hex }}
              />
            ))}
          </div>

          <div className="flex items-baseline gap-1.5 tabular-nums shrink-0">
            {product.originalPrice && (
              <span className="text-xs text-[#5C4E53] line-through">
                {formatBDT(product.originalPrice)}
              </span>
            )}
            <span className="text-[15px] font-semibold text-[#2A2024]">
              {formatBDT(product.price)}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};
