export type VehicleCategory = 'Sedan' | 'SUV' | 'Van' | 'Luxury' | 'Electric';

export interface VehicleColorOption {
  name: string;
  nameAr: string;
  hex: string;
  image: string;
}

export interface Vehicle {
  id: string;
  name: string;
  nameAr: string;
  brand: string;
  category: VehicleCategory;
  tagline: string;
  taglineAr: string;
  passengers: number;
  luggage: number;
  hourlyAed: number;
  oldHourlyAed?: number;
  transferAed: number;
  dailyAed: number;
  image: string;
  gallery: string[];
  colors: VehicleColorOption[];
  specs: {
    engine: string;
    cabin: string;
    wifi: string;
    chauffeur: string;
  };
  features: string[];
  featured?: boolean;
  heroSwatchKey?: 'silver' | 'blue' | 'sage';
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  titleAr: string;
  shortDesc: string;
  shortDescAr: string;
  statementBefore: string;
  statementHighlight1: string;
  statementMiddle: string;
  statementHighlight2: string;
  statementAfter: string;
  description: string;
  descriptionAr: string;
  startingAed: number;
  unit: string;
  image: string;
  highlights: string[];
}

export interface RouteRate {
  id: string;
  from: string;
  to: string;
  fromAr: string;
  toAr: string;
  distanceKm: number;
  durationMin: number;
  sedanAed: number;
  suvAed: number;
  luxuryAed: number;
}

export interface BookingExtra {
  id: string;
  label: string;
  labelAr: string;
  priceAed: number;
  description: string;
}

export interface BookingRecord {
  reference: string;
  createdAt: string;
  status: 'upcoming' | 'completed';
  serviceType: string;
  pickup: string;
  dropoff: string;
  date: string;
  time: string;
  hours?: number;
  passengers: number;
  luggage: number;
  flightNumber?: string;
  vehicleId: string;
  vehicleName: string;
  vehicleImage: string;
  extras: string[];
  passengerName: string;
  passengerEmail: string;
  passengerPhone: string;
  paymentMethod: 'card' | 'applepay' | 'driver';
  totalAed: number;
}

export interface BlogArticle {
  id: string;
  title: string;
  titleAr: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  content: string[];
  image: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  tier: string;
}

export type AppRoute =
  | { page: 'home' }
  | { page: 'fleet' }
  | { page: 'vehicle'; id: string }
  | { page: 'services' }
  | { page: 'booking'; preselectVehicleId?: string; preselectService?: string; preselectRoute?: string }
  | { page: 'features' }
  | { page: 'about' }
  | { page: 'blog' }
  | { page: 'contact' }
  | { page: 'account' }
  | { page: '404' };
