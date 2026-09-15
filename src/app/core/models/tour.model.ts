export interface TourPackage {
  id: string;
  title: string;
  tamilTitle: string;
  duration: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  category: 'popular' | 'forest' | 'village' | 'honeymoon' | 'temples' | 'hills' | 'kerala';
  badge?: string;
  highlights: string[];
  tamilHighlights: string[];
  description: string;
  tamilDescription: string;
  placesToVisit?: string[];
  tamilPlacesToVisit?: string[];
  itinerary: {
    time: string;
    place: string;
    tamilPlace?: string;
    description: string;
    tamilDescription?: string;
  }[];
  included: string[];
  tamilIncluded?: string[];
  excluded: string[];
  tamilExcluded?: string[];
  cancellationPolicy?: string[];
  tamilCancellationPolicy?: string[];
  tariff?: {
    sharing?: {
      offSeason: string;
      season: string;
      vehicle: string;
    };
    carsHalfSeason?: { vehicle: string; price: number; capacity?: string }[];
    carsSeason?: { vehicle: string; price: number; capacity?: string }[];
  };
}

export interface AdventureActivity {
  id: string;
  title: string;
  tamilTitle: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  tamilDifficulty?: string;
  duration: string;
  tamilDuration?: string;
  price: number;
  image: string;
  description: string;
  tamilDescription?: string;
  location: string;
  tamilLocation?: string;
  altitude?: string;
  bestTime: string;
  tamilBestTime?: string;
  included: string[];
  tamilIncluded?: string[];
}

export interface Destination {
  id: string;
  name: string;
  tamilName: string;
  tagline: string;
  tamilTagline?: string;
  altitude: string;
  distanceFromTown: string;
  entryFee: string;
  tamilEntryFee?: string;
  bestTime: string;
  tamilBestTime?: string;
  image: string;
  description: string;
  tamilDescription?: string;
  coordinates: { x: number; y: number }; // percentage coordinates for interactive map
  highlights: string[];
  tamilHighlights?: string[];
}

export interface StayAccommodation {
  id: string;
  name: string;
  tamilName?: string;
  type: 'tent' | 'hotel' | 'resort' | 'cottage' | 'homestay';
  category?: 'deluxe' | 'super-deluxe' | 'family' | 'lake-view' | 'cottage' | 'homestay' | 'private-pool';
  location: string;
  tamilLocation?: string;
  pricePerNight: number;
  rating: number;
  reviewsCount: number;
  image: string;
  amenities: string[];
  tamilAmenities?: string[];
  description: string;
  tamilDescription?: string;
  badge?: string;
  tamilBadge?: string;
  capacity?: string;
  tamilCapacity?: string;
  bedType?: string;
  tamilBedType?: string;
}

