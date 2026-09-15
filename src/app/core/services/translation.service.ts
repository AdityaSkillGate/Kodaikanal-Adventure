import { Injectable, signal, computed } from '@angular/core';

export type Language = 'en' | 'ta';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  currentLang = signal<Language>('en');

  private enDict: Record<string, any> = {
    nav: {
      home: 'Home',
      tourPackages: 'Tour Packages',
      adventure: 'Adventure Activities',
      hotels: 'Hotels',
      tentStay: 'Tent Stay',
      carTaxi: 'Car/Taxi',
      booking: 'Booking',
      contact: 'Contact',
      dashboard: 'Live Explorer',
      planner: 'AI Trip Planner',
      map: 'Interactive Map'
    },
    hero: {
      welcome: 'Welcome To',
      title: 'Kodaikanal Adventure Tours',
      tagline: 'Explore Hidden Trails, Scenic Landscapes, Unforgettable Adventures',
      subtitle: 'Premium mountain travel brand offering curated guided tours, off-road jeep safaris, ridge tent stays, verified private cabs, and AI-powered trip assistance.',
      exploreTours: 'Explore Tours',
      bookNow: 'Book Now',
      aiAssistant: 'Kodai Guide AI'
    },
    packages: {
      title: 'Popular Tour Packages',
      subtitle: 'Experience the magic of the Princess of Hill Stations with well-paced itineraries and private transport.',
      viewDetails: 'View Details',
      bookTour: 'Book Package',
      duration: 'Duration',
      startingFrom: 'Starting from'
    },
    adventure: {
      title: 'Adventure Activities',
      subtitle: 'High-altitude treks, raw jeep trails, wilderness camping, and bird photography led by seasoned local experts.',
      difficulty: 'Difficulty',
      joinAdventure: 'Reserve Slot'
    },
    dashboard: {
      title: 'Kodaikanal Explorer Dashboard',
      subtitle: 'Live mountain conditions, tourist density status, sunset golden hours, and real-time tour seat availability.',
      currentWeather: 'Current Weather',
      crowdMeter: 'Live Crowd Meter',
      sunTimes: 'Sunrise / Sunset Tracker',
      tourAvailability: 'Tour Availability'
    },
    taxi: {
      title: 'Car & Taxi Sightseeing Tariffs',
      subtitle: 'All-inclusive tariffs with courteous mountain drivers, verified permits, and clean sanitised vehicles.',
      sedan: 'Sedan (Dzire / Etios)',
      suv: 'SUV (Ertiga / Innova)',
      tempo: 'Tempo Traveller (12-18 Seater)',
      bookCab: 'Book Cab'
    },
    footer: {
      about: 'Kodaikanal Adventure Tours is a premier tourism & adventure travel service company providing verified tour packages, taxi rentals, tent stays, and AI-driven travel advice.',
      quickLinks: 'Quick Links',
      contactInfo: 'Contact Info',
      address: 'Laws Ghat Road, Near Coaker\'s Walk, Kodaikanal, Tamil Nadu - 624101',
      phone: '+91 9786443258/ +91 8838269450',
      email: 'booking@kodaikanaladventuretours.com',
      copyright: '© 2026 Kodaikanal Adventure Tours. All Rights Reserved.'
    }
  };

  private taDict: Record<string, any> = {
    nav: {
      home: 'முகப்பு',
      tourPackages: 'சுற்றுலா தொகுப்புகள்',
      adventure: 'சாகச நிகழ்வுகள்',
      hotels: 'ஹோட்டல்கள்',
      tentStay: 'கூடார தங்கல்',
      carTaxi: 'கார்/டாக்சி',
      booking: 'முன்பதிவு',
      contact: 'தொடர்பு',
      dashboard: 'நேரலை மையம்',
      planner: 'AI பயண திட்டம்',
      map: 'ஊடாடும் வரைபடம்'
    },
    hero: {
      welcome: 'நல்வரவு',
      title: 'கொடைக்கானல் அட்வென்ச்சர் டூர்ஸ்',
      tagline: 'மறைந்திருக்கும் பாதைகள், அழகிய இயற்கை, மறக்கமுடியாத சாகசங்கள்',
      subtitle: 'பனிமூட்டப் பைன் காடுகள், ஜீப் சவாரி, கூடார கேம்பிங் மற்றும் பிரத்யேக டாக்சி பயணங்களை நவீன தொழில்நுட்பத்துடன் அனுபவியுங்கள்.',
      exploreTours: 'சுற்றுலா தொகுப்புகள்',
      bookNow: 'இப்போதே புக் செய்ய',
      aiAssistant: 'Kodai Guide AI'
    },
    packages: {
      title: 'பிரபலமான சுற்றுலா தொகுப்புகள்',
      subtitle: 'கொடைக்கானலின் முக்கிய இடங்கள் மற்றும் மறைந்திருக்கும் அழகிய பகுதிகளை ரசிக்க சிறந்த பேக்கேஜ்கள்.',
      viewDetails: 'விவரம் பார்க்க',
      bookTour: 'முன்பதிவு செய்',
      duration: 'கால அளவு',
      startingFrom: 'தொடக்க விலை'
    },
    adventure: {
      title: 'சாகச நடவடிக்கைகள்',
      subtitle: 'மலை உச்சிகளில் ட்ரெக்கிங், ஆஃப்ரோடு ஜீப் சவாரி, கூடார தங்கல் மற்றும் பறவை புகைப்படம் எடுத்தல்.',
      difficulty: 'சிரம நிலை',
      joinAdventure: 'இடம் பிடிக்கவும்'
    },
    dashboard: {
      title: 'கொடைக்கானல் நேரலை தகவல் மையம்',
      subtitle: 'வானிலை, சுற்றுலா நெரிசல், சூரிய உதயம்/மறைவு மற்றும் இன்றைய பயண இருக்கைகள் நேரலை தகவல்.',
      currentWeather: 'தற்போதைய வானிலை',
      crowdMeter: 'கூட்ட நெரிசல் நிலை',
      sunTimes: 'சூரிய உதயம் & மறைவு',
      tourAvailability: 'இன்றைய இடங்கள் இருப்பு'
    },
    taxi: {
      title: 'சுற்றுலா டாக்சி கட்டணங்கள்',
      subtitle: 'மறைமுக கட்டணங்கள் இல்லாத வெளிப்படையான கட்டண விபரம். அனுபவமிக்க மலைப்பாதை ஓட்டுநர்கள்.',
      sedan: 'செடான் (டிசையர் / எட்டியோஸ்)',
      suv: 'எஸ்யூவி (எர்டிகா / இன்னோவா)',
      tempo: 'டெம்போ டிராவலர்',
      bookCab: 'டாக்சி புக் செய்ய'
    },
    footer: {
      about: 'கொடைக்கானல் அட்வென்ச்சர் டூர்ஸ் - பிரத்யேக சுற்றுலா பேக்கேஜ்கள், சாகச முகாம்கள், மற்றும் பாதுகாப்பான டாக்சி சேவைகளை வழங்கும் முன்னணி நிறுவனம்.',
      quickLinks: 'முக்கிய இணைப்புகள்',
      contactInfo: 'தொடர்புக்கு',
      address: 'லாஸ் காட் ரோடு, கோக்கர்ஸ் வாக் அருகில், கொடைக்கானல், தமிழ்நாடு - 624101',
      phone: '+91 9786443258/ +91 8838269450',
      email: 'booking@kodaikanaladventuretours.com',
      copyright: '© 2026 கொடைக்கானல் அட்வென்ச்சர் டூர்ஸ். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.'
    }
  };

  constructor() {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem('app_lang') as Language;
      if (saved === 'en' || saved === 'ta') {
        this.currentLang.set(saved);
        if (typeof document !== 'undefined') {
          document.documentElement.lang = saved;
        }
      }
    }
  }

  isTamil = computed(() => this.currentLang() === 'ta');

  setLanguage(lang: Language) {
    this.currentLang.set(lang);
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('app_lang', lang);
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
  }

  toggleLanguage() {
    this.setLanguage(this.currentLang() === 'en' ? 'ta' : 'en');
  }

  text(en: string, ta: string): string {
    return this.isTamil() ? ta : en;
  }

  t(path: string): string {
    const keys = path.split('.');
    const dict = this.currentLang() === 'ta' ? this.taDict : this.enDict;
    let current = dict;
    for (const key of keys) {
      if (current && current[key] !== undefined) {
        current = current[key];
      } else {
        return path;
      }
    }
    return typeof current === 'string' ? current : path;
  }
}
