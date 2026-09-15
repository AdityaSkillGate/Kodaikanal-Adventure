export interface BookingRequest {
  serviceType: 'tour' | 'adventure' | 'taxi' | 'tent' | 'hotel';
  serviceTitle: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  travelDate: string;
  adultsCount: number;
  childrenCount: number;
  vehicleType?: string;
  pickupLocation?: string;
  specialRequests?: string;
  estimatedPrice?: number;
}

export interface BudgetCalculation {
  adults: number;
  children: number;
  days: number;
  hotelType: 'tent' | 'budget' | 'resort' | 'luxury';
  taxiRequired: boolean;
  taxiType?: 'sedan' | 'suv' | 'tempo';
  activities: string[];
  totalEstimate: number;
  breakdown: {
    stayCost: number;
    cabCost: number;
    activityCost: number;
    foodEstimate: number;
  };
}
