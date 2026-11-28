import React, { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { PRODUCTS } from './data/catalog';
import {
  CartItem,
  CollectionSlug,
  FabricType,
  FilterState,
  Language,
  OccasionType,
  OrderRecord,
  Product,
  RouteId,
  SareeColorway,
} from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { WishlistPage } from './pages/WishlistPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ConfirmationPage } from './pages/ConfirmationPage';
import { AboutPage, ContactPage, PoliciesPage } from './pages/AboutContactPolicies';
import { AccountTrackPage, NotFoundPage } from './pages/AccountTrackPage';
import { StyleGuidePage } from './pages/StyleGuidePage';

const DEFAULT_FILTERS: FilterState = {
  search: '',
  fabric: 'All',
  occasion: 'All',
  colorGroup: 'All',
  collection: 'All',
  minPrice: 1500,
  maxPrice: 3500,
  sortBy: 'newest',
};

export default function App() {
  const [route, setRoute] = useState<RouteId>('home');
  const [routeParam, setRouteParam] = useState<string>('');
  const [lang, setLang] = useState<Language>('en');
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('bindle_cart_v1');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return [{ productId: 'p-rongon-cotton', colorwayId: 'c-berry', quantity: 1 }];
  });

  const [savedForLater, setSavedForLater] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('bindle_wishlist_v1');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return ['p-shobuj-muslin', 'p-raat-silk'];
  });

  const [promoCode, setPromoCode] = useState<string>('');
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('bindle_cart_v1', JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('bindle_wishlist_v1', JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const navigate = (nextRoute: RouteId, param = '') => {
    setRoute(nextRoute);
    setRouteParam(param);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const applyShopFilter = (partial: {
    fabric?: FabricType | 'All';
    occasion?: OccasionType | 'All';
    collection?: CollectionSlug | 'All';
    colorGroup?: SareeColorway['colorGroup'] | 'All';
    minPrice?: number;
    maxPrice?: number;
    search?: string;
  }) => {
    setFilters({
      ...DEFAULT_FILTERS,
      ...partial,
    });
    navigate('shop');
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      const item = PRODUCTS.find((p) => p.id === productId);
      showToast(
        exists
          ? `Removed ${item?.name ?? 'saree'} from wishlist`
          : `Saved ${item?.name ?? 'saree'} to wishlist`
      );
      return next;
    });
  };

  const handleAddToCart = (
    product: Product,
    colorwayId: string,
    quantity = 1,
    openDrawer = true
  ) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (i) => i.productId === product.id && i.colorwayId === colorwayId
      );
      if (existingIdx > -1) {
        const copy = [...prev];
        copy[existingIdx] = {
          ...copy[existingIdx],
          quantity: copy[existingIdx].quantity + quantity,
        };
        return copy;
      }
      return [...prev, { productId: product.id, colorwayId, quantity }];
    });
    showToast(`Added ${product.name} to your bag`);
    if (openDrawer) setCartDrawerOpen(true);
  };

  const handleQuickAddById = (productId: string, colorwayId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (product) handleAddToCart(product, colorwayId, 1, false);
  };

  const handleBuyNow = (product: Product, colorwayId: string, quantity: number) => {
    handleAddToCart(product, colorwayId, quantity, false);
    navigate('checkout');
  };

  const handleUpdateQty = (productId: string, colorwayId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.productId === productId && i.colorwayId === colorwayId
            ? { ...i, quantity: i.quantity + delta }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, colorwayId: string) => {
    setCart((prev) =>
      prev.filter((i) => !(i.productId === productId && i.colorwayId === colorwayId))
    );
  };

  const handleSaveForLater = (productId: string, colorwayId: string) => {
    const target = cart.find((i) => i.productId === productId && i.colorwayId === colorwayId);
    if (!target) return;
    handleRemoveItem(productId, colorwayId);
    setSavedForLater((prev) => [...prev, { ...target, quantity: 1 }]);
    showToast('Moved item to Saved for Later');
  };

  const handleMoveSavedToCart = (productId: string, colorwayId: string) => {
    setSavedForLater((prev) =>
      prev.filter((i) => !(i.productId === productId && i.colorwayId === colorwayId))
    );
    const product = PRODUCTS.find((p) => p.id === productId);
    if (product) handleAddToCart(product, colorwayId, 1, false);
  };

  const handlePlaceOrder = (order: OrderRecord) => {
    setLastOrder(order);
    setCart([]);
    setPromoCode('');
    navigate('confirmation');
    showToast(`Order ${order.orderNumber} confirmed`);
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className={`min-h-screen flex flex-col bg-[#F5EFE6] text-[#2A2024] ${lang === 'bn' ? 'lang-bn' : ''}`}>
      <Header
        currentRoute={route}
        lang={lang}
        onToggleLang={setLang}
        cartCount={totalCartCount}
        wishlistCount={wishlist.length}
        onNavigate={navigate}
        onApplyShopFilter={applyShopFilter}
        onOpenCartDrawer={() => setCartDrawerOpen(true)}
      />

      <main className="flex-1">
        {route === 'home' && (
          <HomePage
            lang={lang}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onQuickAdd={(p, cid) => handleAddToCart(p, cid, 1, true)}
            onNavigate={navigate}
            onApplyShopFilter={applyShopFilter}
          />
        )}

        {route === 'shop' && (
          <ShopPage
            lang={lang}
            filters={filters}
            onChangeFilters={setFilters}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onQuickAdd={(p, cid) => handleAddToCart(p, cid, 1, true)}
            onNavigate={navigate}
          />
        )}

        {(route === 'collections' || route === 'collection-detail') && (
          <CollectionsPage
            activeSlug={route === 'collection-detail' ? (routeParam as CollectionSlug) : undefined}
            lang={lang}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onQuickAdd={(p, cid) => handleAddToCart(p, cid, 1, true)}
            onNavigate={navigate}
          />
        )}

        {route === 'product' && (
          <ProductDetailPage
            slug={routeParam}
            lang={lang}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onNavigate={navigate}
          />
        )}

        {route === 'wishlist' && (
          <WishlistPage
            lang={lang}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onMoveToCart={(p, cid) => handleAddToCart(p, cid, 1, true)}
            onNavigate={navigate}
          />
        )}

        {route === 'cart' && (
          <CartPage
            lang={lang}
            items={cart}
            savedForLater={savedForLater}
            promoCode={promoCode}
            onApplyPromo={setPromoCode}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
            onSaveForLater={handleSaveForLater}
            onMoveSavedToCart={handleMoveSavedToCart}
            onQuickAdd={handleQuickAddById}
            onNavigate={navigate}
          />
        )}

        {route === 'checkout' && (
          <CheckoutPage
            items={cart}
            promoCode={promoCode}
            onPlaceOrder={handlePlaceOrder}
            onNavigate={navigate}
          />
        )}

        {route === 'confirmation' && (
          <ConfirmationPage order={lastOrder} onNavigate={navigate} />
        )}

        {route === 'about' && <AboutPage onNavigate={navigate} />}
        {route === 'contact' && <ContactPage />}
        {route === 'policies' && <PoliciesPage initialSection={routeParam} />}
        {route === 'account' && (
          <AccountTrackPage lastOrder={lastOrder} onNavigate={navigate} />
        )}
        {route === 'style-guide' && <StyleGuidePage onNavigate={navigate} />}
        {route === 'not-found' && <NotFoundPage onNavigate={navigate} />}
      </main>

      <Footer
        lang={lang}
        onNavigate={navigate}
        onApplyCollection={(slug: CollectionSlug) => navigate('collection-detail', slug)}
      />

      <CartDrawer
        open={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        items={cart}
        savedForLater={savedForLater}
        lang={lang}
        promoCode={promoCode}
        onApplyPromo={setPromoCode}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onSaveForLater={handleSaveForLater}
        onMoveSavedToCart={handleMoveSavedToCart}
        onQuickAdd={handleQuickAddById}
        onNavigate={navigate}
      />

      {/* Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 max-w-sm px-4 py-3 bg-[#2A2024] text-[#F5EFE6] border border-[#B89563] rounded-[3px] shadow-lg flex items-center gap-2.5 text-xs font-medium"
        >
          <Check className="w-4 h-4 text-[#B89563] shrink-0" />
          <span className="flex-1">{toast}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="text-[#F5EFE6]/70 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
