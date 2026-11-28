export type Language = 'en' | 'bn';

export type RouteId =
  | 'home'
  | 'shop'
  | 'collections'
  | 'collection-detail'
  | 'product'
  | 'wishlist'
  | 'cart'
  | 'checkout'
  | 'confirmation'
  | 'about'
  | 'contact'
  | 'policies'
  | 'account'
  | 'style-guide'
  | 'not-found';

export type FabricType =
  | 'Cotton'
  | 'Linen'
  | 'Muslin'
  | 'Georgette'
  | 'Silk Blend'
  | 'Soft Jamdani';

export type OccasionType =
  | 'Everyday'
  | 'Office'
  | 'Festive'
  | 'Party'
  | 'After Dark'
  | 'Heritage';

export type CollectionSlug =
  | 'the-colour-edit'
  | 'soft-statement'
  | 'everyday-muse'
  | 'heritage-reimagined'
  | 'after-dark';

export interface SareeColorway {
  id: string;
  name: string;
  nameBn: string;
  hex: string;
  borderHex: string;
  colorGroup: 'Berry' | 'Dusty Rose' | 'Ink Blue' | 'Forest Green' | 'Ivory & Gold';
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  nameBn: string;
  subtitle: string;
  subtitleBn: string;
  price: number;
  originalPrice?: number;
  fabric: FabricType;
  fabricBn: string;
  occasion: OccasionType;
  occasionBn: string;
  collection: CollectionSlug;
  badge?: 'New' | 'Bestseller' | 'Few Left';
  stockCount: number;
  rating: number;
  reviewCount: number;
  bestsellerRank?: number;
  image?: string;
  weaveStyle: 'zari-border' | 'jamdani-buti' | 'linen-slub' | 'muslin-floral' | 'georgette-edge' | 'silk-pallu';
  artDirectionNote: string;
  colorways: SareeColorway[];
  description: string;
  descriptionBn: string;
  careNote: string;
  blouseNote: string;
  lengthSpec: string;
  originWeave: string;
  isNewArrival?: boolean;
  isFeatured?: boolean;
}

export interface CollectionInfo {
  slug: CollectionSlug;
  title: string;
  titleBn: string;
  eyebrow: string;
  moodCopy: string;
  moodCopyBn: string;
  story: string;
  accentHex: string;
  surfaceHex: string;
  heroImage?: string;
  festiveTag: string;
}

export interface MoodTile {
  id: string;
  title: string;
  titleBn: string;
  subtitle: string;
  accentHex: string;
  filterOccasion?: OccasionType;
  filterCollection?: CollectionSlug;
  image?: string;
}

export interface FabricProfile {
  id: string;
  name: FabricType;
  nameBn: string;
  origin: string;
  feel: string;
  care: string;
  weight: string;
  accentHex: string;
  weaveType: Product['weaveStyle'];
}

export interface CustomerReview {
  id: string;
  author: string;
  location: string;
  productId: string;
  productName: string;
  rating: number;
  language: 'en' | 'bn';
  title: string;
  body: string;
  occasion: string;
  verified: boolean;
  date: string;
  avatarColor: string;
}

export interface CartItem {
  productId: string;
  colorwayId: string;
  quantity: number;
}

export type PaymentMethod = 'cod' | 'bkash' | 'nagad' | 'card';

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  phone: string;
  email?: string;
  division: string;
  district: string;
  upazila: string;
  addressLine: string;
  deliveryNotes?: string;
  deliveryMethod: 'inside-dhaka' | 'outside-dhaka';
  deliveryFee: number;
  deliveryEta: string;
  paymentMethod: PaymentMethod;
  trxId?: string;
  items: Array<{
    productId: string;
    name: string;
    colorwayName: string;
    price: number;
    quantity: number;
    image?: string;
    weaveStyle: Product['weaveStyle'];
    hex: string;
    borderHex: string;
  }>;
  subtotal: number;
  discount: number;
  total: number;
  status: 'Confirmed' | 'Weave Inspected' | 'Dispatched' | 'Delivered';
}

export interface FilterState {
  search: string;
  fabric: FabricType | 'All';
  occasion: OccasionType | 'All';
  colorGroup: SareeColorway['colorGroup'] | 'All';
  collection: CollectionSlug | 'All';
  maxPrice: number;
  minPrice: number;
  sortBy: 'newest' | 'price-asc' | 'price-desc' | 'bestselling' | 'top-rated';
}
