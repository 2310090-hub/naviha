import React, { useState } from 'react';
import { Check, Share2, ShoppingBag, Trash2 } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { Language, Product, RouteId } from '../types';
import { formatBDT } from '../utils/format';
import { ResilientImage, SareeWeaveVisual } from '../components/TextileArtwork';

interface WishlistPageProps {
  lang: Language;
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
  onMoveToCart: (product: Product, colorwayId: string) => void;
  onNavigate: (route: RouteId, param?: string) => void;
}

export const WishlistPage: React.FC<WishlistPageProps> = ({
  lang,
  wishlist,
  onToggleWishlist,
  onMoveToCart,
  onNavigate,
}) => {
  const [copied, setCopied] = useState(false);
  const items = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 sm:py-14 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E3D9CB] mb-8">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4E53]">
            Saved Sarees
          </p>
          <h1 className="font-editorial text-4xl font-medium text-[#2A2024] mt-1">
            {lang === 'bn' ? 'আপনার পছন্দের তালিকা' : 'Your Wishlist'} ({items.length})
          </h1>
        </div>

        {items.length > 0 && (
          <button
            type="button"
            onClick={handleShare}
            className="min-h-[42px] px-4 py-2 border border-[#E3D9CB] bg-[#FAF6F0] hover:border-[#733F50] rounded-[3px] inline-flex items-center gap-2 text-xs font-semibold text-[#2A2024]"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#526B59]" /> : <Share2 className="w-3.5 h-3.5" />}
            {copied ? 'Wishlist Link Copied' : 'Share Wishlist'}
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] p-12 text-center space-y-4">
          <h2 className="font-editorial text-2xl text-[#2A2024]">No sarees saved yet</h2>
          <p className="text-sm text-[#5C4E53] max-w-md mx-auto">
            Tap the heart icon on any saree to save colourways for upcoming Eid, Puja, or everyday studio picks.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="min-h-[44px] px-6 py-2.5 bg-[#733F50] text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px]"
          >
            Explore Sarees
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((product) => (
            <div
              key={product.id}
              className="bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] overflow-hidden flex flex-col"
            >
              <button
                type="button"
                onClick={() => onNavigate('product', product.slug)}
                className="aspect-[4/5] w-full overflow-hidden"
              >
                {product.image ? (
                  <ResilientImage
                    src={product.image}
                    alt={product.name}
                    fallbackHex={product.colorways[0].hex}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <SareeWeaveVisual
                    hex={product.colorways[0].hex}
                    borderHex={product.colorways[0].borderHex}
                    weaveStyle={product.weaveStyle}
                  />
                )}
              </button>
              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.08em] text-[#5C4E53]">
                    {product.fabric} · {product.occasion}
                  </p>
                  <h3 className="font-editorial text-lg text-[#2A2024] mt-0.5">{product.name}</h3>
                  <p className="text-sm font-semibold tabular-nums text-[#2A2024] mt-1">
                    {formatBDT(product.price)}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => onMoveToCart(product, product.colorways[0].id)}
                    className="flex-1 min-h-[40px] px-3 py-2 bg-[#733F50] hover:bg-[#582939] text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.06em] rounded-[3px] inline-flex items-center justify-center gap-1.5"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Move to Bag
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="w-10 h-10 flex items-center justify-center border border-[#E3D9CB] bg-white text-[#5C4E53] hover:text-[#733F50] rounded-[3px]"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
