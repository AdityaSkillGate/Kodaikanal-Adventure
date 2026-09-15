import { Injectable, signal } from '@angular/core';

export interface CrowdSpot {
  name: string;
  tamilName: string;
  status: 'low' | 'moderate' | 'busy';
  badgeLabel: string;
  tamilBadgeLabel: string;
  crowdPercentage: number;
  recommendation: string;
  tamilRecommendation?: string;
  bestTimeToday: string;
  tamilBestTimeToday?: string;
}

export interface TourSeatStatus {
  tourName: string;
  tamilTourName: string;
  seatsStatus: string;
  tamilSeatsStatus: string;
  state: 'limited' | 'available' | 'full';
  date: string;
}

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  weather = signal({
    temperature: 17,
    unit: '°C',
    condition: 'Misty & Pleasant',
    tamilCondition: 'பனிமூட்டமான இதமான குளிர்',
    high: 20,
    low: 11,
    humidity: 76,
    windSpeed: '12 km/h ENE',
    airQuality: '18 AQI (Pristine)',
    ghatRoadStatus: 'Clear & Smooth Flowing',
    tamilGhatRoadStatus: 'மலைப்பாதை போக்குவரத்து சீரானது',
    updatedAt: 'Updated 10 mins ago'
  });

  sunTracker = signal({
    sunrise: '06:04 AM',
    sunset: '06:18 PM',
    goldenHourPhotography: '05:30 PM - 06:15 PM',
    bestSunsetSpotToday: 'Vattakanal Cliff & Moir Point',
    tamilBestSunsetSpotToday: 'வட்டக்கானல் உச்சி & மோயர் பாயிண்ட்',
    mistProbability: '74% afternoon rolling mist'
  });

  crowdMeter = signal<CrowdSpot[]>([
    {
      name: 'Pine Forest',
      tamilName: 'பைன் காடுகள்',
      status: 'low',
      badgeLabel: '🟢 Less Crowded',
      tamilBadgeLabel: '🟢 அமைதியானது',
      crowdPercentage: 28,
      recommendation: 'Prime time to visit now for quiet walks and sun-ray photos.',
      tamilRecommendation: 'அமைதியான நடைபயிற்சி மற்றும் சூரிய கதிர் புகைப்படங்களுக்கு இதுவே சிறந்த நேரம்.',
      bestTimeToday: 'Now - 11:30 AM',
      tamilBestTimeToday: 'இப்போது - 11:30 AM'
    },
    {
      name: 'Kodai Lake & Promenade',
      tamilName: 'கொடை ஏரி & நடைபாதை',
      status: 'moderate',
      badgeLabel: '🟡 Moderate',
      tamilBadgeLabel: '🟡 மிதமான கூட்டம்',
      crowdPercentage: 54,
      recommendation: 'Short waiting times for paddle and row boats.',
      tamilRecommendation: 'படகு சவாரிக்கு குறைந்த காத்திருப்பு நேரம்.',
      bestTimeToday: '3:30 PM - 5:30 PM',
      tamilBestTimeToday: '3:30 PM - 5:30 PM'
    },
    {
      name: 'Coaker\'s Walk',
      tamilName: 'கோக்கர்ஸ் வாக்',
      status: 'busy',
      badgeLabel: '🔴 Busy',
      tamilBadgeLabel: '🔴 அதிக நெரிசல்',
      crowdPercentage: 82,
      recommendation: 'High tourist footfall; consider visiting during early sunrise.',
      tamilRecommendation: 'அதிக சுற்றுலாப் பயணிகள் கூட்டம்; அதிகாலை சூரிய உதயத்தின் போது செல்வது சிறந்தது.',
      bestTimeToday: 'Post 5:00 PM',
      tamilBestTimeToday: 'மாலை 5:00 மணிக்கு மேல்'
    },
    {
      name: 'Mannavanur Eco Lake',
      tamilName: 'மன்னவனூர் சூழல் ஏரி',
      status: 'low',
      badgeLabel: '🟢 Very Peaceful',
      tamilBadgeLabel: '🟢 அமைதியான சூழல்',
      crowdPercentage: 20,
      recommendation: 'Wide open green meadows with virtually zero rush.',
      tamilRecommendation: 'கூட்டமே இல்லாத பரந்த அமைதியான பச்சை புல்வெளிகள்.',
      bestTimeToday: 'All Day',
      tamilBestTimeToday: 'நாள் முழுவதும்'
    },
    {
      name: 'Pillar Rocks',
      tamilName: 'தூண் பாறைகள்',
      status: 'moderate',
      badgeLabel: '🟡 Moderate',
      tamilBadgeLabel: '🟡 மிதமான கூட்டம்',
      crowdPercentage: 58,
      recommendation: 'Clear visibility before clouds roll in by 1:30 PM.',
      tamilRecommendation: 'மதியம் 1:30 மணிக்குள் மேகங்கள் சூழ்வதற்கு முன் தெளிவான காட்சி.',
      bestTimeToday: '10:00 AM - 1:00 PM',
      tamilBestTimeToday: '10:00 AM - 1:00 PM'
    }
  ]);

  tourSeats = signal<TourSeatStatus[]>([
    {
      tourName: 'Forest Tour (Berijam E-Permit)',
      tamilTourName: 'காட்டுப்பகுதி சுற்றுலா (பேரிஜம்)',
      seatsStatus: 'Only 3 Seats Left',
      tamilSeatsStatus: '3 இடங்கள் மட்டுமே உள்ளன',
      state: 'limited',
      date: 'Tomorrow'
    },
    {
      tourName: 'Poombarai Village & Terraces Tour',
      tamilTourName: 'பூம்பாறை கிராம சுற்றுலா',
      seatsStatus: 'Slots Available',
      tamilSeatsStatus: 'இடங்கள் உள்ளன',
      state: 'available',
      date: 'Tomorrow'
    },
    {
      tourName: 'Wilderness Ridge Camping & BBQ',
      tamilTourName: 'கூடார கேம்பிங் & பார்பிக்யூ',
      seatsStatus: '2 Tents Remaining',
      tamilSeatsStatus: '2 கூடாரங்கள் மட்டுமே',
      state: 'limited',
      date: 'This Weekend'
    },
    {
      tourName: 'Perumal Peak Sunrise Trek',
      tamilTourName: 'பெருமாள் மலை உச்சி ட்ரெக்',
      seatsStatus: 'Available',
      tamilSeatsStatus: 'இடங்கள் உள்ளன',
      state: 'available',
      date: 'Tomorrow Dawn'
    }
  ]);
}
