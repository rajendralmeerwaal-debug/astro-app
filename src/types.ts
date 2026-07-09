/**
 * Sri Hari Priya Astro - Core TypeScript declarations
 */

export type LanguageType = 'en' | 'hi';

export type ThemeType = 'cosmic' | 'divine' | 'vedicDark';

export type ActiveViewType = 'dashboard' | 'kundli' | 'marketplace' | 'appointment';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  image?: string;
  timestamp: Date;
}

export interface AstroProduct {
  id: string;
  nameEn: string;
  nameHi: string;
  descriptionEn: string;
  descriptionHi: string;
  category: 'gemstone' | 'rudraksha' | 'accessory' | 'printed_kundli';
  priceINR: number;
  rating: number;
  reviewCount: number;
  image: string;
  benefitsEn: string[];
  benefitsHi: string[];
  specificationEn: { [key: string]: string };
  specificationHi: { [key: string]: string };
}

export interface CartItem {
  product: AstroProduct;
  quantity: number;
}

export interface BirthDetails {
  name: string;
  gender: 'male' | 'female' | 'other';
  dob: string; // YYYY-MM-DD
  tob: string; // HH:MM
  pob: string; // Location name
  lat?: number;
  lng?: number;
}

export interface AppointmentSlot {
  id: string;
  time: string;
  status: 'available' | 'booked';
}

export interface ActiveBooking {
  id: string;
  serviceTypeEn: string;
  serviceTypeHi: string;
  date: string;
  timeSlot: string;
  meetLink: string;
  bookingTime: Date;
  pricePaid: number;
}
