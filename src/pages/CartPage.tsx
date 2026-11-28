import React, { useState } from 'react';
import { ArrowRight, Minus, Plus, ShieldCheck, Trash2, Truck } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { CartItem, Language, RouteId } from '../types';
import { formatBDT } from '../utils/format';
import { PaymentMethodBadges, SareeWeaveVisual } from '../components/TextileArtwork';

interface CartPageProps {
  lang: Language;
  items: CartItem[];
  savedForLater: CartItem[];
  promoCode: string;
  onApplyPromo: (code: string) => void;
  onUpdateQty: (productId: string, colorwayId: string, delta: number) => void;
  onRemoveItem: (productId: string, colorwayId: string) => void;
  onSaveForLater: (productId: string, colorwayId: string) => void;
  onMoveSavedToCart: (productId: string, colorwayId: string) => void;
  onQuickAdd: (productId: string, colorwayId: string) => void;
  onNavigate: (route: RouteId, param?: string) => void;
}

export const CartPage: React.FC<CartPageProps> = ({
  lang,
  items,
  savedForLater,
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
  const [promoMsg, setPromoMsg] = useState('');

  const detailed = items
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return null;
      const colorway = product.colorways.find((c) => c.id === item.colorwayId) ?? product.colorways[0];
      return { ...item, product, colorway };
    })
    .filter(Boolean) as Array<{
    productId: string;
    colorwayId: string;
    quantity: number;
    product: (typeof PRODUCTS)[number];
    colorway: (typeof PRODUCTS)[number]['colorways'][number];
  }>;

  const subtotal = detailed.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const discount = promoCode.toUpperCase() === 'BINDLE10' ? Math.round(subtotal * 0.1) : 0;
  const freeThreshold = 2500;
  const remaining = Math.max(0, freeThreshold - subtotal);
  const upsells = PRODUCTS.filter((p) => !items.some((i) => i.productId === p.id)).slice(0, 3);

  const handlePromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === 'BINDLE10') {
      onApplyPromo('BINDLE10');
      setPromoMsg('10% welcome discount applied.');
    } else {
      setPromoMsg('Enter BINDLE10 for 10% off your first order.');
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 sm:py-14 pb-20">
      <h1 className="font-editorial text-4xl font-medium text-[#2A2024] pb-6 border-b border-[#E3D9CB]">
        {lang === 'bn' ? 'আপনার শপিং ব্যাগ' : 'Shopping Bag'}
      </h1>

      {detailed.length === 0 ? (
        <div className="mt-8 bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] p-12 text-center space-y-4">
          <h2 className="font-editorial text-2xl text-[#2A2024]">Your shopping bag is empty</h2>
          <p className="text-sm text-[#5C4E53]">
            Discover cottons, linens, muslins, and evening silks crafted in Bangladesh.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="min-h-[44px] px-6 py-2.5 bg-[#733F50] text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px]"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
          {/* Line Items */}
          <div className="lg:col-span-8 space-y-6">
            <div className="p-4 bg-[#FAF6F0] border border-[#E3D9CB] rounded-[3px]">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#2A2024]">
                  <Truck className="w-4 h-4 text-[#526B59]" />
                  {remaining === 0
                    ? 'You have unlocked free delivery anywhere in Bangladesh'
                    : `Add ${formatBDT(remaining)} more for free nationwide delivery`}
                </span>
                <span className="tabular-nums text-[#5C4E53]">
                  {Math.min(100, Math.round((subtotal / freeThreshold) * 100))}%
                </span>
              </div>
              <div className="h-1.5 bg-[#E3D9CB] rounded-[2px] overflow-hidden">
                <div
                  className="h-full bg-[#526B59]"
                  style={{ width: `${Math.min(100, (subtotal / freeThreshold) * 100)}%` }}
                />
              </div>
            </div>

            <div className="divide-y divide-[#E3D9CB] border-y border-[#E3D9CB]">
              {detailed.map(({ product, colorway, quantity }) => (
                <div key={`${product.id}-${colorway.id}`} className="py-5 flex gap-4 sm:gap-6">
                  <button
                    type="button"
                    onClick={() => onNavigate('product', product.slug)}
                    className="w-24 h-32 rounded-[3px] overflow-hidden border border-[#E3D9CB] shrink-0"
                  >
                    {product.image && product.colorways[0].id === colorway.id ? (
                      <img src={product.image} alt={product.name} referrerPolicy="no-referrer" className="w-full h-full object-cover object-top" />
                    ) : (
                      <SareeWeaveVisual hex={colorway.hex} borderHex={colorway.borderHex} weaveStyle={product.weaveStyle} />
                    )}
                  </button>

                  <div className="flex-1 flex flex-col justify-between gap-3">
                    <div className="flex justify-between gap-4">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.08em] text-[#5C4E53]">
                          {product.fabric} · {product.lengthSpec}
                        </p>
                        <button
                          type="button"
                          onClick={() => onNavigate('product', product.slug)}
                          className="font-editorial text-xl text-[#2A2024] hover:text-[#733F50] text-left"
                        >
                          {product.name}
                        </button>
                        <p className="text-xs text-[#5C4E53]">Colour: {colorway.name}</p>
                      </div>
                      <p className="text-base font-semibold tabular-nums text-[#2A2024]">
                        {formatBDT(product.price * quantity)}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center border border-[#E3D9CB] bg-white rounded-[3px]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, colorway.id, -1)}
                          aria-label="Decrease quantity"
                          className="w-9 h-9 flex items-center justify-center"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-9 text-center text-xs font-semibold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, colorway.id, 1)}
                          aria-label="Increase quantity"
                          className="w-9 h-9 flex items-center justify-center"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-4 text-xs">
                        <button
                          type="button"
                          onClick={() => onSaveForLater(product.id, colorway.id)}
                          className="text-[#314B70] hover:underline"
                        >
                          Save for later
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id, colorway.id)}
                          className="inline-flex items-center gap-1 text-[#5C4E53] hover:text-[#733F50]"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {savedForLater.length > 0 && (
              <div className="pt-4">
                <h2 className="font-editorial text-xl text-[#2A2024] mb-3">Saved for Later</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {savedForLater.map((s) => {
                    const p = PRODUCTS.find((pr) => pr.id === s.productId);
                    if (!p) return null;
                    return (
                      <div key={`${s.productId}-${s.colorwayId}`} className="p-3 bg-[#FAF6F0] border border-[#E3D9CB] rounded-[3px] flex items-center justify-between">
                        <div>
                          <p className="font-editorial text-base text-[#2A2024]">{p.name}</p>
                          <p className="text-xs text-[#5C4E53] tabular-nums">{formatBDT(p.price)}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onMoveSavedToCart(s.productId, s.colorwayId)}
                          className="px-3 py-1.5 border border-[#733F50] text-[#733F50] text-xs font-semibold rounded-[3px]"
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
            <div className="pt-4">
              <h2 className="font-editorial text-xl text-[#2A2024] mb-4">Add another weave</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {upsells.map((u) => (
                  <div key={u.id} className="p-3.5 bg-[#FAF6F0] border border-[#E3D9CB] rounded-[3px] flex flex-col justify-between gap-2">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.08em] text-[#5C4E53]">{u.fabric}</p>
                      <p className="font-editorial text-base text-[#2A2024]">{u.name}</p>
                      <p className="text-xs font-semibold tabular-nums text-[#2A2024] mt-0.5">{formatBDT(u.price)}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onQuickAdd(u.id, u.colorways[0].id)}
                      className="py-2 border border-[#733F50] text-[#733F50] hover:bg-[#733F50] hover:text-white text-xs font-semibold rounded-[3px] transition-colors"
                    >
                      + Quick Add
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] p-6 space-y-5">
              <h2 className="font-editorial text-2xl font-medium text-[#2A2024]">Order Summary</h2>

              <form onSubmit={handlePromo} className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (BINDLE10)"
                  className="flex-1 px-3 py-2 bg-white border border-[#E3D9CB] rounded-[3px] text-xs focus:border-[#733F50] focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 border border-[#733F50] text-[#733F50] text-xs font-semibold rounded-[3px]"
                >
                  Apply
                </button>
              </form>
              {promoMsg && <p className="text-xs text-[#526B59]">{promoMsg}</p>}

              <div className="space-y-2.5 text-sm border-t border-[#E3D9CB] pt-4">
                <div className="flex justify-between">
                  <span className="text-[#5C4E53]">Subtotal</span>
                  <span className="font-semibold tabular-nums">{formatBDT(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#526B59]">
                    <span>Discount (BINDLE10)</span>
                    <span className="tabular-nums">-{formatBDT(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-[#5C4E53]">Delivery</span>
                  <span className="text-xs text-[#5C4E53]">
                    {remaining === 0 ? 'Free' : '৳70 Dhaka / ৳130 Outside'}
                  </span>
                </div>
                <div className="flex justify-between text-base font-semibold pt-3 border-t border-[#E3D9CB]">
                  <span>Estimated Total</span>
                  <span className="tabular-nums text-[#733F50]">{formatBDT(subtotal - discount)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('checkout')}
                className="w-full min-h-[48px] px-6 py-3 bg-[#733F50] hover:bg-[#582939] text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px] inline-flex items-center justify-center gap-2 transition-colors"
              >
                Proceed to Checkout
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="space-y-2.5 pt-2 border-t border-[#E3D9CB]">
                <p className="text-xs text-[#5C4E53] inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#526B59]" />
                  Quality checked at our Banani studio before dispatch
                </p>
                <PaymentMethodBadges />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
