export type SubscriptionTierType = 'Plus' | 'Pro' | 'Max';

export interface SubscriptionTier {
  id: SubscriptionTierType;
  name: string;
  price: number;
  priceFormatted: string;
  tagline: string;
  description: string;
  keyBenefits: string[];
  dispatchBenefits: string;
  transparencyAccess: string;
  orderingPrivileges: string;
  supportLevel: string;
  accentColor: string;
}

export interface UserProfile {
  name: string;
  email: string;
  tier: SubscriptionTierType | null;
  joinedAt?: string;
  billingFrequency: 'Annual';
  dispatchPreference: string;
  address?: string;
  phone?: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number; // Order value
  unit: string;
  description: string;
  imageUrl: string;
  availability: 'Available' | 'Reserved' | 'Seasonal Harvest Only';
  eligibleTiers: SubscriptionTierType[];
}

export interface DispatchItem {
  id: string;
  weekName: string;
  deliveryDate: string;
  status: 'Preparing' | 'Quality Check' | 'Dispatched' | 'In Transit' | 'Delivered';
  items: { name: string; qty: string }[];
  farmNote: string;
  temperatureLog: string;
}

export interface CCTVCamera {
  id: string;
  name: string;
  location: string;
  status: 'Active Live' | 'Processing Feed' | 'Encrypted Standby';
  fps: number;
  resolution: string;
  angleName: string;
  description: string;
  videoPlaceholderUrl: string; // Dynamic video-style CSS visualization
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  totalAmount: number;
  status: 'Confirmed' | 'Dispatched' | 'In Transit' | 'Delivered';
  address: string;
  dispatchWeek: string;
}
