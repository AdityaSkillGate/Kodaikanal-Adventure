import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TaxiService } from '../../core/services/taxi.service';
import { TranslationService } from '../../core/services/translation.service';

export interface TaxiActionItem {
  id: string;
  badge: string;
  tamilBadge: string;
  icon: string;
  title: string;
  tamilTitle: string;
  tab: string;
  route: string;
  queryParams?: { [key: string]: string };
  actionText: string;
  tamilActionText: string;
  highlight?: boolean;
}

export interface TaxiServiceCard {
  id: string;
  tag: string;
  tamilTag: string;
  title: string;
  tamilTitle: string;
  icon: string;
  desc: string;
  tamilDesc: string;
  priceNote: string;
  tamilPriceNote: string;
  features: string[];
  tamilFeatures: string[];
  route: string;
  queryParams: { [key: string]: string };
}

export interface CabModelItem {
  id: string;
  name: string;
  tamilName: string;
  type: string;
  tamilType: string;
  seats: string;
  tamilSeats: string;
  image: string;
  tag: string;
  tamilTag: string;
  rates: {
    route: string;
    tamilRoute: string;
    price: string;
  }[];
}


@Component({
  selector: 'app-taxi-booking',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './taxi-booking.component.html',
  styleUrls: ['./taxi-booking.component.scss']
})
export class TaxiBookingComponent {
  taxiService = inject(TaxiService);
  translationService = inject(TranslationService);

  copiedText = signal<string | null>(null);

  // Exact 5 Action Buttons from Image 2
  taxiActionList: TaxiActionItem[] = [
    {
      id: 'sightseeing',
      badge: 'TARIFF',
      tamilBadge: 'கட்டணம்',
      icon: '🚖',
      title: 'Sightseeing Cab Tariffs',
      tamilTitle: 'சுற்றுலா டாக்சி கட்டணங்கள்',
      tab: 'sightseeing',
      route: '/car-taxi',
      queryParams: { tab: 'sightseeing' },
      actionText: 'View Rates →',
      tamilActionText: 'கட்டணம் பார்க்க →'
    },
    {
      id: 'pickup',
      badge: 'TRANSFER',
      tamilBadge: 'பிக்கப் & டிராப்',
      icon: '🚉',
      title: 'Pickup & Drop Fixed Rates',
      tamilTitle: 'ரயில் & விமான நிலைய பிக்கப் கட்டணங்கள்',
      tab: 'pickup',
      route: '/car-taxi',
      queryParams: { tab: 'pickup' },
      actionText: 'View Rates →',
      tamilActionText: 'கட்டணம் பார்க்க →'
    },
    {
      id: 'rental',
      badge: 'RENTAL',
      tamilBadge: 'வாடகை',
      icon: '⏱',
      title: 'Hourly Day Rentals',
      tamilTitle: 'மணிநேர / ஒரு நாள் வாடகை கார்கள்',
      tab: 'rental',
      route: '/car-taxi',
      queryParams: { tab: 'rental' },
      actionText: 'View Rates →',
      tamilActionText: 'கட்டணம் பார்க்க →'
    },
    {
      id: 'bus',
      badge: 'BUS TICKETS',
      tamilBadge: 'பஸ் டிக்கெட்',
      icon: '🚌',
      title: 'Kodaikanal Bus Timetable',
      tamilTitle: 'கொடைக்கானல் பஸ் நேரம் & முன்பதிவு',
      tab: 'bus',
      route: '/car-taxi',
      queryParams: { tab: 'bus' },
      actionText: 'View Timetable →',
      tamilActionText: 'நேரம் பார்க்க →'
    },
    {
      id: 'packages',
      badge: 'HOLIDAY PACKAGES',
      tamilBadge: 'டூர் பேக்கேஜ்',
      icon: '🏕️',
      title: 'Book Tour Packages',
      tamilTitle: 'சுற்றுலா தொகுப்புகள் முன்பதிவு',
      tab: 'tours',
      route: '/tours',
      actionText: 'Book Tours →',
      tamilActionText: 'டூர் முன்பதிவு →',
      highlight: true
    }
  ];

  // 4 Detailed Feature Cards from Car/Taxi Service
  taxiServiceCards: TaxiServiceCard[] = [
    {
      id: 'sightseeing',
      tag: 'LOCAL TOURS',
      tamilTag: 'உள்ளூர் உலா',
      title: 'Sightseeing Cab Tariffs',
      tamilTitle: 'சுற்றுலா டாக்சி கட்டணங்கள்',
      icon: '🚖',
      desc: 'Fixed upfront prices for 7-Points, 12-Points Local, Poombarai Village, and Berijam Eco Circuits with mountain chauffeurs.',
      tamilDesc: '7 இடங்கள், 12 இடங்கள் உள்ளூர் உலா, பூம்பாறை கிராமம் மற்றும் பெரிஜம் காட்டு உலாவுக்கு வெளிப்படையான கட்டணங்கள்.',
      priceNote: 'Starting from ₹1,200 (Sedan) / ₹1,800 (Innova)',
      tamilPriceNote: 'தொடக்கக் கட்டணம் ₹1,200 (செடான்) / ₹1,800 (இன்னோவா)',
      features: [
        '12-Points Full Day Sightseeing',
        'Forest Tour & Berijam Lake Safari',
        'Poombarai Village & Step Farms',
        'Park & Botanical Gardens Circuit'
      ],
      tamilFeatures: [
        '12 இடங்கள் முழு நாள் சுற்றுலா',
        'காட்டு உலா & பெரிஜம் ஏரி சவாரி',
        'பூம்பாறை கிராமம் & படிமுறை நிலங்கள்',
        'பூங்காக்கள் & தாவரவியல் உலா'
      ],
      route: '/car-taxi',
      queryParams: { tab: 'sightseeing' }
    },
    {
      id: 'pickup',
      tag: 'STATION & AIRPORT',
      tamilTag: 'ரயில் & ஏர்போர்ட்',
      title: 'Pickup & Drop Fixed Transfers',
      tamilTitle: 'ரயில் & விமான நிலைய பிக்கப் & டிராப்',
      icon: '🚉',
      desc: 'Comfortable doorstep pickup from Kodai Road Station, Madurai Airport, Coimbatore, Dindigul, and Palani.',
      tamilDesc: 'கொடை ரோடு, மதுரை விமான நிலையம், கோவை, திண்டுக்கல் மற்றும் பழனியில் இருந்து 24/7 பிக்கப் & டிராப் சேவை.',
      priceNote: 'Kodai Road: ₹2,000 | Madurai: ₹2,800 | CBE: ₹4,200',
      tamilPriceNote: 'கொடை ரோடு: ₹2,000 | மதுரை: ₹2,800 | கோவை: ₹4,200',
      features: [
        'Kodai Road Railway Station (80 KM)',
        'Madurai Junction & Airport (120 KM)',
        'Coimbatore Airport & Junction (175 KM)',
        'Dindigul & Palani Temple Hubs'
      ],
      tamilFeatures: [
        'கொடை ரோடு ரயில் நிலையம் (80 கி.மீ)',
        'மதுரை சந்திப்பு & விமான நிலையம் (120 கி.மீ)',
        'கோயம்புத்தூர் விமான நிலையம் (175 கி.மீ)',
        'திண்டுக்கல் & பழனி கோவில் பகுதிகள்'
      ],
      route: '/car-taxi',
      queryParams: { tab: 'pickup' }
    },
    {
      id: 'rental',
      tag: 'HOURLY & DAY HIRE',
      tamilTag: 'மணிநேர வாடகை',
      title: 'Hourly Day Rental Packages',
      tamilTitle: 'மணிநேர / ஒரு நாள் வாடகை கார்கள்',
      icon: '⏱',
      desc: 'Flexible 4-Hour, 8-Hour, and 12-Hour rental plans for customized personal travel, shopping, and scenic explorations.',
      tamilDesc: 'தனிப்பட்ட பயணங்கள், ஷாப்பிங் மற்றும் உங்கள் விருப்பப்படி சுற்றிப்பார்க்க 4 மணி, 8 மணி & 12 மணி நேர வாடகை கார்கள்.',
      priceNote: '4-Hr / 40 KM: ₹1,400 | 8-Hr / 80 KM: ₹2,400',
      tamilPriceNote: '4 மணி / 40 கி.மீ: ₹1,400 | 8 மணி / 80 கி.மீ: ₹2,400',
      features: [
        '4 Hours / 40 KM Half Day Package',
        '8 Hours / 80 KM Full Day Package',
        '12 Hours / 120 KM Extended Package',
        'Dzire, Etios, Innova & Tempo Travellers'
      ],
      tamilFeatures: [
        '4 மணி / 40 கி.மீ அரை நாள் தொகுப்பு',
        '8 மணி / 80 கி.மீ முழு நாள் தொகுப்பு',
        '12 மணி / 120 கி.மீ நீண்ட நாள் தொகுப்பு',
        'டிசையர், எட்டியோஸ், இன்னோவா & டெம்போ'
      ],
      route: '/car-taxi',
      queryParams: { tab: 'rental' }
    },
    {
      id: 'bus',
      tag: 'BUS TIMETABLE',
      tamilTag: 'பஸ் அட்டவணை',
      title: 'Kodaikanal Bus Ticket Booking',
      tamilTitle: 'கொடைக்கானல் பஸ் அட்டவணை & முன்பதிவு',
      icon: '🚌',
      desc: 'Direct AC Sleeper, Semi-Sleeper & Volvo Coach timetables connecting Kodaikanal with major Tamil Nadu & Karnataka cities.',
      tamilDesc: 'சென்னை, பெங்களூர், கோவை, மதுரை, திருச்சி உள்ளிட்ட நகரங்களுக்கு நேரடி ஏசி ஸ்லீப்பர் & வோல்வோ பஸ் முன்பதிவு.',
      priceNote: 'Fares starting from ₹450 (Semi-Sleeper) / ₹850 (AC Sleeper)',
      tamilPriceNote: 'கட்டணம் ₹450 (செமி ஸ்லீப்பர்) / ₹850 (ஏசி ஸ்லீப்பர்)',
      features: [
        'Chennai & Bangalore Daily Volvo',
        'Coimbatore, Trichy & Madurai Services',
        'Palani & Dindigul Connecting Coaches',
        'Direct Seat Confirmation Desk'
      ],
      tamilFeatures: [
        'சென்னை & பெங்களூர் தினசரி வோல்வோ',
        'கோவை, திருச்சி & மதுரை பஸ் சேவைகள்',
        'பழனி & திண்டுக்கல் இணைப்பு பேருந்துகள்',
        'நேரடி இருக்கை முன்பதிவு உதவி மையம்'
      ],
      route: '/car-taxi',
      queryParams: { tab: 'bus' }
    }
  ];

  whyChooseUs = [
    {
      icon: '🛡️',
      title: 'Comfortable & Clean Cabs',
      tamilTitle: 'சொகுசு & தூய்மையான கார்கள்',
      desc: 'Sanitized vehicles before every trip with pristine interiors and comfortable seats.',
      tamilDesc: 'ஒவ்வொரு பயணத்திற்கும் முன் நன்கு சுத்தம் செய்யப்பட்டு கிருமிநாசினி தெளிக்கப்பட்ட வாகனங்கள்.'
    },
    {
      icon: '👨‍✈️',
      title: 'Experienced Mountain Drivers',
      tamilTitle: 'அனுபவம் வாய்ந்த மலை ஓட்டுநர்கள்',
      desc: 'Expert chauffeurs trained in steep hairpin ghat roads and local mountain heritage.',
      tamilDesc: 'செங்குத்தான மலைப்பாதைகள் மற்றும் கொண்டை ஊசி வளைவுகளில் 10+ வருட அனுபவம் உள்ள ஓட்டுநர்கள்.'
    },
    {
      icon: '💰',
      title: 'Affordable & Transparent Billing',
      tamilTitle: 'மறைமுக கட்டணம் இல்லா நேர்மை',
      desc: 'Fixed upfront tariffs inclusive of fuel, tolls, parking, and driver allowance.',
      tamilDesc: 'எரிபொருள், சுங்கக் கட்டணம் மற்றும் பார்க்கிங் உள்ளிட்ட வெளிப்படையான கட்டண நிர்ணயம்.'
    },
    {
      icon: '⏱️',
      title: 'Flexible Pickup & 24/7 Availability',
      tamilTitle: '24/7 எந்நேரமும் பிக்கப் & டிராப்',
      desc: 'Doorstep pickup from hotels, railway stations, and bus stands anytime day or night.',
      tamilDesc: 'ஹோட்டல், ரயில் நிலையம் மற்றும் விமான நிலையத்திலிருந்து எந்நேரமும் வாசற்படி பிக்கப் வசதி.'
    }
  ];

  popularCabs: CabModelItem[] = [
    {
      id: 'sedan',
      name: 'Swift Dzire / Toyota Etios',
      tamilName: 'ஸ்விப்ட் டிசையர் / டொயோட்டா எட்டியோஸ்',
      type: 'Sedan (AC & Sanitized)',
      tamilType: 'செடான் (ஏசி & சொகுசு)',
      seats: '4+1 Passengers',
      tamilSeats: '4+1 பயணிகள்',
      image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80',
      tag: 'BEST FOR SMALL FAMILIES',
      tamilTag: 'குடும்பங்களுக்கு ஏற்றது',
      rates: [
        { route: 'Local 7-Points Sightseeing', tamilRoute: '7 இடங்கள் உள்ளூர் சுற்றுலா', price: '₹1,200 (Off) | ₹1,400 (Season)' },
        { route: 'Full Day 12-Points Sightseeing', tamilRoute: '12 இடங்கள் முழு நாள் சுற்றுலா', price: '₹2,000 (Off) | ₹2,400 (Season)' },
        { route: 'Poombarai & Mannavanur Village', tamilRoute: 'பூம்பாறை & மன்னவனூர் கிராமம்', price: '₹1,800 (Off) | ₹2,200 (Season)' },
        { route: 'Kodai Road Station Pickup/Drop', tamilRoute: 'கொடை ரோடு ரயில் பிக்கப்/டிராப்', price: '₹2,000 (Non-AC) | ₹2,200 (AC)' },
        { route: 'Madurai Airport / Junction', tamilRoute: 'மதுரை விமான நிலையம் / சந்திப்பு', price: '₹2,800 (Non-AC) | ₹3,000 (AC)' },
        { route: 'Coimbatore Airport / City', tamilRoute: 'கோயம்புத்தூர் விமான நிலையம்', price: '₹4,200 (Non-AC) | ₹4,500 (AC)' }
      ]
    },
    {
      id: 'innova',
      name: 'Toyota Innova / Crysta',
      tamilName: 'டொயோட்டா இன்னோவா / கிரிஸ்டா',
      type: 'Premium SUV (Spacious & AC)',
      tamilType: 'பிரீமியம் எஸ்யூவி (ஏசி & சொகுசு)',
      seats: '7+1 Passengers',
      tamilSeats: '7+1 பயணிகள்',
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80',
      tag: 'FAMILY & HILL SPECIAL',
      tamilTag: 'ஹில் ஸ்பெஷல் சொகுசு',
      rates: [
        { route: 'Local 7-Points Sightseeing', tamilRoute: '7 இடங்கள் உள்ளூர் சுற்றுலா', price: '₹1,800 (Off) | ₹2,000 (Season)' },
        { route: 'Full Day 12-Points Sightseeing', tamilRoute: '12 இடங்கள் முழு நாள் சுற்றுலா', price: '₹2,600 (Off) | ₹3,000 (Season)' },
        { route: 'Poombarai & Mannavanur Village', tamilRoute: 'பூம்பாறை & மன்னவனூர் கிராமம்', price: '₹2,400 (Off) | ₹2,800 (Season)' },
        { route: 'Kodai Road Station Pickup/Drop', tamilRoute: 'கொடை ரோடு ரயில் பிக்கப்/டிராப்', price: '₹2,800 (Non-AC) | ₹3,000 (AC)' },
        { route: 'Madurai Airport / Junction', tamilRoute: 'மதுரை விமான நிலையம் / சந்திப்பு', price: '₹3,800 (Non-AC) | ₹4,000 (AC)' },
        { route: 'Coimbatore Airport / City', tamilRoute: 'கோயம்புத்தூர் விமான நிலையம்', price: '₹5,500 (Non-AC) | ₹5,800 (AC)' }
      ]
    },
    {
      id: 'tempo',
      name: 'Force Tempo Traveller',
      tamilName: 'ஃபோர்ஸ் டெம்போ டிராவலர்',
      type: 'Group Coach (Pushback Seats)',
      tamilType: 'குழு சுற்றுலா சொகுசு வாகனம்',
      seats: '12-14 Passengers',
      tamilSeats: '12-14 பயணிகள்',
      image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=600&q=80',
      tag: 'BIG GROUPS & FRIENDS',
      tamilTag: 'குழு & நண்பர்கள் சுற்றுலா',
      rates: [
        { route: 'Full Day 12-Points Sightseeing', tamilRoute: '12 இடங்கள் முழு நாள் சுற்றுலா', price: '₹3,000 (Off) | ₹4,000 (Season)' },
        { route: 'Poombarai Village Circuit', tamilRoute: 'பூம்பாறை கிராம சுற்றுலா', price: '₹3,500 (Off) | ₹4,500 (Season)' },
        { route: 'Berijam Lake Forest Circuit', tamilRoute: 'பெரிஜம் காட்டு உலா', price: '₹3,500 (Off) | ₹4,500 (Season)' },
        { route: 'Kodai Road Station Pickup/Drop', tamilRoute: 'கொடை ரோடு ரயில் பிக்கப்/டிராப்', price: '₹4,000 (Non-AC) | ₹4,500 (AC)' },
        { route: 'Madurai Airport / Junction', tamilRoute: 'மதுரை விமான நிலையம் / சந்திப்பு', price: '₹5,500 (Non-AC) | ₹6,000 (AC)' },
        { route: 'Dindigul / Palani Transfer', tamilRoute: 'திண்டுக்கல் / பழனி பிக்கப்/டிராப்', price: '₹4,200 (Non-AC) | ₹4,800 (AC)' }
      ]
    },
    {
      id: 'hatchback',
      name: 'Tata Indica / Maruti Swift',
      tamilName: 'டாடா இண்டிகா / மாருதி ஸ்விப்ட்',
      type: 'Economy Hatchback',
      tamilType: 'சிக்கன ஹேட்ச்பேக் கார்',
      seats: '4+1 Passengers',
      tamilSeats: '4+1 பயணிகள்',
      image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=600&q=80',
      tag: 'BUDGET FRIENDLY',
      tamilTag: 'குறைந்த பட்ஜெட்',
      rates: [
        { route: 'Local 7-Points Sightseeing', tamilRoute: '7 இடங்கள் உள்ளூர் சுற்றுலா', price: '₹1,100 (Off) | ₹1,300 (Season)' },
        { route: 'Full Day 12-Points Sightseeing', tamilRoute: '12 இடங்கள் முழு நாள் சுற்றுலா', price: '₹1,800 (Off) | ₹2,200 (Season)' },
        { route: 'Poombarai Village Tour', tamilRoute: 'பூம்பாறை கிராம சுற்றுலா', price: '₹1,600 (Off) | ₹2,000 (Season)' },
        { route: 'Kodai Road Station Pickup/Drop', tamilRoute: 'கொடை ரோடு ரயில் பிக்கப்/டிராப்', price: '₹1,800 (Non-AC) | ₹2,000 (AC)' },
        { route: 'Madurai Station Transfer', tamilRoute: 'மதுரை ரயில் நிலையம் பிக்கப்/டிராப்', price: '₹2,500 (Non-AC) | ₹2,800 (AC)' },
        { route: 'Dindigul Station Transfer', tamilRoute: 'திண்டுக்கல் ரயில் நிலையம்', price: '₹2,000 (Non-AC) | ₹2,200 (AC)' }
      ]
    }
  ];

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  bookServiceWhatsApp(card: TaxiServiceCard) {
    const isTamil = this.translationService.isTamil();
    const title = isTamil ? card.tamilTitle : card.title;
    const price = isTamil ? card.tamilPriceNote : card.priceNote;

    let msg = `*KODAIKANAL TAXI SERVICE INQUIRY & BOOKING*%0A`;
    msg += `---------------------------------------%0A`;
    msg += `*Service:* ${encodeURIComponent(title)}%0A`;
    msg += `*Tariff:* ${encodeURIComponent(price)}%0A`;
    msg += `---------------------------------------%0A`;
    msg += `*Key Highlights:*%0A`;
    const feats = isTamil ? card.tamilFeatures : card.features;
    feats.forEach(f => {
      msg += `• ${encodeURIComponent(f)}%0A`;
    });
    msg += `---------------------------------------%0A`;
    msg += `Hello, I want to book this cab service. Please confirm availability and share driver details.`;

    window.open(`https://wa.me/919786443258?text=${msg}`, '_blank');
  }

  bookCarWhatsApp(cab: CabModelItem) {
    const isTamil = this.translationService.isTamil();
    const name = isTamil ? cab.tamilName : cab.name;
    const type = isTamil ? cab.tamilType : cab.type;
    const seats = isTamil ? cab.tamilSeats : cab.seats;

    let msg = `*KODAIKANAL TAXI BOOKING & COMPLETE PRICE LIST*%0A`;
    msg += `---------------------------------------%0A`;
    msg += `*Selected Cab:* ${encodeURIComponent(name)}%0A`;
    msg += `*Category & Seating:* ${encodeURIComponent(type)} (${encodeURIComponent(seats)})%0A`;
    msg += `*Includes:* Fuel, Tolls, Forest Parking & Hill Chauffeur%0A`;
    msg += `---------------------------------------%0A`;
    msg += `*PRICE LIST / TARIFF:*%0A`;
    cab.rates.forEach(r => {
      const routeName = isTamil ? r.tamilRoute : r.route;
      msg += `• ${encodeURIComponent(routeName)}: ${encodeURIComponent(r.price)}%0A`;
    });
    msg += `---------------------------------------%0A`;
    msg += `Hello, I want to book this cab for my travel. Please confirm availability and driver assignment.`;

    window.open(`https://wa.me/919786443258?text=${msg}`, '_blank');
  }

  copyUPI(text: string) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        this.copiedText.set(text);
        setTimeout(() => this.copiedText.set(null), 2500);
      });
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      this.copiedText.set(text);
      setTimeout(() => this.copiedText.set(null), 2500);
    }
  }
}


