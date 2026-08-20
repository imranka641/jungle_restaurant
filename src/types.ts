export type MenuCategory = 'all' | 'breakfast' | 'pizza' | 'beverages' | 'molten-cakes';

export interface MenuItem {
  id: string;
  name: string;
  arabicName: string;
  category: 'breakfast' | 'pizza' | 'beverages' | 'molten-cakes';
  description: string;
  arabicDescription: string;
  price?: string; // Configurable / from menu assets
  image: string;
  tags?: string[];
  isFeatured?: boolean;
  isMoltenSpecialty?: boolean;
  prepTime?: string;
  badge?: string;
}

export interface GamingTitle {
  id: string;
  title: string;
  genre: string;
  arabicGenre: string;
  image: string;
  players: string; // e.g. "1 - 4 Players"
  multiplayerType: 'Local Coop' | 'Competitive PvP' | 'Party Squad' | 'Online / Crossplay';
  platform: 'PlayStation 5' | 'PS5 Pro';
  description: string;
  arabicDescription: string;
  isPopular?: boolean;
  isTournamentReady?: boolean;
}

export interface GamingPackage {
  id: string;
  name: string;
  arabicName: string;
  duration: string;
  arabicDuration: string;
  players: string;
  features: string[];
  arabicFeatures: string[];
  idealFor: string;
  popular?: boolean;
}

export interface BirthdayPackage {
  id: string;
  name: string;
  arabicName: string;
  tagline: string;
  arabicTagline: string;
  groupSize: string;
  features: string[];
  arabicFeatures: string[];
  badge?: string;
  highlight?: boolean;
}

export interface Testimonial {
  id: string;
  author: string;
  quote: string;
  arabicQuote: string;
  visitContext: string;
  rating: number;
  date: string;
  source: string;
}

export type ReservationType = 'table' | 'gaming' | 'birthday';

export interface VenueInfo {
  name: string;
  tagline: string;
  address: string;
  district: string;
  city: string;
  country: string;
  phone: string;
  phoneRaw: string;
  whatsapp: string;
  whatsappRaw: string;
  whatsappUrl: string;
  googleMapsEmbed: string;
  googleMapsLink: string;
  hoursRegular: string;
  hoursFriday: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}
