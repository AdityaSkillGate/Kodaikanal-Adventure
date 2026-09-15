import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { TaxiService } from '../../core/services/taxi.service';
import { TranslationService } from '../../core/services/translation.service';
import { TaxiTariff, VehicleTariffRow, PickupDropTariff, PickupDropVehicleRate, DayRentalTariff, BusTimetableItem } from '../../core/models/taxi.model';

@Component({
  selector: 'app-car-taxi',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './car-taxi.component.html',
  styleUrls: ['./car-taxi.component.scss']
})
export class CarTaxiComponent implements OnInit {
  taxiService = inject(TaxiService);
  translationService = inject(TranslationService);
  route = inject(ActivatedRoute);
  router = inject(Router);

  activeTab = signal<'sightseeing' | 'pickup' | 'rental' | 'bus'>('sightseeing');
  selectedSeason = signal<'season' | 'off-season'>('season');
  activeCircuitFilter = signal<string>('all');
  selectedModalImage = signal<string | null>(null);
  viewMode = signal<'cards' | 'table'>('cards');

  // Pickup & Drop filter signals
  activePickupRouteFilter = signal<string>('all');
  pickupAcFilter = signal<'ac' | 'non-ac'>('ac');

  // Day Rental filter signals
  activeRentalCategoryFilter = signal<string>('all');

  // Computed list of filtered tours
  displayedSightseeingTours = computed(() => {
    const list = this.taxiService.sightseeingTariffs();
    const filter = this.activeCircuitFilter();
    if (filter === 'all') return list;
    return list.filter(t => t.id === filter);
  });

  // Computed list of filtered pickup & drop routes
  displayedPickupRoutes = computed(() => {
    const list = this.taxiService.pickupDropTariffs();
    const filter = this.activePickupRouteFilter();
    if (filter === 'all') return list;
    return list.filter(r => r.id === filter);
  });

  // Computed list of filtered day rentals
  displayedDayRentals = computed(() => {
    const list = this.taxiService.dayRentals();
    const filter = this.activeRentalCategoryFilter();
    if (filter === 'all') return list;
    if (filter === 'sedan-hatch') return list.filter(r => r.category === 'Hatchback' || r.category === 'Sedan');
    if (filter === 'suv') return list.filter(r => r.category === 'SUV');
    if (filter === 'group') return list.filter(r => r.category === 'Tempo' || r.category === 'Mini Bus');
    return list;
  });

  setRentalCategoryFilter(cat: string) {
    this.activeRentalCategoryFilter.set(cat);
  }

  setPickupRouteFilter(routeId: string) {
    this.activePickupRouteFilter.set(routeId);
  }

  setPickupAc(mode: 'ac' | 'non-ac') {
    this.pickupAcFilter.set(mode);
  }

  setViewMode(mode: 'cards' | 'table') {
    this.viewMode.set(mode);
  }

  getVehicleIcon(category: string): string {
    switch (category) {
      case 'Hatchback': return '🚗';
      case 'Sedan': return '🚘';
      case 'SUV': return '🚙';
      case 'Tempo': return '🚐';
      case 'Mini Bus': return '🚌';
      default: return '🚗';
    }
  }

  getVehicleBadge(vehicleName: string): { label: string; class: string } {
    const v = vehicleName.toLowerCase();
    if (v.includes('innova')) return { label: '👑 FAMILY FAVORITE', class: 'badge-innova' };
    if (v.includes('etios') || v.includes('swift')) return { label: '⭐ MOST POPULAR', class: 'badge-popular' };
    if (v.includes('indica')) return { label: '💰 BEST BUDGET', class: 'badge-budget' };
    if (v.includes('tavera')) return { label: '🏔️ HILL SPECIAL', class: 'badge-tavera' };
    if (v.includes('tempo')) return { label: '👥 GROUP TOURS', class: 'badge-tempo' };
    if (v.includes('bus')) return { label: '🚌 BIG GROUPS', class: 'badge-bus' };
    return { label: '✨ VERIFIED CAB', class: 'badge-default' };
  }

  getStartingPrice(tour: TaxiTariff): number {
    const isSeason = this.selectedSeason() === 'season';
    const prices = tour.vehicles.map(v => isSeason ? v.seasonPrice : v.offSeasonPrice);
    return Math.min(...prices);
  }

  // Bus booking form model
  busEnquiry = {
    name: '',
    phone: '',
    fromCity: 'Chennai',
    toCity: 'Kodaikanal',
    travelDate: '',
    passengers: 2,
    busType: 'AC Sleeper Multi-Axle'
  };

  busSubmitted = signal<boolean>(false);

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['tab']) {
        const t = params['tab'];
        if (['sightseeing', 'pickup', 'rental', 'bus'].includes(t)) {
          this.activeTab.set(t as any);
        }
      }
      if (params['circuit']) {
        this.activeCircuitFilter.set(params['circuit']);
      }
    });
  }

  setTab(tab: 'sightseeing' | 'pickup' | 'rental' | 'bus') {
    this.activeTab.set(tab);
  }

  setSeason(season: 'season' | 'off-season') {
    this.selectedSeason.set(season);
  }

  setCircuitFilter(circuitId: string) {
    this.activeCircuitFilter.set(circuitId);
  }

  openImage(src: string) {
    this.selectedModalImage.set(src);
  }

  closeImage() {
    this.selectedModalImage.set(null);
  }

  bookTour(tour: TaxiTariff, vehicle?: VehicleTariffRow) {
    this.bookViaWhatsApp(tour, vehicle);
  }

  bookViaWhatsApp(tour: TaxiTariff, vehicle?: VehicleTariffRow) {
    const isTamil = this.translationService.isTamil();
    const seasonName = this.selectedSeason() === 'season' ? (isTamil ? 'சீசன் காலம் (Peak Season)' : 'Peak Season') : (isTamil ? 'ஆஃப்-சீசன் (Off Season)' : 'Off Season');
    const tourTitle = isTamil && tour.tamilTitle ? tour.tamilTitle : tour.title;

    let msg = `*KODAIKANAL TAXI SIGHTSEEING BOOKING*%0A`;
    msg += `---------------------------------------%0A`;
    msg += `*Circuit:* ${encodeURIComponent(tourTitle)}%0A`;
    msg += `*Timing:* ${encodeURIComponent(tour.timing)}%0A`;
    msg += `*Attractions:* ${tour.coveredPoints.length} Spots Covered%0A`;

    if (vehicle) {
      const price = this.selectedSeason() === 'season' ? vehicle.seasonPrice : vehicle.offSeasonPrice;
      const vehName = isTamil && vehicle.tamilVehicle ? vehicle.tamilVehicle : vehicle.vehicle;
      msg += `---------------------------------------%0A`;
      msg += `*Selected Cab:* ${encodeURIComponent(vehName)} (${vehicle.seats})%0A`;
      msg += `*Tariff Quote:* ₹${price}/- (${encodeURIComponent(seasonName)})%0A`;
      msg += `*Includes:* Sanitized Cab, Fuel, Tolls, Forest Parking & Hill Chauffeur%0A`;
    } else {
      msg += `---------------------------------------%0A`;
      msg += `*Car Price List for this Circuit:*%0A`;
      tour.vehicles.forEach(v => {
        const p = this.selectedSeason() === 'season' ? v.seasonPrice : v.offSeasonPrice;
        msg += `• ${encodeURIComponent(v.vehicle)} (${v.seats}): ₹${p}/-%0A`;
      });
    }

    msg += `---------------------------------------%0A`;
    msg += `Hello, I would like to book this taxi service. Please confirm driver assignment and availability.`;
    window.open(`https://wa.me/919786443258?text=${msg}`, '_blank');
  }

  bookPickup(route: PickupDropTariff, vehicle?: PickupDropVehicleRate, isAc: boolean = true) {
    this.bookPickupViaWhatsApp(route, vehicle, isAc);
  }

  bookPickupViaWhatsApp(route: PickupDropTariff, vehicle?: PickupDropVehicleRate, isAc: boolean = true) {
    const isTamil = this.translationService.isTamil();
    const acLabel = isAc ? 'AC' : 'Non-AC';
    const from = isTamil && route.tamilFromLocation ? route.tamilFromLocation : route.fromLocation;
    const to = isTamil && route.tamilToLocation ? route.tamilToLocation : route.toLocation;

    let msg = `*KODAIKANAL PICKUP & DROP TAXI BOOKING*%0A`;
    msg += `---------------------------------------%0A`;
    msg += `*Route:* ${encodeURIComponent(from)} ➔ ${encodeURIComponent(to)}%0A`;
    msg += `*Distance & Time:* ${route.distanceKm}, ${route.approxDuration}%0A`;

    if (vehicle) {
      const price = isAc ? vehicle.acPrice : vehicle.nonAcPrice;
      const vehName = isTamil && vehicle.tamilVehicle ? vehicle.tamilVehicle : vehicle.vehicle;
      msg += `---------------------------------------%0A`;
      msg += `*Vehicle:* ${encodeURIComponent(vehName)} (${acLabel})%0A`;
      msg += `*Fixed Rate Quote:* ₹${price}/-%0A`;
      msg += `*Includes:* Doorstep Pickup, Tolls, Ghat Road Driver Bata%0A`;
    } else {
      msg += `---------------------------------------%0A`;
      msg += `*Vehicle Rates on this Route:*%0A`;
      route.vehicles.forEach(v => {
        msg += `• ${encodeURIComponent(v.vehicle)}: ₹${v.acPrice}/- (AC) | ₹${v.nonAcPrice}/- (Non-AC)%0A`;
      });
    }

    msg += `---------------------------------------%0A`;
    msg += `Please confirm cab availability for my pickup time and date.`;
    window.open(`https://wa.me/919786443258?text=${msg}`, '_blank');
  }

  bookDayRental(rental: DayRentalTariff) {
    this.bookDayRentalViaWhatsApp(rental);
  }

  bookDayRentalViaWhatsApp(rental: DayRentalTariff) {
    const isTamil = this.translationService.isTamil();
    const vehName = isTamil && rental.tamilVehicle ? rental.tamilVehicle : rental.vehicle;

    let msg = `*KODAIKANAL HOURLY / DAY CAB RENTAL BOOKING*%0A`;
    msg += `---------------------------------------%0A`;
    msg += `*Vehicle:* ${encodeURIComponent(vehName)} (${rental.seats} Seater)%0A`;
    msg += `*Daily Base Tariff:* ₹${rental.rate}/-%0A`;
    msg += `*Allowed Kilometers:* ${rental.allowedKmPerDay} KM / Day%0A`;
    msg += `*Extra KM Charge:* ₹${rental.extraKmRate}/km%0A`;
    msg += `*Driver Bata:* ₹${rental.driverBataPerDay}/day%0A`;
    msg += `---------------------------------------%0A`;
    msg += `Hello, I would like to reserve this rental cab. Please confirm booking details.`;
    window.open(`https://wa.me/919786443258?text=${msg}`, '_blank');
  }

  inquireBus(item?: BusTimetableItem) {
    let msg = `*KODAIKANAL BUS TICKET BOOKING ENQUIRY*%0A`;
    if (item) {
      msg += `- *Destination:* ${encodeURIComponent(item.destination)}%0A`;
      msg += `- *Departure Time:* ${encodeURIComponent(item.departureTime)}%0A`;
    }
    msg += `Please provide seat availability, ticket rates, and boarding point details.`;
    window.open(`https://wa.me/919786443258?text=${msg}`, '_blank');
  }

  handleBusBooking() {
    if (!this.busEnquiry.name || !this.busEnquiry.phone) return;
    this.busSubmitted.set(true);
    const msg = `Hi Kodai Adventure Tours, I want to book bus tickets:%0A- Name: ${encodeURIComponent(this.busEnquiry.name)}%0A- Phone: ${encodeURIComponent(this.busEnquiry.phone)}%0A- Route: ${encodeURIComponent(this.busEnquiry.fromCity)} to ${encodeURIComponent(this.busEnquiry.toCity)}%0A- Date: ${encodeURIComponent(this.busEnquiry.travelDate)}%0A- Passengers: ${this.busEnquiry.passengers}%0A- Bus Type: ${encodeURIComponent(this.busEnquiry.busType)}`;
    window.open(`https://wa.me/919786443258?text=${msg}`, '_blank');
  }
}
