import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TourService } from '../../core/services/tour.service';
import { TranslationService } from '../../core/services/translation.service';

export interface TourActionItem {
  id: string;
  badge: string;
  tamilBadge: string;
  icon: string;
  title: string;
  tamilTitle: string;
  route: string;
  timing: string;
  tamilTiming: string;
  priceTag: string;
  tamilPriceTag: string;
  spotsCount: string;
  tamilSpotsCount: string;
  image: string;
  desc: string;
  tamilDesc: string;
}

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.scss']
})
export class BookingComponent {
  tourService = inject(TourService);
  translationService = inject(TranslationService);

  copiedText = signal<string | null>(null);

  tourActionList: TourActionItem[] = [
    {
      id: 'full-day-local',
      badge: '12 POINTS',
      tamilBadge: '12 இடங்கள்',
      icon: '🏞️',
      title: 'Kodaikanal Full Day Local Tour',
      tamilTitle: 'கொடைக்கானல் முழு நாள் உள்ளூர் சுற்றுலா (12 இடங்கள்)',
      route: '/tours/full-day-local',
      timing: '09:30 AM – 04:00 PM',
      tamilTiming: 'காலை 09:30 – மாலை 04:00',
      priceTag: '₹250 / Person (Bus) | ₹1,300 (Car)',
      tamilPriceTag: '₹250 / நபர் (பஸ்) | ₹1,300 (கார்)',
      spotsCount: '14 Sightseeing Spots',
      tamilSpotsCount: '14 சுற்றுலா இடங்கள்',
      image: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=700&q=80',
      desc: 'Covering Coakers Walk, Vaigai Dam View, Upper Lake View, Guna Cave, Pillar Rock, Pine Forest, and Kodai Lake Boating.',
      tamilDesc: 'கோக்கர்ஸ் வாக், வைகை அணை காட்சி, குணா குகை, தூண் பாறை, பைன் காடு மற்றும் கொடை ஏரி படகு சவாரி உள்ளிட்டவை.'
    },
    {
      id: 'forest-tour',
      badge: 'FOREST TOUR',
      tamilBadge: 'வன உலா',
      icon: '🌲',
      title: 'Forest Tour & Berijam Lake Safari',
      tamilTitle: 'காட்டு உலா & பெரிஜம் ஏரி சவாரி (வனத்துறை அனுமதி)',
      route: '/tours/forest-tour',
      timing: '09:30 AM – 04:00 PM',
      tamilTiming: 'காலை 09:30 – மாலை 04:00',
      priceTag: '₹250 / Person (Bus) | ₹1,500 (Car)',
      tamilPriceTag: '₹250 / நபர் (பஸ்) | ₹1,500 (கார்)',
      spotsCount: '9 Eco Spots (Permit)',
      tamilSpotsCount: '9 பாதுகாக்கப்பட்ட வன இடங்கள்',
      image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=700&q=80',
      desc: 'Exclusive deep Shola forest circuit: Moier Point, Silent Valley View, Caps Fly, Mathikettan Solai & Berijam Lake.',
      tamilDesc: 'மோயர் பாயிண்ட், அமைதி பள்ளத்தாக்கு, தொப்பி பறக்கும் இடம், மதிக்கெட்டான் சோலை மற்றும் அமைதியான பெரிஜம் ஏரி.'
    },
    {
      id: 'village-tour',
      badge: 'VILLAGE TOUR',
      tamilBadge: 'கிராம உலா',
      icon: '🌾',
      title: 'Poombarai Village & Mannavanur Eco Tour',
      tamilTitle: 'பூம்பாறை கிராமம் & மன்னவனூர் ஏரி இயற்கை சுற்றுலா',
      route: '/tours/village-tour',
      timing: '09:30 AM – 04:30 PM',
      tamilTiming: 'காலை 09:30 – மாலை 04:30',
      priceTag: '₹300 / Person (Bus) | ₹1,700 (Car)',
      tamilPriceTag: '₹300 / நபர் (பஸ்) | ₹1,700 (கார்)',
      spotsCount: '14 Scenic Spots',
      tamilSpotsCount: '14 அழகிய இடங்கள்',
      image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=80',
      desc: '3,000-year-old Kuzhandhai Velappar temple, terraced garlic farms, shooting point, sheep farm & Mannavanur Lake.',
      tamilDesc: '3000 வருட பழமையான குழந்தை வேலப்பர் கோவில், படிக்கட்டு விவசாய பூண்டு நிலங்கள், செம்மறி ஆட்டுப் பண்ணை & ஏரி.'
    },
    {
      id: 'honeymoon-tour',
      badge: 'HONEYMOON',
      tamilBadge: 'ஹனிமூன்',
      icon: '💖',
      title: 'Honeymoon Romantic Special (3D/2N)',
      tamilTitle: 'ஹனிமூன் சிறப்பு காதல் சுற்றுலா (3 நாள் / 2 இரவு)',
      route: '/tours/honeymoon-tour',
      timing: '3 Days / 2 Nights Package',
      tamilTiming: '3 நாட்கள் / 2 இரவுகள் தொகுப்பு',
      priceTag: 'From ₹8,999 / Couple',
      tamilPriceTag: '₹8,999 முதல் / தம்பதியினர்',
      spotsCount: '19 Romantic Spots + Suite',
      tamilSpotsCount: '19 காதல் இடங்கள் + அறை',
      image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=700&q=80',
      desc: 'Honeymoon suite room, flower bed decoration, fruit basket, candlelight dinner, Shikara boat & private sanitized cab.',
      tamilDesc: 'ஹனிமூன் சூட் அறை, பூ அலங்காரம், பழக்கூடை, மெழுகுவர்த்தி இரவு உணவு, ஷிகாரா படகு மற்றும் பிரத்யேக கார்.'
    },
    {
      id: 'park-tours',
      badge: 'PARK TOURS',
      tamilBadge: 'பூங்காக்கள்',
      icon: '🌸',
      title: 'Park & Botanical Garden Tour',
      tamilTitle: 'பூங்காக்கள் & தாவரவியல் சிறப்பு சுற்றுலா',
      route: '/tours/park-tours',
      timing: '09:30 AM – 04:00 PM',
      tamilTiming: 'காலை 09:30 – மாலை 04:00',
      priceTag: '₹250 / Person (Bus) | ₹1,200 (Car)',
      tamilPriceTag: '₹250 / நபர் (பஸ்) | ₹1,200 (கார்)',
      spotsCount: '6 Relaxing Spots',
      tamilSpotsCount: '6 மன அமைதி பூங்காக்கள்',
      image: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=700&q=80',
      desc: 'Kurinji Andavar Temple, Palani Viewpoint, Chettiar Park, City View, Jain Temple and tranquil gardens.',
      tamilDesc: 'குறிஞ்சி ஆண்டவர் கோவில், பழனி பார்வை முனை, செட்டியார் பூங்கா, கொடை நகரம் காட்சி மற்றும் சமணர் கோவில்.'
    },
    {
      id: 'temples-tour',
      badge: 'TEMPLES',
      tamilBadge: 'ஆன்மீகம்',
      icon: '🛕',
      title: 'Temples & Spiritual Heritage Circuit (4D/3N)',
      tamilTitle: 'கோவில்கள் & ஆன்மீக யாத்திரை (மதுரை, ராமேஸ்வரம், குமரி)',
      route: '/tours/temples-tour',
      timing: '4 Days / 3 Nights Grand Circuit',
      tamilTiming: '4 நாட்கள் / 3 இரவுகள் ஆன்மீக பயணம்',
      priceTag: 'From ₹4,999 / Person',
      tamilPriceTag: '₹4,999 முதல் / நபர்',
      spotsCount: '19 Pilgrimage Spots',
      tamilSpotsCount: '19 புனித ஆன்மீக தலங்கள்',
      image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=700&q=80',
      desc: 'Madurai Meenakshi Amman Temple, Pamban Sea Bridge, Rameshwaram Ramanathaswamy & Kanyakumari Triveni Sangam.',
      tamilDesc: 'மதுரை மீனாட்சி அம்மன் கோவில், பாம்பன் பாலம், ராமேஸ்வரம் ராமநாதசுவாமி மற்றும் கன்னியாகுமரி முக்கடல் சங்கமம்.'
    },
    {
      id: 'hills-tour',
      badge: 'HILLS TOUR',
      tamilBadge: 'மலை உலா',
      icon: '⛰️',
      title: 'Kodaikanal - Ooty Hills Tour (5D/4N)',
      tamilTitle: 'கொடைக்கானல் - ஊட்டி - மைசூர் மலை சுற்றுலா (5D/4N)',
      route: '/tours/hills-tour',
      timing: '5 Days / 4 Nights Inter-Hill Tour',
      tamilTiming: '5 நாட்கள் / 4 இரவுகள் மலைப்பயணம்',
      priceTag: 'From ₹6,499 / Person',
      tamilPriceTag: '₹6,499 முதல் / நபர்',
      spotsCount: '26+ Scenic Destinations',
      tamilSpotsCount: '26+ முக்கிய மலைப்பகுதி இடங்கள்',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=700&q=80',
      desc: 'Explore Kodaikanal, Ooty Lake, Botanical Garden, Doddabetta, Coonoor Sim’s Park, Mysore Palace & Bangalore.',
      tamilDesc: 'கொடைக்கானல், ஊட்டி தாவரவியல் பூங்கா, தொட்டபெட்டா, குன்னூர் சிம்ஸ் பார்க், மைசூர் அரண்மனை & பெங்களூர்.'
    },
    {
      id: 'kerala-tours',
      badge: 'KERALA TOURS',
      tamilBadge: 'கேரளா உலா',
      icon: '🌴',
      title: 'Kerala Munnar & Alleppey Tour (6D/5N)',
      tamilTitle: 'கேரளா மூணார் & ஆலப்புழா படகு இல்ல சுற்றுலா (6D/5N)',
      route: '/tours/kerala-tours',
      timing: '6 Days / 5 Nights Paradise Circuit',
      tamilTiming: '6 நாட்கள் / 5 இரவுகள் சிறப்பு பயணம்',
      priceTag: 'From ₹7,999 / Person',
      tamilPriceTag: '₹7,999 முதல் / நபர்',
      spotsCount: 'Munnar, Thekkady & Houseboat',
      tamilSpotsCount: 'மூணார், தேக்கடி & படகு வீடு',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=700&q=80',
      desc: 'Munnar tea estates, Mattupetty dam, Periyar boat safari, Alleppey backwaters luxury houseboat & Kochi drop.',
      tamilDesc: 'மூணார் தேயிலை தோட்டங்கள், மாட்டுப்பட்டி அணை, பெரியார் படகு சவாரி மற்றும் ஆலப்புழா உப்பங்கழி படகு வீடு.'
    }
  ];

  topPlaces = [
    {
      name: 'Kodaikanal Lake',
      tamilName: 'கொடைக்கானல் ஏரி',
      desc: 'A star-shaped man-made lake, perfect for boating, cycling, or just relaxing by the scenic surroundings. The lake is the heart of Kodaikanal and a favorite spot for families and couples alike.',
      tamilDesc: 'படகு சவாரி, சைக்கிள் ஓட்டுதல் மற்றும் அமைதியான இயற்கை அழகை ரசிக்க ஏற்ற நட்சத்திர வடிவ அழகிய ஏரி. குடும்பத்தினர் மற்றும் ஜோடிகளின் விருப்பமான இடம்.',
      icon: '🛶',
      image: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: "Coaker's Walk",
      tamilName: 'கோக்கர்ஸ் வாக்',
      desc: 'A picturesque pathway on the edge of steep cliffs offering panoramic views of the valleys and surrounding mountains. On clear days, you might even spot a rare "Brocken Spectre" phenomenon.',
      tamilDesc: 'செங்குத்தான மலை முகடுகளின் விளிம்பில் அமைந்திருக்கும் அழகிய நடைபாதை. பள்ளத்தாக்கு மற்றும் மேகங்களின் காட்சிகளை வழங்குகிறது.',
      icon: '🚶',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Pillar Rocks',
      tamilName: 'தூண் பாறைகள்',
      desc: 'These three giant rock pillars standing majestically amidst mist and greenery are a stunning sight. It\'s a great spot for photography and a peaceful retreat for nature lovers.',
      tamilDesc: 'மூடுபனி மற்றும் பசுமைக்கு மத்தியில் கம்பீரமாக நிற்கும் மூன்று பிரம்மாண்ட பாறை தூண்கள். புகைப்பட கலைஞர்களின் விருப்பமான இடம்.',
      icon: '🪨',
      image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Bryant Park',
      tamilName: 'பிரையண்ட் பார்க்',
      desc: 'A beautifully landscaped botanical garden near the lake, featuring vibrant flowers, exotic plants, and a glasshouse. It\'s an ideal place for a relaxing stroll or a family picnic.',
      tamilDesc: 'ஏரியின் அருகில் அமைந்துள்ள கண்கவர் தாவரவியல் பூங்கா, வண்ண மலர்கள் மற்றும் கண்ணாடி மாளிகையுடன் குடும்ப சுற்றுலாவுக்கு ஏற்ற இடம்.',
      icon: '🌸',
      image: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: "Dolphin's Nose",
      tamilName: "டால்பின்ஸ் நோஸ்",
      desc: 'A popular trekking destination offering breathtaking views of the valley. The cliff resembles a dolphin\'s nose, making it a unique and adventurous spot.',
      tamilDesc: 'டால்பின் மூக்கு வடிவ பாறை முகடு, ஆழமான பள்ளத்தாக்கின் சிலிர்ப்பூட்டும் காட்சிகளை வழங்கும் சாகச மலையேற்ற தளம்.',
      icon: '🐬',
      image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Berijam Lake',
      tamilName: 'பெரிஜம் ஏரி',
      desc: 'Located in a pristine forest reserve, this serene lake is perfect for nature enthusiasts. It\'s accessible with special permits and offers opportunities for birdwatching and photography.',
      tamilDesc: 'சோலைக்காடுகளின் மையத்தில் அமைந்துள்ள அமைதியான பாதுகாக்கப்பட்ட ஏரி. வனத்துறை அனுமதி மூலம் மட்டுமே செல்ல முடியும்.',
      icon: '🌲',
      image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Silver Cascade Falls',
      tamilName: 'சில்வர் கேஸ்கேட் நீர்வீழ்ச்சி',
      desc: 'This 180-ft tall waterfall is a refreshing stop on the way to Kodaikanal, offering stunning views and a chance to capture nature\'s beauty.',
      tamilDesc: 'கொடைக்கானல் செல்லும் வழியில் அமைந்துள்ள 180 அடி உயர இயற்கை நீர்வீழ்ச்சி. பயணிகளுக்கு ஒரு புத்துணர்ச்சியூட்டும் நிறுத்தம்.',
      icon: '💧',
      image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Green Valley View (Suicide Point)',
      tamilName: 'பசுமை பள்ளத்தாக்கு பார்வை',
      desc: 'A mesmerizing viewpoint offering panoramic views of the deep valleys and surrounding greenery.',
      tamilDesc: 'ஆழமான பசுமை பள்ளத்தாக்குகள் மற்றும் வைகை அணையின் பரந்த காட்சிகளை வழங்கும் மிக பிரசித்தி பெற்ற பார்வை தளம்.',
      icon: '🏞',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80'
    }
  ];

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

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  bookTourWhatsApp(pkg: TourActionItem) {
    const title = this.translationService.isTamil() ? pkg.tamilTitle : pkg.title;
    const timing = this.translationService.isTamil() ? pkg.tamilTiming : pkg.timing;
    const spots = this.translationService.isTamil() ? pkg.tamilSpotsCount : pkg.spotsCount;
    const price = this.translationService.isTamil() ? pkg.tamilPriceTag : pkg.priceTag;

    const msg = `*KODAIKANAL TOUR PACKAGE BOOKING INQUIRY*%0A` +
      `---------------------------------------%0A` +
      `*Package:* ${encodeURIComponent(title)}%0A` +
      `*Timing:* ${encodeURIComponent(timing)}%0A` +
      `*Sightseeing:* ${encodeURIComponent(spots)}%0A` +
      `*Starting Tariff:* ${encodeURIComponent(price)}%0A` +
      `---------------------------------------%0A` +
      `Hello Kodaikanal Adventure Tours, I want to book this package. Please confirm availability and share booking details.`;

    window.open(`https://wa.me/919786443258?text=${msg}`, '_blank');
  }
}

