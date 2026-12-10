export type PropertyType =
  | 'Cobertura'
  | 'Casa de Condomínio'
  | 'Mansão Urbana'
  | 'Refúgio Litoral';

export type Region =
  | 'Jardins & Europa'
  | 'Itaim & Vila Nova'
  | 'Fazenda Boa Vista'
  | 'Leblon & Ipanema'
  | 'Trancoso & Litoral'
  | 'Flórida (Miami & Palm Beach)';

export interface TourHotspot {
  id: string;
  xPercent: number;
  yPercent: number;
  title: string;
  material: string;
  detail: string;
}

export interface TourRoom {
  id: string;
  name: string;
  areaLabel: string;
  image: string;
  imageAlt: string;
  floorPlanNode: { x: number; y: number };
  defaultPan: number;
  hotspots: TourHotspot[];
}

export interface Property {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  type: PropertyType;
  region: Region;
  neighborhood: string;
  city: string;
  price: number;
  currency?: 'BRL' | 'USD';
  specialistNote?: string;
  areaSqm: number;
  landSqm?: number;
  suites: number;
  parkingSpaces: number;
  architect: string;
  yearBuilt: number;
  condoFeeMonthly?: number;
  iptuAnnual?: number;
  offMarket: boolean;
  hasVirtualTour: boolean;
  amenities: string[];
  heroImage: string;
  heroImageAlt: string;
  gallery: { src: string; alt: string; caption: string }[];
  description: string;
  highlights: string[];
  tourRooms: TourRoom[];
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'area-desc';

export type PriceRangeKey = 'all' | 'up-to-15m' | '15m-to-25m' | 'above-25m';

export interface FilterState {
  query: string;
  type: 'Todos' | PropertyType;
  region: 'Todas' | Region;
  priceRange: PriceRangeKey;
  minSuites: number;
  minArea: number;
  onlyVirtualTour: boolean;
  onlyOffMarket: boolean;
  onlyHeatedPool: boolean;
  onlyHelipadOrSecurity: boolean;
  sortBy: SortOption;
}

export type ContactPreference = 'WhatsApp Imediato' | 'Ligação Privada' | 'E-mail com Dossiê PDF';

export interface LeadSubmission {
  id: string;
  createdAt: string;
  fullName: string;
  phone: string;
  email: string;
  budgetRange: string;
  regionInterest: string;
  propertyCode?: string;
  propertyTitle?: string;
  contactPreference: ContactPreference;
  notes: string;
  consentAccepted: boolean;
}
