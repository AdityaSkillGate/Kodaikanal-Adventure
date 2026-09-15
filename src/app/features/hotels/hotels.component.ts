import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TourService } from '../../core/services/tour.service';
import { TranslationService } from '../../core/services/translation.service';
import { StayAccommodation } from '../../core/models/tour.model';

export interface AmenityItem {
  name: string;
  nameTa: string;
  icon: string;
}

export interface AmenityCategory {
  title: string;
  titleTa: string;
  items: AmenityItem[];
}

export interface AccommodationFeature {
  id: string;
  title: string;
  titleTa: string;
  badge: string;
  icon: string;
  description: string;
  descriptionTa: string;
  highlight: string;
}

@Component({
  selector: 'app-hotels',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './hotels.component.html',
  styleUrls: ['./hotels.component.scss']
})
export class HotelsComponent {
  tourService = inject(TourService);
  translationService = inject(TranslationService);

  activeFilter = signal<string>('all');

  // Filter tabs
  filterTabs = [
    { id: 'all', label: 'All Stays & Rooms', labelTa: 'அனைத்து தங்கும் இடங்கள்' },
    { id: 'deluxe', label: 'Deluxe Rooms', labelTa: 'டீலக்ஸ் அறைகள்' },
    { id: 'super-deluxe', label: 'Super Deluxe', labelTa: 'சூப்பர் டீலக்ஸ்' },
    { id: 'family', label: 'Family Rooms', labelTa: 'குடும்ப அறைகள்' },
    { id: 'resort', label: 'Resorts & Pool Villas', labelTa: 'ரிசார்ட்ஸ் & பூல் வில்லா' },
    { id: 'cottage', label: 'Cottages & Homestays', labelTa: 'காட்டேஜ் & ஹோம்ஸ்டே' }
  ];

  // The 6 core accommodation highlights from client's website
  accommodationHighlights: AccommodationFeature[] = [
    {
      id: 'lake-view',
      title: 'Kodaikanal Lake View Resort',
      titleTa: 'ஏரி முகப்பு சொகுசு ரிசார்ட்ஸ்',
      badge: 'Scenic Lake Views',
      icon: '🌊',
      description: 'Enjoy breathtaking views of the picturesque Kodaikanal Lake while staying in serene luxury. Perfect for a tranquil getaway, these resorts offer a mix of comfort and natural beauty.',
      descriptionTa: 'அழகிய கொடைக்கானல் ஏரியின் பரந்த கண்கவர் காட்சியுடன் அமைதியான சூழலில் அமைந்த சொகுசு ரிசார்ட்ஸ்.',
      highlight: 'Direct lake views, private balconies & serene environment'
    },
    {
      id: 'budget-hotel',
      title: 'Best Budget Hotels in Kodaikanal',
      titleTa: 'சிறந்த பட்ஜெட் ஹோட்டல்கள்',
      badge: 'Near Bus Stand & Lake',
      icon: '🏨',
      description: 'If you are traveling on a budget, explore our list of the best budget hotels in Kodaikanal for families. Located near popular attractions like Kodaikanal Bus Stand, these hotels provide convenience and affordability.',
      descriptionTa: 'பஸ் நிலையம் மற்றும் சுற்றுலா இடங்களுக்கு மிக அருகில் குடும்பங்களுக்கு ஏற்ற குறைந்த கட்டண ஹோட்டல்கள்.',
      highlight: 'Walk to Bus Stand, Lake & Markets with 24/7 hot water'
    },
    {
      id: 'cottages',
      title: 'Kodaikanal Cottages',
      titleTa: 'கொடைக்கானல் மர காட்டேஜ்கள்',
      badge: 'Spacious & Homely',
      icon: '🏡',
      description: 'Experience the charm of Kodaikanal with cozy pine-wood cottages that are ideal for families and groups. These cottages offer a homely vibe, spacious rooms, and easy access to major tourist spots.',
      descriptionTa: 'குடும்பங்கள் மற்றும் நண்பர்கள் குழுக்களுக்கு ஏற்ற பிரத்யேக மர காட்டேஜ்கள் மற்றும் புல்வெளி கேம்பயர்.',
      highlight: 'Independent 2-BHK private lawns, campfire & full privacy'
    },
    {
      id: 'homestay',
      title: 'Kodaikanal Homestay',
      titleTa: 'மலை முகப்பு ஹோம்ஸ்டே',
      badge: 'Personalized Hospitality',
      icon: '🏔️',
      description: 'Choose from a variety of homestays in Kodaikanal for families. From homestays with mountain views to those nestled in lush greenery, enjoy personalized hospitality that makes you feel at home.',
      descriptionTa: 'பசுமையான மலை பள்ளத்தாக்கு காட்சி மற்றும் அன்பான வீட்டு உபசரிப்புடன் கூடிய குடும்ப ஹோம்ஸ்டே.',
      highlight: 'Fresh home-cooked food & 360° mountain panoramic terrace'
    },
    {
      id: 'private-pool',
      title: 'Resorts with Private Pool',
      titleTa: 'தனி நீச்சல் குள ரிசார்ட்ஸ்',
      badge: 'Ultimate Luxury',
      icon: '🏊',
      description: 'Elevate your stay by booking resorts with private pools. These luxurious accommodations provide ultimate relaxation, heated plunge pools, private forest decks, and stunning surroundings.',
      descriptionTa: 'பிரத்யேக சூடான நீச்சல் குளம், வன சூழல் மற்றும் உச்சக்கட்ட ஓய்விற்கான சொகுசு வில்லாக்கள்.',
      highlight: 'Private heated plunge pool, sunken jacuzzi & butler service'
    },
    {
      id: 'family-cottages',
      title: 'Family Cottages in Kodaikanal',
      titleTa: 'குடும்பங்களுக்கான பிரத்யேக காட்டேஜ்',
      badge: 'Kid-Friendly & Safe',
      icon: '👨‍👩‍👧‍👦',
      description: 'For a memorable family trip, book cottages that offer privacy and comfort. These family-friendly options ensure everyone has a delightful stay with spacious master bedrooms and secure gardens.',
      descriptionTa: 'குழந்தைகள் விளையாடும் பூங்கா, பாதுகாப்பான வளாகம் மற்றும் குடும்பத்தினர் ஒன்றாகத் தங்க சிறந்த அறைகள்.',
      highlight: 'Safe garden lawns, children play area & multi-bed options'
    }
  ];

  // Complete 27-item Hotel & Rooms Amenities structured into 3 columns
  amenityColumns: AmenityCategory[] = [
    {
      title: 'Infrastructure & Outdoors',
      titleTa: 'அடிப்படை வசதிகள் & வளாகம்',
      items: [
        { name: 'Spacious Car Parking', nameTa: 'விசாலமான கார் பார்க்கிங்', icon: '🅿️' },
        { name: 'Conference Hall', nameTa: 'மாநாட்டு அரங்கம்', icon: '🏛️' },
        { name: 'Hot Water Generator (24/7 Geyser)', nameTa: '24 மணி நேர சுடுநீர் வசதி', icon: '♨️' },
        { name: 'Private Balconies', nameTa: 'தனி பால்கனி வசதி', icon: '🌄' },
        { name: '24 Hours Current / Generator Backup', nameTa: '24 மணி நேர மின்சார பேக்கப்', icon: '⚡' },
        { name: 'Lift Facility', nameTa: 'லிப்ட் வசதி', icon: '🛗' },
        { name: 'Well Furnished Rooms', nameTa: 'நவீன மர சாமான்கள்', icon: '🪑' },
        { name: 'Large Master Bathroom', nameTa: 'விசாலமான நவீன குளியலறை', icon: '🚿' },
        { name: 'Firecamp / Campfire Area', nameTa: 'கேம்ப்ஃபையர் பகுதி', icon: '🔥' }
      ]
    },
    {
      title: 'Services & Guest Recreation',
      titleTa: 'சேவைகள் & பொழுதுபோக்கு',
      items: [
        { name: 'Fitness Center / GYM', nameTa: 'உடற்பயிற்சி கூடம் (Gym)', icon: '🏋️' },
        { name: "Children's Play Area", nameTa: 'குழந்தைகள் விளையாட்டு பூங்கா', icon: '🎠' },
        { name: 'Free High-Speed Wi-Fi Internet', nameTa: 'இலவச அதிவேக வைஃபை', icon: '📶' },
        { name: 'Personal In-Room Safe', nameTa: 'தனிப்பட்ட பாதுகாப்பு லாக்கர்', icon: '🔒' },
        { name: '24 Hours Reception Service', nameTa: '24 மணி நேர வரவேற்பு உதவி', icon: '🛎️' },
        { name: 'Personal Wake-Up Calls', nameTa: 'காலை வேக்-அப் கால் சேவை', icon: '⏰' },
        { name: 'Laundry Service', nameTa: 'சலவை சேவை (Laundry)', icon: '🧺' },
        { name: 'Tea / Coffee Facilities', nameTa: 'டீ / காபி தயாரிக்கும் சாதனம்', icon: '☕' },
        { name: 'Shower & Bath Tub', nameTa: 'பாத் டப் & ஷவர்', icon: '🛁' }
      ]
    },
    {
      title: 'Room Luxury & Dining',
      titleTa: 'அறை சொகுசு & உணவு வசதி',
      items: [
        { name: 'King-Size Bed with Premium Linen', nameTa: 'கிங்-சைஸ் சொகுசு படுக்கை', icon: '🛏️' },
        { name: 'Direct Dial Telephone', nameTa: 'நேரடி தொலைபேசி வசதி', icon: '☎️' },
        { name: 'Satellite & Cable TV Included', nameTa: 'சாட்டிலைட் & கேபிள் டிவி', icon: '📺' },
        { name: 'Panoramic City & Valley View', nameTa: 'நகரம் & பள்ளத்தாக்கு இயற்கை காட்சி', icon: '🏞️' },
        { name: 'Dining Table & Seating', nameTa: 'டைனிங் டேபிள் & நாற்காலிகள்', icon: '🍽️' },
        { name: 'Safe Deposit Box', nameTa: 'பாதுகாப்பு பெட்டகம்', icon: '💼' },
        { name: '24 Hours In-Room Dining Service', nameTa: '24 மணி நேர ரூம் சர்வீஸ்', icon: '🛎️' },
        { name: 'Veg & Non-Veg Multi-Cuisine Restaurant', nameTa: 'சைவம் & அசைவ உணவகம்', icon: '🍲' }
      ]
    }
  ];

  // Filtered hotel accommodations
  filteredStays = computed(() => {
    const filter = this.activeFilter();
    const all = this.tourService.stays().filter(s => s.type !== 'tent');

    if (filter === 'all') return all;
    if (filter === 'deluxe') return all.filter(s => s.category === 'deluxe');
    if (filter === 'super-deluxe') return all.filter(s => s.category === 'super-deluxe');
    if (filter === 'family') return all.filter(s => s.category === 'family');
    if (filter === 'resort') return all.filter(s => s.type === 'resort' || s.category === 'private-pool' || s.category === 'lake-view');
    if (filter === 'cottage') return all.filter(s => s.type === 'cottage' || s.type === 'homestay');
    return all;
  });

  setFilter(filterId: string) {
    this.activeFilter.set(filterId);
  }

  getWhatsAppLink(hotel: StayAccommodation): string {
    const text = encodeURIComponent(
      `Hello Kodaikanal Adventure Tours, I am interested in booking *${hotel.name}* (Price: ₹${hotel.pricePerNight}/night). Please let me know room availability and provide customized rates for my travel dates.`
    );
    return `https://wa.me/919786443258?text=${text}`;
  }

  getGeneralWhatsApp(): string {
    const text = encodeURIComponent(
      'Hello Kodaikanal Adventure Tours, I would like to book a hotel / cottage in Kodaikanal. Please provide options and tariff details.'
    );
    return `https://wa.me/919786443258?text=${text}`;
  }
}

