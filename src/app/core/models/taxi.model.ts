export interface VehicleTariffRow {
  vehicle: string;
  headerLabel?: string;
  tamilVehicle: string;
  seats: string;
  seasonPrice: number;
  offSeasonPrice: number;
  category: 'Hatchback' | 'Sedan' | 'SUV' | 'Tempo' | 'Mini Bus';
}

export interface TaxiTariff {
  id: string;
  title: string;
  clientHeading?: string;
  tamilTitle: string;
  slug: string;
  badge?: string;
  popular?: boolean;
  description: string;
  tamilDescription: string;
  coveredPoints: string[];
  duration: string;
  distanceKm: string;
  timing: string;
  vehicles: VehicleTariffRow[];

  // Backward compatibility fields
  routeName: string;
  tamilRouteName: string;
  sedanRate: number;
  suvRate: number;
  tempoRate: number;
}

export interface PickupDropVehicleRate {
  vehicle: string;
  headerLabel: string;
  tamilVehicle?: string;
  acPrice: number;
  nonAcPrice: number;
  category?: 'Hatchback' | 'Sedan' | 'SUV' | 'Tempo' | 'Mini Bus';
  seats?: string;
}


export interface PickupDropTariff {
  id: string;
  subheading: string;
  tamilSubheading?: string;
  fromLocation: string;
  tamilFromLocation: string;
  toLocation: string;
  tamilToLocation?: string;
  distanceKm: string;
  approxDuration: string;
  vehicles: PickupDropVehicleRate[];

  // Backward compatibility fields
  sedanRate: number;
  suvRate: number;
  tempoRate: number;
}

export interface DayRentalTariff {
  vehicle: string;
  headerLabel: string;
  tamilVehicle?: string;
  rate: number;
  seats: number;
  allowedKmPerDay: number;
  extraKmRate: number;
  driverBataPerDay: number;
  category: 'Hatchback' | 'Sedan' | 'SUV' | 'Tempo' | 'Mini Bus';
  image: string;
  popular?: boolean;

  // Backward compatibility fields
  packageType?: string;
  hours?: number;
  distanceKm?: number;
  sedanRate?: number;
  suvRate?: number;
  tempoRate?: number;
}

export interface BusTimetableItem {
  destination: string;
  departureTime: string;
  category?: string;
  tag?: string;
}

