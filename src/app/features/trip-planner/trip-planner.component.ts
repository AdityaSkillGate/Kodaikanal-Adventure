import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TranslationService } from '../../core/services/translation.service';

interface ItineraryDay {
  dayNumber: number;
  theme: string;
  schedule: {
    time: string;
    activity: string;
    description: string;
    foodStop?: string;
  }[];
}

@Component({
  selector: 'app-trip-planner',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './trip-planner.component.html',
  styleUrls: ['./trip-planner.component.scss']
})
export class TripPlannerComponent {
  translationService = inject(TranslationService);

  // Active Tool Tab: 'planner' | 'calculator' | 'compare'
  activeTool = signal<'planner' | 'calculator' | 'compare'>('planner');

  // AI Trip Planner State
  planDuration = signal<number>(2);
  travelCompanion = signal<'couple' | 'family' | 'friends' | 'solo'>('couple');
  travelPace = signal<'relaxed' | 'adventurous' | 'scenic'>('scenic');
  generatedItinerary = signal<ItineraryDay[]>([]);
  isGenerating = signal<boolean>(false);

  // Budget Calculator State
  calcAdults = signal<number>(2);
  calcChildren = signal<number>(0);
  calcDays = signal<number>(2);
  calcHotelType = signal<'tent' | 'budget' | 'resort' | 'luxury'>('resort');
  calcTaxiRequired = signal<boolean>(true);
  calcTaxiType = signal<'sedan' | 'suv' | 'tempo'>('sedan');
  includeTrek = signal<boolean>(false);
  includeCampfire = signal<boolean>(true);

  constructor() {
    this.generatePlan();
  }

  setTool(tool: 'planner' | 'calculator' | 'compare') {
    this.activeTool.set(tool);
  }

  generatePlan() {
    this.isGenerating.set(true);
    setTimeout(() => {
      const days = this.planDuration();
      const comp = this.travelCompanion();
      const plan: ItineraryDay[] = [];

      // Day 1
      plan.push({
        dayNumber: 1,
        theme: 'Arrival & Iconic Kodaikanal Highlights',
        schedule: [
          { time: '09:00 AM', activity: 'Scenic Upper Lake View & Silver Cascade', description: 'Fresh mountain air welcome with hot ginger cardamom tea.', foodStop: 'Hill Top Tea Stall' },
          { time: '11:00 AM', activity: 'Pillar Rocks & Devil\'s Kitchen (Guna Caves)', description: 'Explore towering 400ft granite monoliths before midday mist.' },
          { time: '01:30 PM', activity: 'Traditional Hill-Station Lunch Break', description: 'Authentic South Indian meals & hot biryani in Kodai Town.', foodStop: 'Astoria Veg / Muncheez Cafe' },
          { time: '03:30 PM', activity: 'Pine Forest Stroll & Photography', description: 'Sunlight filtering through tall Himalayan pines.' },
          { time: '05:00 PM', activity: 'Coaker\'s Walk & Kodai Lake Boating', description: comp === 'couple' ? 'Romantic Shikara boat ride during sunset.' : 'Paddle boating and cycling around the lake.' }
        ]
      });

      // Day 2
      if (days >= 2) {
        plan.push({
          dayNumber: 2,
          theme: comp === 'family' ? 'Scenic Village & Meadow Farms' : 'Wilderness Shola & Offbeat Terraces',
          schedule: [
            { time: '09:00 AM', activity: 'Poombarai 3,000-Yr Step Farms', description: 'Panoramic photos of green terrace valley and ancient Murugan temple.', foodStop: 'Passiflora Organic Cafe' },
            { time: '12:00 PM', activity: 'Mannavanur Sheep Farm & Eco Lake', description: 'European-style green pastures, coracle boating, and sheep meadows.' },
            { time: '03:00 PM', activity: 'Organic Garlic & Farm Walk', description: 'Purchase GI-tagged Kodaikanal hill garlic directly from local farmers.' },
            { time: '05:30 PM', activity: 'Vattakanal Golden Hour Sunset View', description: 'Watch the sun sink into purple cloud valleys from the cliff.' }
          ]
        });
      }

      // Day 3
      if (days >= 3) {
        plan.push({
          dayNumber: 3,
          theme: 'Protected Forest Shola & Berijam Reserve',
          schedule: [
            { time: '08:30 AM', activity: 'Silent Valley & Caps Fly Point', description: 'Official Forest Department E-Permit route into restricted woods.' },
            { time: '11:30 AM', activity: 'Berijam Lake Wilderness Walk', description: 'Pristine drinking water lake surrounded by dense acacia trees.' },
            { time: '03:00 PM', activity: 'Homemade Chocolate & Spices Shopping', description: 'Handcrafted chocolates, essential eucalyptus oils, and spices.', foodStop: 'Royal Tibet / Cloud Street' }
          ]
        });
      }

      // Day 4+
      if (days >= 4) {
        plan.push({
          dayNumber: 4,
          theme: 'Trek to Dolphin\'s Nose & Homeward Journey',
          schedule: [
            { time: '08:00 AM', activity: 'Dolphin\'s Nose Cliff Ridge Trek', description: 'Trek to the flat rock projection over the 6,600ft deep abyss.' },
            { time: '12:00 PM', activity: 'Vattakanal Cascades Dip & Relax', description: 'Chilled mountain stream flowing over granite boulders.' },
            { time: '03:30 PM', activity: 'Souvenir Pickups & Station Drop', description: 'Comfortable private cab transfer to Kodai Road or Madurai.' }
          ]
        });
      }

      this.generatedItinerary.set(plan);
      this.isGenerating.set(false);
    }, 300);
  }

  // Budget Calculator Computed Values
  get estimatedBudget() {
    const adults = this.calcAdults();
    const children = this.calcChildren();
    const days = this.calcDays();
    const nights = Math.max(1, days - 1);

    // Stay cost
    let perNightRoom = 2500;
    if (this.calcHotelType() === 'tent') perNightRoom = 1699 * adults;
    else if (this.calcHotelType() === 'budget') perNightRoom = 1800;
    else if (this.calcHotelType() === 'resort') perNightRoom = 3800;
    else if (this.calcHotelType() === 'luxury') perNightRoom = 6500;

    const roomsCount = this.calcHotelType() === 'tent' ? 1 : Math.ceil(adults / 2);
    const stayTotal = this.calcHotelType() === 'tent' ? perNightRoom * nights : perNightRoom * roomsCount * nights;

    // Taxi cost
    let cabPerDay = 0;
    if (this.calcTaxiRequired()) {
      if (this.calcTaxiType() === 'sedan') cabPerDay = 2400;
      else if (this.calcTaxiType() === 'suv') cabPerDay = 3200;
      else if (this.calcTaxiType() === 'tempo') cabPerDay = 4900;
    }
    const cabTotal = cabPerDay * days;

    // Activity cost
    let activityTotal = 0;
    if (this.includeTrek()) activityTotal += 1200 * adults;
    if (this.includeCampfire()) activityTotal += 800;

    // Food estimate
    const foodEstimate = (adults * 600 + children * 300) * days;

    const grandTotal = stayTotal + cabTotal + activityTotal + foodEstimate;

    return {
      stayTotal,
      cabTotal,
      activityTotal,
      foodEstimate,
      grandTotal,
      perPerson: Math.round(grandTotal / (adults + (children * 0.5)))
    };
  }

  shareBudgetOnWhatsApp() {
    const b = this.estimatedBudget;
    const msg = `Hi Kodai Adventure Tours, I used your Budget Calculator:%0A- Adults: ${this.calcAdults()}, Children: ${this.calcChildren()}%0A- Days: ${this.calcDays()}%0A- Stay: ${this.calcHotelType()}%0A- Cab: ${this.calcTaxiRequired() ? this.calcTaxiType() : 'No Cab'}%0A- Estimated Total: ₹${b.grandTotal}%0APlease send formal quote and package options.`;
    window.open(`https://wa.me/919488212345?text=${msg}`, '_blank');
  }
}
