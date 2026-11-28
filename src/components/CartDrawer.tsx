import React, { useState } from 'react';
import { Minus, Plus, ShieldCheck, Trash2, Truck, X } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { CartItem, Language, RouteId } from '../types';
import { formatBDT } from '../utils/format';
import { PaymentMethodBadges, SareeWeaveVisual } from './TextileArtwork';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  savedForLater: CartItem[];
  lang: Language;
  promoCode: string;
  onApplyPromo: (code: string) => void;
  onUpdateQty: (productId: string, colorwayId: string, delta: number) => void;
  onRemoveItem: (productId: string, colorwayId: string) => void;
  onSaveForLater: (productId: string, colorwayId: string) => void;
  onMoveSavedToCart: (productId: string, colorwayId: string) => void;
  onQuickAdd: (productId: string, colorwayId: string) => void;
  onNavigate: (route: RouteId, param?: string) => void;
}

const FREE_DELIVERY_THRESHOLD = 2500;

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  onClose,
  items,
  savedForLater,
  lang,
  promoCode,
  onApplyPromo,
  onUpdateQty,
  onRemoveItem,
  onSaveForLater,
  onMoveSavedToCart,
  onQuickAdd,
  onNavigate,
}) => {
  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);

  if (!open) return null;

  const detailedItems = items
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return null;
      const colorway =
        product.colorways.find((c) => c.id === item.colorwayId) ?? product.colorways[0];
      return { ...item, product, colorway };
    })
    .filter(Boolean) as Array<{
    productId: string;
    colorwayId: string;
    quantity: number;
    product: (typeof PRODUCTS)[number];
    colorway: (typeof PRODUCTS)[number]['colorways'][number];
  }>;

  const subtotal = detailedItems.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const discount = promoCode.toUpperCase() === 'BINDLE10' ? Math.round(subtotal * 0.1) : 0;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));

  const upsells = PRODUCTS.filter(
    (p) => !items.some((i) => i.productId === p.id) && p.price <= 2300
  ).slice(0, 2);

  const handlePromo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (cleaned === 'BINDLE10') {
      onApplyPromo('BINDLE10');
      setPromoFeedback('10% first-order welcome discount applied.');
    } else if (cleaned === '') {
      onApplyPromo('');
      setPromoFeedback(null);
    } else {
      setPromoFeedback('Try code BINDLE10 for 10% off your first order.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-[#2A2024]/45 backdrop-blur-xs"
        onClick={onClose}
      />
      <aside
        aria-label="Shopping Bag"
        className="relative w-full max-w-md bg-[#F5EFE6] h-full flex flex-col border-l border-[#E3D9CB] shadow-2xl"
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E3D9CB] flex items-center justify-between bg-[#FAF6F0]">
          <div>
            <h2 className="font-editorial text-xl font-medium text-[#2A2024]">
              {lang === 'bn' ? 'আপনার ব্যাগ' : 'Your Shopping Bag'}
            </h2>
            <p className="text-xs text-[#5C4E53] tabular-nums">
              {detailedItems.reduce((acc, i) => acc + i.quantity, 0)} items selected
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="w-10 h-10 flex items-center justify-center rounded-[3px] text-[#2A2024] hover:bg-[#E3D9CB]/40"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Delivery Progress Bar */}
        <div className="px-5 py-3 bg-[#FAF6F0] border-b border-[#E3D9CB]">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="inline-flex items-center gap-1.5 text-[#2A2024] font-medium">
              <Truck className="w-3.5 h-3.5 text-[#526B59]" />
              {remainingForFree === 0
                ? 'Unlocked free nationwide delivery'
                : `Add ${formatBDT(remainingForFree)} more for free delivery`}
            </span>
            <span className="tabular-nums text-[#5C4E53]">{progressPct}%</span>
          </div>
          <div className="h-1.5 w-full bg-[#E3D9CB] rounded-[2px] overflow-hidden">
            <div
              className="h-full bg-[#526B59] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {detailedItems.length === 0 ? (
            <div className="py-12 text-center space-y-4">
              <p className="font-editorial text-2xl text-[#2A2024]">Your bag is currently empty</p>
              <p className="text-sm text-[#5C4E53] max-w-xs mx-auto">
                Explore handloom cottons, airy muslins, and evening silk blends starting at ৳1,550.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate('shop');
                }}
                className="px-5 py-2.5 bg-[#733F50] text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px]"
              >
                Browse Sarees
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E3D9CB]">
              {detailedItems.map(({ product, colorway, quantity }) => (
                <li key={`${product.id}-${colorway.id}`} className="py-4 first:pt-0 flex gap-3.5">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate('product', product.slug);
                    }}
                    className="w-20 h-24 rounded-[3px] overflow-hidden border border-[#E3D9CB] shrink-0"
                  >
                    {product.image && product.colorways[0].id === colorway.id ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <SareeWeaveVisual
                        hex={colorway.hex}
                        borderHex={colorway.borderHex}
                        weaveStyle={product.weaveStyle}
                      />
                    )}
                  </button>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onNavigate('product', product.slug);
                          }}
                          className="font-editorial text-base font-medium text-[#2A2024] hover:text-[#733F50] text-left truncate"
                        >
                          {lang === 'bn' ? product.nameBn : product.name}
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id, colorway.id)}
                          aria-label={`Remove ${product.name}`}
                          className="text-[#5C4E53] hover:text-[#733F50] p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-xs text-[#5C4E53]">
                        {colorway.name} · {product.fabric}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="inline-flex items-center border border-[#E3D9CB] bg-white rounded-[3px]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, colorway.id, -1)}
                          aria-label="Decrease quantity"
                          className="w-8 h-8 flex items-center justify-center text-[#2A2024] hover:bg-[#FAF6F0]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, colorway.id, 1)}
                          aria-label="Increase quantity"
                          className="w-8 h-8 flex items-center justify-center text-[#2A2024] hover:bg-[#FAF6F0]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-sm font-semibold tabular-nums text-[#2A2024]">
                          {formatBDT(product.price * quantity)}
                        </p>
                        <button
                          type="button"
                          onClick={() => onSaveForLater(product.id, colorway.id)}
                          className="text-[11px] text-[#314B70] hover:underline"
                        >
                          Save for later
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {/* Saved for Later */}
          {savedForLater.length > 0 && (
            <div className="pt-4 border-t border-[#E3D9CB]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4E53] mb-2.5">
                Saved for Later ({savedForLater.length})
              </p>
              <div className="space-y-2">
                {savedForLater.map((s) => {
                  const p = PRODUCTS.find((pr) => pr.id === s.productId);
                  if (!p) return null;
                  return (
                    <div
                      key={`${s.productId}-${s.colorwayId}`}
                      className="flex items-center justify-between gap-2 p-2.5 bg-[#FAF6F0] border border-[#E3D9CB] rounded-[3px]"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#2A2024] truncate">{p.name}</p>
                        <p className="text-[11px] text-[#5C4E53] tabular-nums">{formatBDT(p.price)}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onMoveSavedToCart(s.productId, s.colorwayId)}
                        className="px-2.5 py-1.5 text-[11px] font-semibold text-[#733F50] border border-[#733F50] rounded-[2px] hover:bg-[#733F50] hover:text-white transition-colors shrink-0"
                      >
                        Move to Bag
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Upsell Strip */}
          {upsells.length > 0 && (
            <div className="pt-4 border-t border-[#E3D9CB]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4E53] mb-3">
                Pair with an Everyday Weave
              </p>
              <div className="grid grid-cols-2 gap-3">
                {upsells.map((up) => (
                  <div
                    key={up.id}
                    className="p-2.5 bg-[#FAF6F0] border border-[#E3D9CB] rounded-[3px] flex flex-col justify-between gap-2"
                  >
                    <div>
                      <p className="font-editorial text-sm text-[#2A2024] line-clamp-1">{up.name}</p>
                      <p className="text-xs text-[#5C4E53] tabular-nums">{formatBDT(up.price)}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onQuickAdd(up.id, up.colorways[0].id)}
                      className="w-full py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] border border-[#733F50] text-[#733F50] hover:bg-[#733F50] hover:text-white rounded-[2px] transition-colors"
                    >
                      + Add
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Summary Footer */}
        {detailedItems.length > 0 && (
          <div className="p-5 border-t border-[#E3D9CB] bg-[#FAF6F0] space-y-3">
            <form onSubmit={handlePromo} className="flex gap-2">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Promo code (e.g. BINDLE10)"
                className="flex-1 min-w-0 px-3 py-2 text-xs bg-white border border-[#E3D9CB] rounded-[3px] focus:border-[#733F50] focus:outline-none"
              />
              <button
                type="submit"
                className="px-3 py-2 text-xs font-semibold border border-[#733F50] text-[#733F50] hover:bg-[#733F50] hover:text-white rounded-[3px] transition-colors"
              >
                Apply
              </button>
            </form>
            {promoFeedback && (
              <p className="text-[11px] text-[#526B59] font-medium">{promoFeedback}</p>
            )}

            <div className="space-y-1 text-sm">
              <div className="flex justify-between text-[#5C4E53]">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium text-[#2A2024]">{formatBDT(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#526B59]">
                  <span>Discount (BINDLE10)</span>
                  <span className="tabular-nums">-{formatBDT(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-xs text-[#5C4E53]">
                <span>Delivery</span>
                <span>{remainingForFree === 0 ? 'Free' : 'Calculated at checkout (৳70–৳130)'}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate('cart');
                }}
                className="min-h-[44px] px-4 py-2.5 border border-[#733F50] text-[#733F50] hover:bg-white text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px] transition-colors"
              >
                View Bag
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate('checkout');
                }}
                className="min-h-[44px] px-4 py-2.5 bg-[#733F50] hover:bg-[#582939] text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px] transition-colors"
              >
                Checkout
              </button>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="inline-flex items-center gap-1 text-[11px] text-[#5C4E53]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#526B59]" />
                7-day easy exchange
              </span>
              <PaymentMethodBadges compact />
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
