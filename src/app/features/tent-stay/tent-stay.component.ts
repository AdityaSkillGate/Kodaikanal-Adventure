import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TourService } from '../../core/services/tour.service';
import { TranslationService } from '../../core/services/translation.service';
import { StayAccommodation } from '../../core/models/tour.model';

export interface TentFacility {
  name: string;
  nameTa: string;
  icon: string;
  highlight: string;
}

export interface GalleryPhoto {
  url: string;
  title: string;
  titleTa: string;
  caption: string;
}

@Component({
  selector: 'app-tent-stay',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './tent-stay.component.html',
  styleUrls: ['./tent-stay.component.scss']
})
export class TentStayComponent {
  tourService = inject(TourService);
  translationService = inject(TranslationService);

  activeLightboxImage = signal<string | null>(null);

  get tentStays() {
    return this.tourService.stays().filter(s => s.type === 'tent');
  }

  // The 12 Facilities organized into 2 distinct columns (exact from client HTML)
  facilitiesCol1: TentFacility[] = [
    {
      name: 'Internet / Free WiFi',
      nameTa: 'இலவச அதிவேக வைஃபை',
      icon: '📶',
      highlight: 'High-speed connectivity across the campsite'
    },
    {
      name: '3 Times Meal Included (VEG / NON-VEG)',
      nameTa: '3 வேளை உணவு சேர்க்கப்பட்டுள்ளது (சைவம் / அசைவம்)',
      icon: '🍲',
      highlight: 'Hot breakfast, mountain lunch & evening BBQ buffet dinner'
    },
    {
      name: 'All Activities Included',
      nameTa: 'அனைத்து சாகச செயல்பாடுகளும் இலவசம்',
      icon: '🧗',
      highlight: 'Morning sunrise trek, shola forest walk & outdoor games'
    },
    {
      name: '24/7 Room Service & Caretaker',
      nameTa: '24 மணி நேர உதவி & ரூம் சர்வீஸ்',
      icon: '🛎️',
      highlight: 'Dedicated camp host and emergency support'
    },
    {
      name: 'Camp Fire with Music',
      nameTa: 'கேம்ப்ஃபையர் & இசை இரவு',
      icon: '🔥',
      highlight: 'Night campfire under the stars with music and snacks'
    },
    {
      name: 'Free Spacious Parking',
      nameTa: 'இலவச பாதுகாப்பான பார்க்கிங்',
      icon: '🅿️',
      highlight: 'Secure car and bike parking on private campsite premises'
    }
  ];

  facilitiesCol2: TentFacility[] = [
    {
      name: 'Free Breakfast',
      nameTa: 'இலவச காலை உணவு',
      icon: '🥞',
      highlight: 'Fresh South Indian & Continental breakfast buffet'
    },
    {
      name: 'Complimentary Welcome Drink',
      nameTa: 'நல்வரவு குளிர்பானம்',
      icon: '🍹',
      highlight: 'Traditional herbal mountain tea or fruit punch on arrival'
    },
    {
      name: 'Complimentary Morning & Evening Tea',
      nameTa: 'இலவச டீ / காபி',
      icon: '☕',
      highlight: 'Hot piping hill-station tea served with evening snacks'
    },
    {
      name: 'Kid-Friendly Buffet',
      nameTa: 'குழந்தைகளுக்கான உணவு பஃபே',
      icon: '👶',
      highlight: 'Mild, nutritious and delicious options for little explorers'
    },
    {
      name: 'Outdoor Dining Area under Pines',
      nameTa: 'இயற்கை மரத்தடி உணவருந்தும் பகுதி',
      icon: '🍽️',
      highlight: 'Scenic sit-out tables overlooking misty valleys'
    },
    {
      name: 'Free Pickup & Drop Assistance',
      nameTa: 'இலவச பிக்அப் & டிராப் வசதி',
      icon: '🚙',
      highlight: 'Pickup assistance from Kodai town center or bus stand'
    }
  ];

  // 6 Real Client Photos from HTML
  galleryPhotos: GalleryPhoto[] = [
    {
      url: 'https://kodaitent.com/wp-content/uploads/2022/11/WhatsApp-Image-2022-11-27-at-10.29.32fgf.jpg',
      title: 'Misty Ridge Alpine Tents',
      titleTa: 'பனிமூட்ட ஆல்பைன் கூடாரங்கள்',
      caption: 'Poombarai terraced valley ridge campsite'
    },
    {
      url: 'https://kodaitent.com/wp-content/uploads/2022/11/WhatsApp-Image-2022-11-27-at-10.28.25f.jpg',
      title: 'Luxury Stargazer Dome Tent',
      titleTa: 'சொகுசு டோம் கூடாரம்',
      caption: 'Geodesic luxury glamping dome under misty pines'
    },
    {
      url: 'https://kodaitent.com/wp-content/uploads/2022/11/WhatsApp-Image-2022-11-27-at-10.28.250.jpg',
      title: 'Wilderness Valley Camp Area',
      titleTa: 'இயற்கை வன கேம்பிங் தளம்',
      caption: 'Scenic valley viewpoint campsite at 7,200 ft'
    },
    {
      url: 'https://kodaitent.com/wp-content/uploads/2022/11/WhatsApp-Image-2022-11-27-at-10.28.25.jpg',
      title: 'Campfire & Night Gathering',
      titleTa: 'இரவு கேம்ப்ஃபையர் நிகழ்வு',
      caption: 'Warm crackling bonfires with acoustic music'
    },
    {
      url: 'https://kodaitent.com/wp-content/uploads/2022/11/WhatsApp-Image-2022-11-27-at-10.17.12.jpg',
      title: 'Pine Forest Tent Resort',
      titleTa: 'பைன் காட்டு கூடார ரிசார்ட்',
      caption: 'Peaceful campsite surrounded by towering pine woods'
    },
    {
      url: 'https://kodaitent.com/wp-content/uploads/2022/11/WhatsApp-Image-2022-11-27-at-10.29.33b.jpg',
      title: 'Sunrise Ridge View',
      titleTa: 'சூரிய உதய மலை காட்சி',
      caption: 'Spectacular morning sunrise across Western Ghats'
    }
  ];

  // Related services promotional cards (from client HTML sidebar)
  promoServices = [
    {
      title: 'Kerala Extended Tours',
      titleTa: 'கேரளா சுற்றுலா பேக்கேஜ்',
      desc: 'Munnar tea gardens, Thekkady wildlife, and Alleppey luxury houseboat stay.',
      image: 'https://kodaitent.com/wp-content/uploads/2022/11/kerala-tours.jpg',
      link: '/tours/kerala-tours'
    },
    {
      title: 'Hotels & Cottages Booking',
      titleTa: 'ஹோட்டல்கள் & காட்டேஜ்கள்',
      desc: 'Best budget hotels near bus stand, lake view resorts, and family cottages.',
      image: 'https://kodaitent.com/wp-content/uploads/2022/11/hotels-booking.jpg',
      link: '/hotels'
    },
    {
      title: 'Car & Taxi Rentals',
      titleTa: 'கார் & டாக்சி வாடகை',
      desc: 'Sightseeing cabs, station pickup & drop, and day rental tariffs with verified drivers.',
      image: 'https://kodaitent.com/wp-content/uploads/2022/11/tax-rental.jpg',
      link: '/car-taxi'
    }
  ];

  openLightbox(url: string) {
    this.activeLightboxImage.set(url);
  }

  closeLightbox() {
    this.activeLightboxImage.set(null);
  }

  getWhatsAppBooking(tent: StayAccommodation): string {
    const text = encodeURIComponent(
      `Hello Kodaikanal Adventure Tours, I want to book *${tent.name}* (Tariff: ₹${tent.pricePerNight} per person). Please confirm availability and share check-in details.`
    );
    return `https://wa.me/919786443258?text=${text}`;
  }

  getGeneralWhatsApp(): string {
    const text = encodeURIComponent(
      'Hello Kodaikanal Adventure Tours, I am interested in Tent Stay Kodaikanal booking. Please share package details, location, and tariff for my travel dates.'
    );
    return `https://wa.me/919786443258?text=${text}`;
  }
}

