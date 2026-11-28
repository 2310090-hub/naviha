import React, { useState } from 'react';
import {
  ChevronDown,
  Heart,
  Home,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { COLLECTIONS, PRODUCTS } from '../data/catalog';
import { CollectionSlug, FabricType, Language, OccasionType, RouteId, SareeColorway } from '../types';
import { formatBDT } from '../utils/format';
import { SareeWeaveVisual } from './TextileArtwork';

interface HeaderProps {
  currentRoute: RouteId;
  lang: Language;
  onToggleLang: (lang: Language) => void;
  cartCount: number;
  wishlistCount: number;
  onNavigate: (route: RouteId, param?: string) => void;
  onApplyShopFilter: (filter: {
    fabric?: FabricType | 'All';
    occasion?: OccasionType | 'All';
    collection?: CollectionSlug | 'All';
    colorGroup?: SareeColorway['colorGroup'] | 'All';
    minPrice?: number;
    maxPrice?: number;
    search?: string;
  }) => void;
  onOpenCartDrawer: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  lang,
  onToggleLang,
  cartCount,
  wishlistCount,
  onNavigate,
  onApplyShopFilter,
  onOpenCartDrawer,
}) => {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [megaMenu, setMegaMenu] = useState<'shop' | 'collections' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<'shop' | 'collections' | null>('shop');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const quickSuggestions = ['Tangail Cotton', 'Ink Blue Linen', 'Muslin', 'Jamdani', 'After Dark', 'Under ৳2,000'];

  const searchMatches = searchQuery.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.fabric.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.occasion.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : PRODUCTS.slice(0, 4);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onApplyShopFilter({ search: searchQuery.trim() });
    setSearchOpen(false);
  };

  return (
    <>
      {/* Slim Announcement Bar (<= 36px) */}
      {showAnnouncement && (
        <div className="bg-[#733F50] text-[#F5EFE6] text-[12px] leading-none">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-9 flex items-center justify-between gap-4">
            <p className="truncate font-medium tracking-[0.02em]">
              {lang === 'bn'
                ? '২,৫০০ টাকার বেশি অর্ডারে ফ্রি ডেলিভারি · সারাদেশে ক্যাশ অন ডেলিভারি'
                : 'Free delivery over ৳2,500 · Cash on Delivery across 64 districts'}
            </p>
            <div className="flex items-center gap-3 shrink-0">
              <div className="flex items-center border border-[#F5EFE6]/30 rounded-[2px] overflow-hidden">
                <button
                  type="button"
                  onClick={() => onToggleLang('en')}
                  className={`px-2 py-1 text-[11px] font-semibold transition-colors ${
                    lang === 'en' ? 'bg-[#F5EFE6] text-[#733F50]' : 'text-[#F5EFE6]/85 hover:text-white'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => onToggleLang('bn')}
                  className={`px-2 py-1 text-[11px] font-semibold transition-colors ${
                    lang === 'bn' ? 'bg-[#F5EFE6] text-[#733F50]' : 'text-[#F5EFE6]/85 hover:text-white'
                  }`}
                >
                  বাং
                </button>
              </div>
              <button
                type="button"
                onClick={() => setShowAnnouncement(false)}
                aria-label="Dismiss announcement"
                className="p-1 text-[#F5EFE6]/80 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sticky Main Header */}
      <header
        className="sticky top-0 z-40 bg-[#F5EFE6]/95 backdrop-blur-md border-b border-[#E3D9CB]"
        onMouseLeave={() => setMegaMenu(null)}
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          {/* Mobile Menu Trigger + Wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden w-11 h-11 -ml-2 flex items-center justify-center text-[#2A2024] hover:text-[#733F50]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-editorial text-2xl sm:text-[28px] font-semibold tracking-tight text-[#733F50] whitespace-nowrap shrink-0"
            >
              Bindle
            </button>
          </div>

          {/* Desktop Primary Navigation (Single-line clean links) */}
          <nav className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#2A2024]" aria-label="Primary">
            <button
              type="button"
              onMouseEnter={() => setMegaMenu('shop')}
              onClick={() => {
                setMegaMenu(null);
                onApplyShopFilter({ fabric: 'All', occasion: 'All', collection: 'All', maxPrice: 3500, search: '' });
              }}
              className={`inline-flex items-center gap-1 py-2 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                currentRoute === 'shop'
                  ? 'border-[#733F50] text-[#733F50]'
                  : 'border-transparent hover:border-[#B89563] hover:text-[#733F50]'
              }`}
            >
              {lang === 'bn' ? 'শপ' : 'Shop'}
              <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </button>

            <button
              type="button"
              onMouseEnter={() => setMegaMenu('collections')}
              onClick={() => {
                setMegaMenu(null);
                onNavigate('collections');
              }}
              className={`inline-flex items-center gap-1 py-2 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                currentRoute === 'collections' || currentRoute === 'collection-detail'
                  ? 'border-[#733F50] text-[#733F50]'
                  : 'border-transparent hover:border-[#B89563] hover:text-[#733F50]'
              }`}
            >
              {lang === 'bn' ? 'কালেকশন' : 'Collections'}
              <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </button>

            <button
              type="button"
              onMouseEnter={() => setMegaMenu(null)}
              onClick={() => onApplyShopFilter({ fabric: 'Soft Jamdani', occasion: 'All', collection: 'All' })}
              className="py-2 border-b-2 border-transparent hover:border-[#B89563] hover:text-[#733F50] transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'bn' ? 'ফ্যাব্রিকস' : 'Fabrics'}
            </button>

            <button
              type="button"
              onMouseEnter={() => setMegaMenu(null)}
              onClick={() => onNavigate('about')}
              className={`py-2 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                currentRoute === 'about'
                  ? 'border-[#733F50] text-[#733F50]'
                  : 'border-transparent hover:border-[#B89563] hover:text-[#733F50]'
              }`}
            >
              {lang === 'bn' ? 'আমাদের গল্প' : 'Our Story'}
            </button>

            <button
              type="button"
              onMouseEnter={() => setMegaMenu(null)}
              onClick={() => onNavigate('style-guide')}
              className={`py-2 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                currentRoute === 'style-guide'
                  ? 'border-[#733F50] text-[#733F50]'
                  : 'border-transparent hover:border-[#B89563] hover:text-[#733F50]'
              }`}
            >
              {lang === 'bn' ? 'ডিজাইন সিস্টেম' : 'Style Guide'}
            </button>
          </nav>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search sarees"
              className="w-10 h-10 flex items-center justify-center rounded-[3px] text-[#2A2024] hover:text-[#733F50] hover:bg-[#FAF6F0] transition-colors"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('wishlist')}
              aria-label="Wishlist"
              className="relative w-10 h-10 hidden sm:flex items-center justify-center rounded-[3px] text-[#2A2024] hover:text-[#733F50] hover:bg-[#FAF6F0] transition-colors"
            >
              <Heart className="w-[18px] h-[18px]" />
              {wishlistCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 flex items-center justify-center rounded-[2px] bg-[#C98291] text-white text-[10px] font-semibold tabular-nums">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => onNavigate('account')}
              aria-label="Account and Order Tracking"
              className="w-10 h-10 hidden sm:flex items-center justify-center rounded-[3px] text-[#2A2024] hover:text-[#733F50] hover:bg-[#FAF6F0] transition-colors"
            >
              <User className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              onClick={onOpenCartDrawer}
              className="ml-1 inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-[3px] bg-[#733F50] hover:bg-[#582939] text-[#F5EFE6] text-xs font-semibold uppercase tracking-[0.08em] transition-colors whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{lang === 'bn' ? 'ব্যাগ' : 'Bag'}</span>
              <span className="tabular-nums">({cartCount})</span>
            </button>
          </div>
        </div>

        {/* Desktop Mega-Menu */}
        {megaMenu && (
          <div className="hidden lg:block absolute inset-x-0 top-full bg-[#FAF6F0] border-b border-[#E3D9CB] shadow-[0_12px_32px_rgba(42,32,36,0.08)]">
            <div className="max-w-[1280px] mx-auto px-6 py-8">
              {megaMenu === 'shop' ? (
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4E53] mb-3">
                      By Fabric
                    </p>
                    <ul className="space-y-2 text-sm">
                      {(['Cotton', 'Linen', 'Muslin', 'Georgette', 'Silk Blend', 'Soft Jamdani'] as FabricType[]).map((fab) => (
                        <li key={fab}>
                          <button
                            type="button"
                            onClick={() => {
                              setMegaMenu(null);
                              onApplyShopFilter({ fabric: fab, occasion: 'All', collection: 'All' });
                            }}
                            className="text-[#2A2024] hover:text-[#733F50] transition-colors"
                          >
                            {fab}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="col-span-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4E53] mb-3">
                      By Occasion
                    </p>
                    <ul className="space-y-2 text-sm">
                      {(['Everyday', 'Office', 'Festive', 'Party', 'After Dark', 'Heritage'] as OccasionType[]).map((occ) => (
                        <li key={occ}>
                          <button
                            type="button"
                            onClick={() => {
                              setMegaMenu(null);
                              onApplyShopFilter({ occasion: occ, fabric: 'All', collection: 'All' });
                            }}
                            className="text-[#2A2024] hover:text-[#733F50] transition-colors"
                          >
                            {occ}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="col-span-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4E53] mb-3">
                      By Price & Colour
                    </p>
                    <ul className="space-y-2 text-sm">
                      <li>
                        <button
                          type="button"
                          onClick={() => {
                            setMegaMenu(null);
                            onApplyShopFilter({ maxPrice: 2000, fabric: 'All', occasion: 'All' });
                          }}
                          className="text-[#2A2024] hover:text-[#733F50]"
                        >
                          Under ৳2,000
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() => {
                            setMegaMenu(null);
                            onApplyShopFilter({ minPrice: 2000, maxPrice: 3000, fabric: 'All' });
                          }}
                          className="text-[#2A2024] hover:text-[#733F50]"
                        >
                          ৳2,000 – ৳3,000
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() => {
                            setMegaMenu(null);
                            onApplyShopFilter({ colorGroup: 'Berry', fabric: 'All' });
                          }}
                          className="text-[#733F50] font-medium hover:underline"
                        >
                          Berry & Wine Tones
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() => {
                            setMegaMenu(null);
                            onApplyShopFilter({ colorGroup: 'Ink Blue', fabric: 'All' });
                          }}
                          className="text-[#314B70] font-medium hover:underline"
                        >
                          Ink Blue Drapes
                        </button>
                      </li>
                    </ul>
                  </div>

                  <div className="col-span-3 border-l border-[#E3D9CB] pl-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4E53] mb-3">
                      Featured Drape
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setMegaMenu(null);
                        onNavigate('product', 'rongon-cotton-saree');
                      }}
                      className="text-left group block w-full"
                    >
                      <div className="aspect-[4/3] overflow-hidden rounded-[3px] border border-[#E3D9CB] mb-2">
                        <img
                          src="/src/assets/images/saree_rongon_berry_1795852901140.jpg"
                          alt="Rongon Cotton Saree"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <p className="font-editorial text-base text-[#2A2024] group-hover:text-[#733F50]">
                        Rongon Cotton Saree
                      </p>
                      <p className="text-xs text-[#5C4E53] tabular-nums">৳1,850 · Tangail Handloom</p>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-5 gap-5">
                  {COLLECTIONS.map((col) => (
                    <button
                      key={col.slug}
                      type="button"
                      onClick={() => {
                        setMegaMenu(null);
                        onNavigate('collection-detail', col.slug);
                      }}
                      className="text-left group"
                    >
                      <div className="aspect-[4/3] overflow-hidden rounded-[3px] border border-[#E3D9CB] mb-2.5">
                        {col.heroImage ? (
                          <img
                            src={col.heroImage}
                            alt={col.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <SareeWeaveVisual hex={col.accentHex} borderHex="#B89563" weaveStyle="zari-border" />
                        )}
                      </div>
                      <p className="text-[11px] uppercase tracking-[0.08em] text-[#5C4E53]">
                        {col.festiveTag}
                      </p>
                      <p className="font-editorial text-base text-[#2A2024] group-hover:text-[#733F50]">
                        {lang === 'bn' ? col.titleBn : col.title}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Hamburger Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#2A2024]/45 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-full max-w-[340px] bg-[#F5EFE6] h-full overflow-y-auto border-r border-[#E3D9CB] flex flex-col">
            <div className="px-5 h-16 flex items-center justify-between border-b border-[#E3D9CB]">
              <span className="font-editorial text-2xl font-semibold text-[#733F50]">Bindle</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="w-11 h-11 flex items-center justify-center text-[#2A2024]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 flex-1">
              {/* Accordion: Shop */}
              <div className="border-b border-[#E3D9CB] pb-3">
                <button
                  type="button"
                  onClick={() => setMobileAccordion(mobileAccordion === 'shop' ? null : 'shop')}
                  className="w-full min-h-[44px] flex items-center justify-between text-base font-medium text-[#2A2024]"
                >
                  <span>{lang === 'bn' ? 'শপ' : 'Shop Sarees'}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileAccordion === 'shop' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileAccordion === 'shop' && (
                  <div className="pt-2 pb-2 pl-2 grid grid-cols-2 gap-2 text-sm">
                    {(['Cotton', 'Linen', 'Muslin', 'Georgette', 'Silk Blend', 'Soft Jamdani'] as FabricType[]).map((fab) => (
                      <button
                        key={fab}
                        type="button"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          onApplyShopFilter({ fabric: fab, occasion: 'All', collection: 'All' });
                        }}
                        className="text-left py-2 text-[#5C4E53] hover:text-[#733F50]"
                      >
                        {fab}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onApplyShopFilter({ fabric: 'All', occasion: 'All', collection: 'All' });
                      }}
                      className="col-span-2 text-left py-2 font-semibold text-[#733F50]"
                    >
                      View All Sarees →
                    </button>
                  </div>
                )}
              </div>

              {/* Accordion: Collections */}
              <div className="border-b border-[#E3D9CB] pb-3">
                <button
                  type="button"
                  onClick={() => setMobileAccordion(mobileAccordion === 'collections' ? null : 'collections')}
                  className="w-full min-h-[44px] flex items-center justify-between text-base font-medium text-[#2A2024]"
                >
                  <span>{lang === 'bn' ? 'কালেকশন' : 'Collections'}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileAccordion === 'collections' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileAccordion === 'collections' && (
                  <div className="pt-2 pb-2 pl-2 space-y-2 text-sm">
                    {COLLECTIONS.map((col) => (
                      <button
                        key={col.slug}
                        type="button"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          onNavigate('collection-detail', col.slug);
                        }}
                        className="block w-full text-left py-1.5 text-[#5C4E53] hover:text-[#733F50]"
                      >
                        {lang === 'bn' ? col.titleBn : col.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Direct links */}
              <div className="space-y-1 text-base font-medium">
                {[
                  { id: 'about' as RouteId, label: lang === 'bn' ? 'আমাদের গল্প' : 'Our Story' },
                  { id: 'contact' as RouteId, label: lang === 'bn' ? 'যোগাযোগ' : 'Contact & Studio' },
                  { id: 'policies' as RouteId, label: lang === 'bn' ? 'নীতিমালা ও যত্ন' : 'Policies & Care Guide' },
                  { id: 'account' as RouteId, label: lang === 'bn' ? 'অর্ডার ট্র্যাক' : 'Track Order / Account' },
                  { id: 'style-guide' as RouteId, label: 'Style Guide & UI Specs' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onNavigate(item.id);
                    }}
                    className="w-full min-h-[44px] flex items-center text-left text-[#2A2024] hover:text-[#733F50]"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-5 border-t border-[#E3D9CB] bg-[#FAF6F0]">
              <p className="text-xs text-[#5C4E53]">
                Banani Studio, Dhaka · +880 1711-002450
              </p>
            </div>
          </aside>
        </div>
      )}

      {/* Search Overlay Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-[#2A2024]/50 backdrop-blur-xs">
          <div className="w-full max-w-2xl bg-[#F5EFE6] border border-[#E3D9CB] rounded-[4px] shadow-xl overflow-hidden">
            <form onSubmit={handleSearchSubmit} className="flex items-center border-b border-[#E3D9CB] px-4 bg-white">
              <Search className="w-4 h-4 text-[#5C4E53] shrink-0" />
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={lang === 'bn' ? 'শাড়ি, ফ্যাব্রিক বা রঙ খুঁজুন...' : 'Search cotton, muslin, ink blue, jamdani...'}
                className="w-full px-3 py-4 text-sm bg-transparent text-[#2A2024] placeholder:text-[#5C4E53]/70 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="w-10 h-10 flex items-center justify-center text-[#5C4E53] hover:text-[#2A2024]"
              >
                <X className="w-4 h-4" />
              </button>
            </form>

            <div className="p-5 space-y-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4E53] mb-2.5">
                  Popular Searches
                </p>
                <div className="flex flex-wrap gap-2">
                  {quickSuggestions.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        if (tag === 'Under ৳2,000') {
                          onApplyShopFilter({ maxPrice: 2000, search: '' });
                        } else {
                          onApplyShopFilter({ search: tag.split(' ')[0] });
                        }
                      }}
                      className="px-3 py-1.5 text-xs border border-[#E3D9CB] bg-[#FAF6F0] hover:border-[#733F50] hover:text-[#733F50] rounded-[3px] transition-colors"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C4E53] mb-2.5">
                  {searchQuery ? 'Matching Sarees' : 'Recommended Drapes'}
                </p>
                {searchMatches.length === 0 ? (
                  <p className="text-sm text-[#5C4E53] py-3">
                    No sarees matched “{searchQuery}”. Try Cotton, Linen, Berry, or Muslin.
                  </p>
                ) : (
                  <div className="divide-y divide-[#E3D9CB]">
                    {searchMatches.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          onNavigate('product', item.slug);
                        }}
                        className="w-full py-2.5 flex items-center justify-between gap-3 text-left hover:bg-[#FAF6F0] px-2 rounded-[3px] transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-12 rounded-[2px] overflow-hidden border border-[#E3D9CB] shrink-0">
                            {item.image ? (
                              <img src={item.image} alt={item.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                            ) : (
                              <SareeWeaveVisual hex={item.colorways[0].hex} borderHex={item.colorways[0].borderHex} weaveStyle={item.weaveStyle} />
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="font-editorial text-sm font-medium text-[#2A2024] truncate">
                              {lang === 'bn' ? item.nameBn : item.name}
                            </p>
                            <p className="text-xs text-[#5C4E53] truncate">
                              {item.fabric} · {item.subtitle}
                            </p>
                          </div>
                        </div>
                        <span className="text-sm font-semibold text-[#2A2024] tabular-nums shrink-0">
                          {formatBDT(item.price)}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Tab Bar (Thumb-friendly >=44px targets, hidden on Product Detail where sticky Add-to-Cart shows) */}
      {currentRoute !== 'product' && (
        <nav
          aria-label="Mobile Bottom Navigation"
          className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-[#F5EFE6]/95 backdrop-blur-md border-t border-[#E3D9CB]"
        >
          <div className="grid grid-cols-5 h-14">
            {[
              { id: 'home' as RouteId, label: lang === 'bn' ? 'হোম' : 'Home', icon: Home },
              { id: 'shop' as RouteId, label: lang === 'bn' ? 'শপ' : 'Shop', icon: ShoppingBag },
              { id: 'search' as const, label: lang === 'bn' ? 'খুঁজুন' : 'Search', icon: Search },
              { id: 'wishlist' as RouteId, label: lang === 'bn' ? 'পছন্দ' : 'Wishlist', icon: Heart, count: wishlistCount },
              { id: 'cart' as RouteId, label: lang === 'bn' ? 'ব্যাগ' : 'Bag', icon: ShoppingBag, count: cartCount },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = currentRoute === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    if (tab.id === 'search') {
                      setSearchOpen(true);
                    } else if (tab.id === 'shop') {
                      onApplyShopFilter({ fabric: 'All', occasion: 'All', collection: 'All' });
                    } else {
                      onNavigate(tab.id);
                    }
                  }}
                  className={`relative flex flex-col items-center justify-center min-h-[44px] text-[11px] font-medium transition-colors ${
                    isActive ? 'text-[#733F50]' : 'text-[#5C4E53]'
                  }`}
                >
                  <div className="relative">
                    <Icon className="w-[18px] h-[18px]" />
                    {typeof tab.count === 'number' && tab.count > 0 && (
                      <span className="absolute -top-1.5 -right-2 min-w-[15px] h-[15px] px-1 flex items-center justify-center rounded-[2px] bg-[#733F50] text-white text-[9px] font-semibold tabular-nums">
                        {tab.count}
                      </span>
                    )}
                  </div>
                  <span className="mt-0.5 leading-none">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </>
  );
};
