import React, { useState } from 'react';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import { RouteId } from '../types';

export const StyleGuidePage: React.FC<{ onNavigate: (route: RouteId, param?: string) => void }> = ({
  onNavigate,
}) => {
  const [loadingBtn, setLoadingBtn] = useState(false);

  const tokens = [
    { name: 'Ivory (Canvas 60%)', hex: '#F5EFE6', role: 'Page background, card surfaces' },
    { name: 'Berry (Primary 20%)', hex: '#733F50', role: 'Primary brand, primary buttons, key headlines' },
    { name: 'Muted Gold', hex: '#B89563', role: 'Rules, zari accents, icons, subtle borders' },
    { name: 'Dusty Rose', hex: '#C98291', role: 'Secondary accent, wishlist hearts, soft tints' },
    { name: 'Ink Blue', hex: '#314B70', role: 'Links, info states, secondary buttons' },
    { name: 'Forest Green', hex: '#526B59', role: 'Success states, in-stock, new tags' },
    { name: 'Deep Ink Text', hex: '#2A2024', role: 'Primary WCAG AA body & heading copy' },
    { name: 'Soft Sand Border', hex: '#E3D9CB', role: '1px hairline dividers & card outlines' },
  ];

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 sm:py-14 pb-20 space-y-16">
      {/* Intro & Clickable Prototype Flow */}
      <section className="space-y-6 pb-10 border-b border-[#E3D9CB]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4E53]">
          Bindle Design System · v1.0
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-[#2A2024]">
          Style Guide, Component States &amp; Developer Specs
        </h1>
        <p className="text-base text-[#5C4E53] max-w-2xl leading-relaxed">
          Living UI architecture for Bindle: calibrated for a warm, image-led Bangladeshi saree boutique across 1440px desktop and 390px mobile viewports.
        </p>

        {/* Interactive Prototype Flow Bar */}
        <div className="p-5 bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#733F50]">
            Clickable Prototype Flow (Jump to any stage)
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            {[
              { label: '1. Home', route: 'home' as RouteId },
              { label: '2. Collection', route: 'collection-detail' as RouteId, param: 'the-colour-edit' },
              { label: '3. Product Detail', route: 'product' as RouteId, param: 'rongon-cotton-saree' },
              { label: '4. Cart', route: 'cart' as RouteId },
              { label: '5. Checkout', route: 'checkout' as RouteId },
              { label: '6. Track / Confirmation', route: 'account' as RouteId },
            ].map((step, idx, arr) => (
              <React.Fragment key={step.label}>
                <button
                  type="button"
                  onClick={() => onNavigate(step.route, step.param)}
                  className="px-3 py-2 bg-white border border-[#E3D9CB] hover:border-[#733F50] hover:text-[#733F50] rounded-[3px] transition-colors"
                >
                  {step.label}
                </button>
                {idx < arr.length - 1 && <ArrowRight className="w-3.5 h-3.5 text-[#B89563]" />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* 1. Color System */}
      <section className="space-y-6">
        <h2 className="font-editorial text-3xl text-[#2A2024]">01. Colour Discipline (60 / 20 / Accents)</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {tokens.map((t) => (
            <div key={t.name} className="bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] p-3.5 space-y-2.5">
              <div
                className="h-16 w-full rounded-[3px] border border-black/10"
                style={{ backgroundColor: t.hex }}
              />
              <div>
                <p className="text-sm font-semibold text-[#2A2024]">{t.name}</p>
                <p className="text-xs font-mono text-[#733F50]">{t.hex}</p>
                <p className="text-xs text-[#5C4E53] mt-1">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Typography Scale */}
      <section className="space-y-6">
        <h2 className="font-editorial text-3xl text-[#2A2024]">02. Typography Scale</h2>
        <div className="bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] divide-y divide-[#E3D9CB]">
          {[
            { label: 'Display · 64/72 · Playfair Display', sample: 'Elegance, woven in colour.', cls: 'font-editorial text-4xl sm:text-[56px] leading-tight' },
            { label: 'H1 · 48px · Playfair Display', sample: 'The Autumn–Festive Weave Edit', cls: 'font-editorial text-3xl sm:text-[48px] leading-tight' },
            { label: 'H2 · 36px · Playfair Display', sample: 'Breathable Tangail Handloom', cls: 'font-editorial text-2xl sm:text-[36px] leading-snug' },
            { label: 'H3 · 24px · Playfair Display', sample: 'Rongon Cotton Saree · ৳1,850', cls: 'font-editorial text-[24px] leading-snug' },
            { label: 'Body · 16/26 · Plus Jakarta Sans / Hind Siliguri', sample: 'Crafted with Tangail and Sonargaon weavers for everyday poise. বাংলার তাঁত ঐতিহ্য।', cls: 'text-base leading-[26px]' },
            { label: 'Small & Caption · 14px / 12px', sample: 'FREE DELIVERY OVER ৳2,500 · CASH ON DELIVERY NATIONWIDE', cls: 'text-xs tracking-[0.12em] uppercase text-[#5C4E53]' },
          ].map((row) => (
            <div key={row.label} className="p-5 space-y-1.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#733F50]">
                {row.label}
              </p>
              <p className={row.cls}>{row.sample}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Interactive Component States */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] p-6 space-y-5">
          <h2 className="font-editorial text-2xl text-[#2A2024]">03. Button States</h2>
          <div className="flex flex-wrap gap-3 items-center">
            <button
              type="button"
              className="min-h-[44px] px-5 py-2.5 bg-[#733F50] hover:bg-[#582939] active:scale-[0.98] text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px] transition-all"
            >
              Primary Berry
            </button>
            <button
              type="button"
              className="min-h-[44px] px-5 py-2.5 border border-[#733F50] text-[#733F50] hover:bg-[#733F50] hover:text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px] transition-colors"
            >
              Secondary Outline
            </button>
            <button
              type="button"
              className="text-sm font-semibold text-[#314B70] underline underline-offset-4 hover:text-[#733F50]"
            >
              Tertiary Link
            </button>
            <button
              type="button"
              disabled
              className="min-h-[44px] px-5 py-2.5 bg-[#733F50] opacity-45 text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px] cursor-not-allowed"
            >
              Disabled
            </button>
            <button
              type="button"
              onClick={() => {
                setLoadingBtn(true);
                setTimeout(() => setLoadingBtn(false), 1200);
              }}
              className="min-h-[44px] px-5 py-2.5 bg-[#733F50] text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px] inline-flex items-center gap-2"
            >
              {loadingBtn && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              {loadingBtn ? 'Adding...' : 'Test Loading State'}
            </button>
          </div>
        </div>

        <div className="bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] p-6 space-y-4">
          <h2 className="font-editorial text-2xl text-[#2A2024]">04. Form Field States</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#2A2024] mb-1">Success State</label>
              <div className="relative">
                <input
                  type="text"
                  readOnly
                  value="+880 1712-345678"
                  className="w-full min-h-[42px] px-3 py-2 bg-white border border-[#526B59] rounded-[3px] text-sm tabular-nums"
                />
                <Check className="w-4 h-4 text-[#526B59] absolute right-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#2A2024] mb-1">Error State</label>
              <input
                type="text"
                readOnly
                value="01712"
                className="w-full min-h-[42px] px-3 py-2 bg-white border border-[#ba1a1a] rounded-[3px] text-sm"
              />
              <p className="text-[11px] text-[#ba1a1a] mt-1">Must be 11-digit Bangladesh mobile</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Developer Notes */}
      <section className="bg-[#FAF6F0] border border-[#E3D9CB] rounded-[4px] p-6 sm:p-8 space-y-4">
        <h2 className="font-editorial text-2xl text-[#2A2024]">05. Developer Architecture Notes</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-[#5C4E53]">
          <div>
            <p className="font-semibold text-[#2A2024] mb-1">Breakpoints &amp; Grid</p>
            <p>390px (4-col mobile) · 768px (8-col tablet) · 1024px (12-col laptop) · 1440px desktop with 1280px max content container and 24px gutters.</p>
          </div>
          <div>
            <p className="font-semibold text-[#2A2024] mb-1">Spacing &amp; Radius Tokens</p>
            <p>8px base cadence (4 / 8 / 16 / 24 / 40px). Boutique 2px–4px radii (`rounded-[3px]` / `rounded-[4px]`). 1px sand (`#E3D9CB`) hairlines.</p>
          </div>
          <div>
            <p className="font-semibold text-[#2A2024] mb-1">Component Naming</p>
            <p>`ProductCard`, `SareeWeaveVisual`, `ResilientImage`, `PaymentMethodBadges`, `CartDrawer`, `HomePage`, `ShopPage`, `ProductDetailPage`, `CheckoutPage`.</p>
          </div>
        </div>
      </section>
    </div>
  );
};
