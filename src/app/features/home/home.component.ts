import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeroComponent } from '../../components/hero/hero.component';
import { PackageCardComponent } from '../../components/package-card/package-card.component';
import { DestinationCardComponent } from '../../components/destination-card/destination-card.component';
import { TourService } from '../../core/services/tour.service';
import { WeatherService } from '../../core/services/weather.service';
import { TranslationService } from '../../core/services/translation.service';
import { AiChatbotService } from '../../core/services/ai-chatbot.service';

interface Testimonial {
  name: string;
  location: string;
  avatar: string;
  rating: number;
  text: string;
  tamilText?: string;
  tourName: string;
  date: string;
}

interface FaqItem {
  question: string;
  tamilQuestion: string;
  answer: string;
  tamilAnswer: string;
  isOpen?: boolean;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, HeroComponent, PackageCardComponent, DestinationCardComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  tourService = inject(TourService);
  weatherService = inject(WeatherService);
  translationService = inject(TranslationService);
  chatbotService = inject(AiChatbotService);

  // Selected filter for packages on home
  selectedCategory = signal<string>('all');

  // Testimonials
  testimonials = signal<Testimonial[]>([
    {
      name: 'Karthik & Sneha',
      location: 'Chennai',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      text: 'Our honeymoon in Kodaikanal was unforgettable! The private Shikara boat ride on the misty lake and the candle-lit dinner arranged by Kodaikanal Adventure Tours exceeded our expectations. Driver Murugan anna was so humble and took amazing candid photos!',
      tamilText: 'எங்கள் தேனிலவு சுற்றுலா மிக அற்புதமாக அமைந்தது! பிரத்யேக ஷிகாரா படகு சவாரி மற்றும் டிரைவர் முருகன் அண்ணாவின் கனிவான உபசரிப்பு அருமை. மிகவும் பரிந்துரைக்கிறேன்!',
      tourName: 'Honeymoon Romantic Tour',
      date: 'Visited 2 weeks ago'
    },
    {
      name: 'Dr. Anand Kumar & Family',
      location: 'Bengaluru',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      text: 'Visited Poombarai and Mannavanur with our parents and two kids. Clean Innova cab, zero rash driving on the steep ghat hairpin bends, and seamless forest department passes for Berijam. The AI assistant on their website helped us pick the exact package we needed!',
      tamilText: 'குடும்பத்துடன் பூம்பாறை மற்றும் மன்னவனூர் சென்றோம். சுத்தமான இன்னோவா கார் மற்றும் பாதுகாப்பான மலைப்பாதை டிரைவிங். அருமையான அனுபவம்!',
      tourName: 'Poombarai & Mannavanur Eco Tour',
      date: 'Visited 1 month ago'
    },
    {
      name: 'Pooja Menon & Friends',
      location: 'Kochi',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      text: 'The wilderness ridge tent camping at 7,200 feet was mindblowing! Hot barbecue around the crackling campfire under clear starlit skies, followed by a sunrise trek to Perumal peak. Unmatched mountain hospitality!',
      tamilText: '7,200 அடி உயரத்தில் கூடார கேம்பிங் அனுபவம் வேற லெவல்! நள்ளிரவு கேம்ப்பயர், பார்பிக்யூ மற்றும் சூரிய உதய ட்ரெக் மறக்கவே முடியாது.',
      tourName: 'Wilderness Ridge Camping & Trek',
      date: 'Visited 3 weeks ago'
    }
  ]);

  // Photo Wall Gallery items
  galleryItems = signal([
    {
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
      tag: '#KodaiAdventure',
      caption: 'Mist roll-in at Pillar Rocks'
    },
    {
      image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80',
      tag: '#PineForestTrails',
      caption: 'Sunbeams through tall pines'
    },
    {
      image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=600&q=80',
      tag: '#RidgeCamping',
      caption: 'Stargazing campsite at Poombarai'
    },
    {
      image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80',
      tag: '#PoombaraiStepFarms',
      caption: 'Vibrant emerald terraces'
    },
    {
      image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80',
      tag: '#JeepSafari',
      caption: '4x4 Offroad to Silent Valley'
    },
    {
      image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=600&q=80',
      tag: '#MannavanurLake',
      caption: 'Coracle ride in calm sheep valley'
    }
  ]);

  // Frequently Asked Questions
  faqs = signal<FaqItem[]>([
    {
      question: 'What is the best season to visit Kodaikanal?',
      tamilQuestion: 'கொடைக்கானல் செல்ல சிறந்த பருவகாலம் எது?',
      answer: 'Kodaikanal is pleasant throughout the year. October to March offers crisp mountain chill and clear skies (ideal for viewpoints and trekking). April to June is summer vacation season with blooming flora. July to September brings romantic monsoon mist and overflowing waterfalls.',
      tamilAnswer: 'கொடைக்கானல் ஆண்டு முழுவதும் இதமான காலநிலையைக் கொண்டது. அக்டோபர் முதல் மார்ச் வரை அருமையான பனிக்குளிர் மற்றும் தெளிவான வானிலை. ஏப்ரல் முதல் ஜூன் வரை கோடை விடுமுறை சீசன்.',
      isOpen: true
    },
    {
      question: 'Are Forest Department permits required for Berijam Lake?',
      tamilQuestion: 'பேரிஜம் ஏரி செல்ல வனத்துறை அனுமதி தேவையா?',
      answer: 'Yes, Berijam Lake is a strictly protected eco-reserve with a limited vehicle quota per day. When you book our Forest Tour package, our team handles the entire online E-permit clearance and documentation for your cab seamlessly.',
      tamilAnswer: 'ஆம், பேரிஜம் ஏரி பாதுகாக்கப்பட்ட வனப்பகுதி என்பதால் தினசரி குறிப்பிட்ட வாகனங்களுக்கு மட்டுமே அனுமதி உண்டு. எங்கள் காட்டுப்பகுதி டூர் புக் செய்தால் நாங்களே முழு அனுமதியையும் பெற்றுத் தருவோம்.',
      isOpen: false
    },
    {
      question: 'Do you provide pickup and drop from Madurai or Kodai Road stations?',
      tamilQuestion: 'மதுரை அல்லது கொடை ரோடு ரயில் நிலையத்திலிருந்து பிக்கப் வசதி உள்ளதா?',
      answer: 'Yes! We have dedicated 24/7 station & airport pickup and drop services from Kodai Road, Madurai Junction / Airport, Dindigul, and Coimbatore in private sanitised Sedans, SUVs, and Tempo Travellers.',
      tamilAnswer: 'நிச்சயமாக! கொடை ரோடு, மதுரை, திண்டுக்கல், மற்றும் கோவை நிலையங்களிலிருந்து 24/7 பிக்கப் மற்றும் டிராப் வசதி உள்ளது.',
      isOpen: false
    },
    {
      question: 'Are your tent stay campsites safe for families and couples?',
      tamilQuestion: 'கூடார கேம்பிங் முகாம்கள் குடும்பத்தினருக்கும் தம்பதியருக்கும் பாதுகாப்பானதா?',
      answer: 'Absolutely! Our ridge campsites are private, gated mountain properties with 24/7 on-site caretakers, clean modern European washrooms with hot water, and separate sections for families and couples.',
      tamilAnswer: 'முற்றிலும் பாதுகாப்பானது! எங்களின் கேம்பிங் இடங்கள் வேலி அமைக்கப்பட்ட தனியார் இடங்களில் 24 மணி நேர பாதுகாப்பாளர்களுடன் நவீன சுடுநீர் கழிப்பறை வசதியுடன் உள்ளன.',
      isOpen: false
    },
    {
      question: 'Are there any hidden charges in your taxi tariffs?',
      tamilQuestion: 'உங்கள் டாக்சி கட்டணங்களில் மறைமுக கட்டணங்கள் உண்டா?',
      answer: 'Zero hidden charges. Our tariff quotes clearly specify vehicle rental, driver allowance, fuel, and standard parking. You only pay what was agreed upon.',
      tamilAnswer: 'எந்தவித மறைமுக கட்டணமும் இல்லை. வாகனம், எரிபொருள், ஓட்டுநர் படி அனைத்தும் வெளிப்படையாக முன்கூட்டியே தெரிவிக்கப்படும்.',
      isOpen: false
    }
  ]);

  filterCategory(cat: string) {
    this.selectedCategory.set(cat);
  }

  get filteredPackages() {
    const cat = this.selectedCategory();
    if (cat === 'all') return this.tourService.packages();
    return this.tourService.packages().filter(p => p.category === cat || (cat === 'popular' && p.badge));
  }

  toggleFaq(index: number) {
    this.faqs.update(list => {
      const copy = [...list];
      copy[index].isOpen = !copy[index].isOpen;
      return copy;
    });
  }
}
