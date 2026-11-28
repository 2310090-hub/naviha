import React, { useState } from 'react';
import { MessageCircle, ArrowRight, Check } from 'lucide-react';
import { Language, RouteId } from '../types';
import { PaymentMethodBadges } from './TextileArtwork';

interface FooterProps {
  lang: Language;
  onNavigate: (route: RouteId, param?: string) => void;
  onApplyCollection: (slug: any) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onNavigate, onApplyCollection }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#FAF6F0] border-t border-[#E3D9CB] text-[#2A2024] pb-16 lg:pb-0">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#E3D9CB]">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-editorial text-3xl font-semibold text-[#733F50]"
            >
              Bindle
            </button>
            <p className="text-sm text-[#5C4E53] leading-relaxed max-w-sm">
              {lang === 'bn'
                ? 'বাংলার তাঁত ঐতিহ্য ও আধুনিক রঙের মেলবন্ধনে তৈরি সমসাময়িক শাড়ি। ঢাকা থেকে সারাদেশে ডেলিভারি।'
                : 'Elegance, woven in colour. Contemporary Bangladeshi sarees crafted with Tangail and Sonargaon artisan clusters for everyday poise and festive grace.'}
            </p>
            <div className="space-y-1 text-xs text-[#5C4E53] pt-1">
              <p className="font-semibold text-[#2A2024]">Banani Studio & Showroom</p>
              <p>House 24, Road 11, Block F, Banani, Dhaka 1213</p>
              <p>Studio Line: +880 1711-002450 · Sat–Thu, 10 AM – 8 PM</p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="https://wa.me/8801711002450"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#526B59] text-[#526B59] hover:bg-[#526B59] hover:text-white text-xs font-semibold rounded-[3px] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp Concierge
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#314B70] text-[#314B70] hover:bg-[#314B70] hover:text-white text-xs font-semibold rounded-[3px] transition-colors"
              >
                Messenger / Studio Visit
              </button>
            </div>
          </div>

          {/* Shop & Collections */}
          <div className="md:col-span-2 space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4E53]">
              Collections
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button type="button" onClick={() => onApplyCollection('the-colour-edit')} className="hover:text-[#733F50]">
                  The Colour Edit
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onApplyCollection('soft-statement')} className="hover:text-[#733F50]">
                  Soft Statement
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onApplyCollection('everyday-muse')} className="hover:text-[#733F50]">
                  Everyday Muse
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onApplyCollection('heritage-reimagined')} className="hover:text-[#733F50]">
                  Heritage Reimagined
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onApplyCollection('after-dark')} className="hover:text-[#733F50]">
                  After Dark
                </button>
              </li>
            </ul>
          </div>

          {/* Help & Policies */}
          <div className="md:col-span-2 space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4E53]">
              Help & Policies
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button type="button" onClick={() => onNavigate('account')} className="hover:text-[#733F50]">
                  Track Your Order
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('policies', 'shipping')} className="hover:text-[#733F50]">
                  Shipping & 64-District Delivery
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('policies', 'returns')} className="hover:text-[#733F50]">
                  7-Day Easy Exchange
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('policies', 'care')} className="hover:text-[#733F50]">
                  Saree Care Guide
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('about')} className="hover:text-[#733F50]">
                  Our Weaver Partners
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('style-guide')} className="text-[#314B70] font-medium hover:underline">
                  Style Guide & UI System
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter & Payments */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4E53]">
              Seasonal Letters & 10% Welcome
            </p>
            <p className="text-sm text-[#5C4E53]">
              Receive early access to Eid, Pohela Boishakh, and Puja loom drops. Use code <span className="font-semibold text-[#733F50]">BINDLE10</span>.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 p-3 bg-[#526B59]/10 border border-[#526B59]/30 rounded-[3px] text-sm text-[#526B59]">
                <Check className="w-4 h-4 shrink-0" />
                <span>Welcome to Bindle. Code BINDLE10 is ready at checkout.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="text"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email or +880 mobile"
                  aria-label="Email or Bangladesh mobile for newsletter"
                  className="flex-1 min-w-0 px-3.5 py-2.5 bg-white border border-[#E3D9CB] rounded-[3px] text-sm focus:border-[#733F50] focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-[#733F50] hover:bg-[#582939] text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.08em] rounded-[3px] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  Join
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}

            <div className="pt-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4E53] mb-2">
                Verified Payment Methods
              </p>
              <PaymentMethodBadges compact />
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#5C4E53]">
          <p>© {new Date().getFullYear()} Bindle Boutique Bangladesh. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <button type="button" onClick={() => onNavigate('policies', 'privacy')} className="hover:text-[#733F50]">
              Privacy Policy
            </button>
            <button type="button" onClick={() => onNavigate('policies', 'terms')} className="hover:text-[#733F50]">
              Terms of Service
            </button>
            <span className="text-[#2A2024] font-medium">@bindle.bd</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
