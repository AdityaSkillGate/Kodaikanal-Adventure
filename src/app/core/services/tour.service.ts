import { Injectable, signal } from '@angular/core';
import { TourPackage, AdventureActivity, Destination, StayAccommodation } from '../models/tour.model';

@Injectable({
  providedIn: 'root'
})
export class TourService {
  // Tour Packages preserving full menu structure from plan.md
  packages = signal<TourPackage[]>([
    {
      id: 'full-day-local',
      title: 'Kodaikanal Full Day Local Tour',
      tamilTitle: 'கொடைக்கானல் முழு நாள் உள்ளூர் சுற்றுலா (Sightseeing)',
      duration: '09:30 AM – 04:00 PM',
      price: 1300,
      originalPrice: 1600,
      rating: 4.9,
      reviewsCount: 384,
      image: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=800&q=80',
      category: 'popular',
      badge: 'Best Seller',
      highlights: [
        'Coakers Walk & Vaigaidam View',
        'Guna Cave & Pillar Rock',
        'Pine Tree Forest & Pambar Falls',
        'Bryant Park, Kodai Lake & Boating'
      ],
      tamilHighlights: [
        'கோக்கர்ஸ் வாக் & வைகை அணை பார்வை',
        'குணா குகை & பில்லர் ராக்ஸ்',
        'பைன் மரக் காடு & பாம்பார் அருவி',
        'பிரையண்ட் பார்க், கொடை ஏரி & படகு சவாரி'
      ],
      description: 'Explore 14 signature landmarks in Kodaikanal with seamless hotel pickup & drop-off. From misty cliff-walks at Coakers Walk to deep rock caverns at Guna Cave, pine forests, cascading waterfalls, and serene boating at Kodai Lake.',
      tamilDescription: 'கொடைக்கானலின் பிரதான 14 சுற்றுலா தலங்கள், பசுமை பள்ளத்தாக்குகள், பைன் காடுகள், மர்ம குகைகள் மற்றும் கொடை ஏரி ஆகியவற்றை உங்கள் ஹோட்டல் பிக்அப்-டிராப் உடன் வசதியான வாகனத்தில் கண்டு ரசியுங்கள்.',
      placesToVisit: [
        'Coakers Walk',
        'Vaigaidam View',
        'Upper Lake View',
        'Moiré Point',
        'Shanthi Valley',
        'Guna Cave (Devils Kitchen)',
        'Pillar Rock',
        'Golf Course',
        'Pambar Falls',
        'Bryant Park',
        'Green Valley View (Suicide Point)',
        'Pine Tree Forest',
        'Kodai Lake',
        'Boating & Shopping'
      ],
      tamilPlacesToVisit: [
        'கோக்கர்ஸ் வாக்',
        'வைகை அணை காட்சி',
        'அப்பர் லேக் வியூ',
        'மோயர் பாயிண்ட்',
        'சாந்தி பள்ளத்தாக்கு',
        'குணா குகை (டெவில்ஸ் கிச்சன்)',
        'பில்லர் ராக்ஸ் (தூண் பாறை)',
        'கோல்ஃப் மைதானம்',
        'பாம்பார் அருவி',
        'பிரையண்ட் பார்க்',
        'கிரீன் வேலி வியூ (சூசைட் பாயிண்ட்)',
        'பைன் மரக் காடு',
        'கொடை ஏரி',
        'படகு சவாரி & ஷாப்பிங்'
      ],
      itinerary: [
        {
          time: '09:30 AM',
          place: 'Coakers Walk',
          tamilPlace: 'கோக்கர்ஸ் வாக்',
          description: 'Scenic pedestrian walkway winding along the edge of steep mountain slopes with mist-covered valley vistas.',
          tamilDescription: 'மலை முகடுகளின் விளிம்பில் அமைந்த அழகிய நடைபாதை, மூடுபனி படர்ந்த சமவெளி & பள்ளத்தாக்கு காட்சி.'
        },
        {
          time: '10:00 AM',
          place: 'Vaigaidam View',
          tamilPlace: 'வைகை அணை காட்சி',
          description: 'Stunning aerial vantage point presenting an expansive vista of the Vaigai Dam reservoir below.',
          tamilDescription: 'சமவெளியில் கம்பீரமாக காட்சியளிக்கும் வைகை அணையின் கண்கவர் வான்வழி பார்வைத் தளம்.'
        },
        {
          time: '10:30 AM',
          place: 'Upper Lake View',
          tamilPlace: 'அப்பர் லேக் வியூ',
          description: 'Iconic photo-stop providing a breathtaking bird’s-eye perspective of the star-shaped Kodai Lake.',
          tamilDescription: 'நட்சத்திர வடிவிலான கொடை ஏரியின் முழுமையான மேலிருந்து பார்க்கும் அருமையான காட்சி.'
        },
        {
          time: '11:00 AM',
          place: 'Moiré Point',
          tamilPlace: 'மோயர் பாயிண்ட்',
          description: 'Historic monument viewpoint and gateway to scenic forest roads with tranquil mountain vistas.',
          tamilDescription: 'பேரிஜம் வனச் சாலை தொடக்கப் பகுதியில் அமைந்துள்ள வரலாற்று சிறப்புமிக்க காட்சி முனை.'
        },
        {
          time: '11:30 AM',
          place: 'Shanthi Valley',
          tamilPlace: 'சாந்தி பள்ளத்தாக்கு',
          description: 'Peaceful valley enveloped in crisp mountain air and rolling green hillside flora.',
          tamilDescription: 'குளிர்ச்சியான தென்றலும் பசுமை நிறைந்த மலைச்சரிவுகளும் கொண்ட அமைதியான பள்ளத்தாக்கு.'
        },
        {
          time: '12:00 PM',
          place: 'Guna Cave (Devils Kitchen)',
          tamilPlace: 'குணா குகை (டெவில்ஸ் கிச்சன்)',
          description: 'Famous cavernous chambers formed between vertical rock formations, surrounded by dramatic pine roots.',
          tamilDescription: 'பிரமாண்ட பாறை இடுக்குகளுக்கு இடையே அமைந்துள்ள புகழ்பெற்ற ஆழமான மர்மக் குகை.'
        },
        {
          time: '12:45 PM',
          place: 'Pillar Rock',
          tamilPlace: 'பில்லர் ராக்ஸ் (தூண் பாறை)',
          description: 'Trio of three towering vertical granite boulders rising 400 feet high amidst drifting clouds.',
          tamilDescription: '400 அடி உயரத்தில் மேகக்கூட்டங்களுக்கு இடையே செங்குத்தாக நிற்கும் மூன்று பிரம்மாண்ட தூண் பாறைகள்.'
        },
        {
          time: '01:15 PM',
          place: 'Golf Course',
          tamilPlace: 'கோல்ஃப் மைதானம்',
          description: 'Expansive velvety rolling golf greens followed by a refreshing lunch break.',
          tamilDescription: 'பசுமையான கோல்ஃப் புல்வெளி பார்வை மற்றும் சுவையான மதிய உணவு இடைவேளை.'
        },
        {
          time: '02:00 PM',
          place: 'Pambar Falls',
          tamilPlace: 'பாம்பார் அருவி',
          description: 'Crisp tiered mountain waterfall cascading smoothly over terraced rock steps (Liril Falls).',
          tamilDescription: 'பாறைகளின் மீது தவழ்ந்து இறங்கும் கண்கவர் இயற்கை நீர்வீழ்ச்சி (லிரில் ஃபால்ஸ்).'
        },
        {
          time: '02:30 PM',
          place: 'Green Valley View (Suicide Point)',
          tamilPlace: 'கிரீன் வேலி வியூ (சூசைட் பாயிண்ட்)',
          description: 'Sheer vertical drop of over 5,000 feet offering an awe-inspiring deep panorama of Vaigai valley.',
          tamilDescription: '5000 அடி ஆழமான செங்குத்துப் பள்ளத்தாக்கும் மெய்சிலிர்க்க வைக்கும் மலைக்காட்சியும்.'
        },
        {
          time: '03:00 PM',
          place: 'Pine Tree Forest',
          tamilPlace: 'பைன் மரக் காடு',
          description: 'Towering dense pine forest with soft pine needle beds, famous for tranquil walks and photography.',
          tamilDescription: 'விண்ணை முட்டும் உயரமான பைன் மரங்களின் அழகிய காடு, அமைதியான நடை மற்றும் புகைப்படங்களுக்கு உகந்தது.'
        },
        {
          time: '03:30 PM',
          place: 'Bryant Park',
          tamilPlace: 'பிரையண்ட் பார்க்',
          description: 'Renowned 20-acre landscaped botanical garden showcasing vibrant hybrid flower blooms and glasshouse.',
          tamilDescription: 'வண்ண வண்ண மலர்கள், ரோஜா தோட்டம் மற்றும் கண்ணாடி மாளிகை கொண்ட 20 ஏக்கர் புகழ்பெற்ற பூங்கா.'
        },
        {
          time: '04:00 PM',
          place: 'Kodai Lake',
          tamilPlace: 'கொடை ஏரி',
          description: 'The iconic star-shaped lake nestled in the heart of town with pleasant pedestrian boulevards.',
          tamilDescription: 'கொடைக்கானலின் இதயப்பகுதியான புகழ்பெற்ற அமைதியான நட்சத்திர ஏரி.'
        },
        {
          time: '04:00 PM',
          place: 'Boating & Shopping',
          tamilPlace: 'படகு சவாரி & ஷாப்பிங்',
          description: 'Serene row/pedal boating on the calm waters followed by shopping for artisan homemade chocolates, eucalyptus oil, and hill spices.',
          tamilDescription: 'அமைதியான படகு சவாரி மற்றும் ஹோம்மேட் சாக்லேட், நீலகிரி தைலம், வாசனைத் திரவியங்கள் ஷாப்பிங்.'
        }
      ],
      included: [
        'Pickup and drop-off from your hotel in Kodaikanal',
        'Experienced driver or guide',
        'Comfortable cab/car for transportation',
        'Package Inclusion: Only Transportation'
      ],
      tamilIncluded: [
        'கொடைக்கானலில் உங்கள் ஹோட்டலில் பிக்அப் மற்றும் டிராப் வசதி',
        'அனுபவமிக்க ஓட்டுநர் அல்லது வழிகாட்டி',
        'சுற்றுலாவுக்கு வசதியான சொகுசு கார் / வாகனம்',
        'பேக்கேஜ் உள்ளடக்கம்: போக்குவரத்து மட்டும் (Only Transportation)'
      ],
      excluded: [
        'Entrance/Guide Charge',
        'Boating & Shopping expenses',
        'Food & personal expenses'
      ],
      tamilExcluded: [
        'நுழைவுக் கட்டணம் / வழிகாட்டி கட்டணம்',
        'படகு சவாரி & ஷாப்பிங் செலவுகள்',
        'உணவு மற்றும் தனிப்பட்ட செலவுகள்'
      ],
      cancellationPolicy: [
        '15 days before scheduled arrival – 90% refund',
        '8 – 14 days before scheduled arrival – 50% refund',
        '7 days or less – no refund'
      ],
      tamilCancellationPolicy: [
        'பயண தேதிக்கு 15 நாட்களுக்கு முன் – 90% கட்டணத் திரும்பப்பெறுதல்',
        'பயண தேதிக்கு 8 முதல் 14 நாட்களுக்குள் – 50% கட்டணத் திரும்பப்பெறுதல்',
        'பயண தேதிக்கு 7 நாட்களுக்குள் – கட்டணம் திரும்பப்பெறப்படாது (No refund)'
      ],
      tariff: {
        sharing: {
          offSeason: 'Rs. 250/- Per Person',
          season: 'Rs. 300/- Per Person',
          vehicle: '20 Seater Coach'
        },
        carsHalfSeason: [
          { vehicle: 'Indica', price: 1300, capacity: '4 Pax' },
          { vehicle: 'Etios / Dzire', price: 1500, capacity: '4 Pax' },
          { vehicle: 'Innova / Xylo', price: 2200, capacity: '7-8 Pax' },
          { vehicle: 'Tempo Traveller', price: 3000, capacity: '12-14 Pax' },
          { vehicle: '21 Seats Mini Bus', price: 3500, capacity: '21 Pax' }
        ],
        carsSeason: [
          { vehicle: 'Indica', price: 1600, capacity: '4 Pax' },
          { vehicle: 'Etios / Dzire', price: 1800, capacity: '4 Pax' },
          { vehicle: 'Innova / Xylo', price: 2500, capacity: '7-8 Pax' },
          { vehicle: 'Tempo Traveller', price: 2800, capacity: '12-14 Pax' },
          { vehicle: '21 Seats Mini Bus', price: 3000, capacity: '21 Pax' }
        ]
      }
    },
    {
      id: 'forest-tour',
      title: 'Kodaikanal Forest Tour',
      tamilTitle: 'கொடைக்கானல் காட்டுப்பகுதி & பேரிஜம் ஏரி சுற்றுலா',
      duration: '09:30 AM – 04:00 PM',
      price: 1300,
      originalPrice: 1600,
      rating: 4.95,
      reviewsCount: 290,
      image: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=800&q=80',
      category: 'forest',
      badge: 'Eco Special',
      highlights: [
        'Silent Valley View & Caps Fly Point',
        'Moier Viewpoint & Fire Watching Tower',
        'Mathikettan Forest & Medicinal Plantation',
        'Berijam Lake Exclusive Access'
      ],
      tamilHighlights: [
        'சைலண்ட் வேலி & தொப்பி பறக்கும் முனை',
        'மோயர் பாயிண்ட் & தீ கண்காணிப்பு கோபுரம்',
        'மதிகெட்டான் சோலை & மூலிகைப் பண்ணை',
        'பேரிஜம் ஏரி பிரத்யேக காட்சி & வருகை'
      ],
      description: 'Discover the charm of the Western Ghats with our exclusive Kodaikanal Forest Tour. Journey through protected pine sanctuaries, scenic viewpoints, Silent Valley, Caps Fly Point, Mathikettan Shola Forest, and the serene Berijam Lake in comfortable vehicles with hotel pickup and drop-off.',
      tamilDescription: 'கொடைக்கானலின் அழகிய வனப்பகுதி, அமைதியான சைலண்ட் வேலி, தொப்பி பறக்கும் பள்ளத்தாக்கு, மதிகெட்டான் சோலை மற்றும் பேரிஜம் ஏரியை உங்கள் ஹோட்டல் பிக்அப்-டிராப் உடன் வசதியான வாகனத்தில் கண்டு ரசியுங்கள்.',
      placesToVisit: [
        'Moier viewpoint',
        'Green mountain view Fire watching tower',
        'Silent valley view',
        'Caps play view',
        'Mathikettan forest',
        'Medicinal plantation',
        'Berijam lake view',
        'Berijam lake',
        'Kodai City Drop'
      ],
      tamilPlacesToVisit: [
        'மோயர் காட்சி முனை',
        'பசுமை மலை & தீ கண்காணிப்பு கோபுரம்',
        'அமைதிப் பள்ளத்தாக்கு காட்சி',
        'கேப்ஸ் பிளை வியூ (தொப்பி பறக்கும் பள்ளத்தாக்கு)',
        'மதிகெட்டான் சோலை',
        'மூலிகைத் தாவரப் பண்ணை',
        'பேரிஜம் ஏரி காட்சி',
        'பேரிஜம் ஏரி',
        'கொடை நகரில் டிராப்'
      ],
      itinerary: [
        {
          time: '09:30 AM',
          place: 'Moier viewpoint',
          tamilPlace: 'மோயர் காட்சி முனை',
          description: 'Historic scenic overlook marking the entry gate to the protected forest sanctuary with breathtaking mountain views.',
          tamilDescription: 'பாதுகாக்கப்பட்ட வனச் சரணாலயத்தின் நுழைவுப் பகுதியில் அமைந்துள்ள வரலாற்று சிறப்புமிக்க காட்சி முனை.'
        },
        {
          time: '10:15 AM',
          place: 'Green mountain view Fire watching tower',
          tamilPlace: 'பசுமை மலை & தீ கண்காணிப்பு கோபுரம்',
          description: 'Panoramic vantage tower used by forest rangers offering 360-degree vistas of untouched Western Ghats canopy.',
          tamilDescription: 'அடர்ந்த மேற்கு தொடர்ச்சி மலைக் காடுகளை 360 டிகிரியில் கண்காணிக்கும் வனத்துறை தீ கண்காணிப்பு கோபுரம்.'
        },
        {
          time: '11:00 AM',
          place: 'Silent valley view',
          tamilPlace: 'அமைதிப் பள்ளத்தாக்கு காட்சி',
          description: 'Deep, sheer mist-filled canyon drop offering absolute silence and pristine unpolluted mountain breezes.',
          tamilDescription: 'மூடுபனி படர்ந்த ஆழமான பள்ளத்தாக்கு, அமைதியான சூழல் மற்றும் சிலிர்ப்பூட்டும் மலைக் காற்று.'
        },
        {
          time: '11:45 AM',
          place: 'Caps play view',
          tamilPlace: 'கேப்ஸ் பிளை வியூ (தொப்பி பறக்கும் பள்ளத்தாக்கு)',
          description: 'Unique natural aerodynamic updraft point where light objects thrown into the valley fly straight back up.',
          tamilDescription: 'பள்ளத்தாக்கில் இலகுவான பொருட்களை எறிந்தால் காற்று மேல்நோக்கி திருப்பி வீசும் அதிசய காற்று முனை.'
        },
        {
          time: '12:30 PM',
          place: 'Mathikettan forest',
          tamilPlace: 'மதிகெட்டான் சோலை',
          description: 'Dense evergreen shola forest steeped in folklore with towering trees, lichen-draped branches, and wildlife sightings.',
          tamilDescription: 'அரிய வகை மூலிகை மரங்கள் மற்றும் வனவிலங்குகள் நிறைந்த அடர்ந்த பசுமை மாறா மதிகெட்டான் சோலை.'
        },
        {
          time: '01:15 PM',
          place: 'Medicinal plantation',
          tamilPlace: 'மூலிகைத் தாவரப் பண்ணை',
          description: 'Government-maintained aromatic herb plantation followed by a peaceful hill-station packed lunch break.',
          tamilDescription: 'நறுமண மூலிகைச் செடிகள் வளர்க்கப்படும் பண்ணை உலா மற்றும் அமைதியான மதிய உணவு இடைவேளை.'
        },
        {
          time: '02:00 PM',
          place: 'Berijam lake view',
          tamilPlace: 'பேரிஜம் ஏரி காட்சி',
          description: 'Scenic high-altitude overlook peering down at the azure blue waters of Berijam Lake nestled among pine woods.',
          tamilDescription: 'பைன் மரங்களுக்கு நடுவே நீல நிறத்தில் பளபளக்கும் பேரிஜம் ஏரியின் அழகிய மேலிருந்து பார்க்கும் காட்சி.'
        },
        {
          time: '02:45 PM',
          place: 'Berijam lake',
          tamilPlace: 'பேரிஜம் ஏரி',
          description: 'Pristine high-altitude fresh water lake surrounded by virgin acacia forest, with fresh mountain air and chirping birds.',
          tamilDescription: 'மனித நடமாட்டம் குறைந்த தூய்மையான குடிநீர் ஏரி, அமைதியான வன அனுபவம்.'
        },
        {
          time: '04:00 PM',
          place: 'Kodai City Drop',
          tamilPlace: 'கொடை நகரில் டிராப்',
          description: 'Comfortable return journey from the eco-zone with safe drop-off at your hotel or Kodai town center.',
          tamilDescription: 'அமைதியான வனச் சுற்றுலாவை முடித்துக் கொண்டு உங்கள் ஹோட்டல் அல்லது கொடைக்கானல் நகர மையத்தில் டிராப் வசதி.'
        }
      ],
      included: [
        'Pickup and drop-off from your hotel in Kodaikanal',
        'Experienced driver or guide',
        'Comfortable cab/car for transportation',
        'Package Inclusion: Only Transportation'
      ],
      tamilIncluded: [
        'கொடைக்கானலில் உங்கள் ஹோட்டலில் பிக்அப் மற்றும் டிராப் வசதி',
        'அனுபவமிக்க ஓட்டுநர் அல்லது வழிகாட்டி',
        'சுற்றுலாவுக்கு வசதியான சொகுசு கார் / வாகனம்',
        'பேக்கேஜ் உள்ளடக்கம்: போக்குவரத்து மட்டும் (Only Transportation)'
      ],
      excluded: [
        'Entrance/Guide Charge',
        'Food & personal expenses',
        'Boating & Shopping expenses'
      ],
      tamilExcluded: [
        'சுற்றுலா தல நுழைவுக் கட்டணம் / வழிகாட்டி கட்டணம்',
        'உணவு மற்றும் தனிப்பட்ட செலவுகள்',
        'படகு சவாரி & ஷாப்பிங் செலவுகள்'
      ],
      cancellationPolicy: [
        '15 days before scheduled arrival – 90% refund',
        '8 – 14 days before scheduled arrival – 50% refund',
        '7 days or less – no refund'
      ],
      tamilCancellationPolicy: [
        'பயண தேதிக்கு 15 நாட்களுக்கு முன் – 90% கட்டணத் திரும்பப்பெறுதல்',
        'பயண தேதிக்கு 8 முதல் 14 நாட்களுக்குள் – 50% கட்டணத் திரும்பப்பெறுதல்',
        'பயண தேதிக்கு 7 நாட்களுக்குள் – கட்டணம் திரும்பப்பெறப்படாது (No refund)'
      ],
      tariff: {
        sharing: {
          offSeason: 'Rs. 250/- Per Person',
          season: 'Rs. 300/- Per Person',
          vehicle: '20 Seater Coach'
        },
        carsHalfSeason: [
          { vehicle: 'Indica', price: 1300, capacity: '4 Pax' },
          { vehicle: 'Etios / Indica', price: 1500, capacity: '4 Pax' },
          { vehicle: 'Innova / Xylo', price: 2200, capacity: '7-8 Pax' },
          { vehicle: 'Tempo Traveller', price: 3000, capacity: '12-14 Pax' },
          { vehicle: '21 Seats Mini Bus', price: 3500, capacity: '21 Pax' }
        ],
        carsSeason: [
          { vehicle: 'Indica', price: 1600, capacity: '4 Pax' },
          { vehicle: 'Etios / Indica', price: 1800, capacity: '4 Pax' },
          { vehicle: 'Innova / Xylo', price: 2500, capacity: '7-8 Pax' },
          { vehicle: 'Tempo Traveller', price: 2800, capacity: '12-14 Pax' },
          { vehicle: '21 Seats Mini Bus', price: 3000, capacity: '21 Pax' }
        ]
      }
    },
    {
      id: 'village-tour',
      title: 'Kodaikanal Village Tour (Mannavanur & Poombarai)',
      tamilTitle: 'கொடைக்கானல் கிராமச் சுற்றுலா (Village Tour)',
      duration: '09:30 AM – 04:30 PM',
      price: 1800,
      originalPrice: 2200,
      rating: 4.88,
      reviewsCount: 312,
      image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
      category: 'village',
      badge: 'Scenic Village Circuit',
      highlights: [
        'Pine Tree Forest & Gudar Falls View',
        'Palani Hill View & Natural Forest View',
        'Kuzandhai Velappar Murugan Temple & 3000 Years Old Temple',
        'Mannavanur Lake, Sheep Farm & Solar Observatory'
      ],
      tamilHighlights: [
        'பைன் மரக் காடு & குண்டாறு அருவி பார்வை',
        'பழனி மலைக் காட்சி & இயற்கை வனக் காட்சி',
        'குழந்தை வேலப்பர் முருகன் கோவில் & 3000 வருட பழமையான கோவில்',
        'மன்னவனூர் ஏரி, செம்மறி ஆட்டு பண்ணை & சூரிய வானியல் ஆய்வகம்'
      ],
      description: 'Embark on an authentic countryside exploration through Kodaikanal’s scenic mountain villages, ancient temple heritage, and rolling meadows. Visit 14 signature attractions including Pine Tree Forest, Gudar Falls View, Palani Hill View, sacred Poombarai temples, Mannavanur Eco Lake, the National Sheep Farm, and Solar Observatory with comfortable cab transport and hotel pickup & drop.',
      tamilDescription: 'கொடைக்கானலின் எழில்மிகு கிராமங்கள், பழமையான கோவில்கள், படிநிலைப் பண்ணைகள் மற்றும் அழகிய மன்னவனூர் ஏரி ஆகியவற்றை கண்டு ரசிக்க 14 முக்கிய இடங்கள் அடங்கிய கிராமச் சுற்றுலா பேக்கேஜ். உங்கள் ஹோட்டல் பிக்அப் மற்றும் டிராப் உடன் வசதியான வாகனத்தில் பயணம் செய்யுங்கள்.',
      placesToVisit: [
        'Pine tree forest',
        'Gudar falls view',
        'Natural forest view',
        'Palani hill view',
        'Mahalaxmi temple',
        'Kodai shirdi sai Baba temple',
        'Kuzandhai velappar Murugan temple',
        '3000years old temple',
        'Hot lake view',
        'Cine shooting point',
        'Sheep farm national resource center',
        'Mannavanur lake',
        'Solar observatory',
        'Kodai Lake or City Drop'
      ],
      tamilPlacesToVisit: [
        'பைன் மரக் காடு (Pine Tree Forest)',
        'குண்டாறு அருவி பார்வை (Gudar Falls View)',
        'இயற்கை வனக் காட்சி (Natural Forest View)',
        'பழனி மலைக் காட்சி (Palani Hill View)',
        'ஸ்ரீ மகாலக்ஷ்மி கோவில் (Mahalaxmi Temple)',
        'கொடை சீரடி சாய்பாபா கோவில் (Kodai Shirdi Sai Baba Temple)',
        'பூம்பாறை குழந்தை வேலப்பர் முருகன் கோவில் (Kuzandhai Velappar Murugan Temple)',
        '3000 வருட பழமையான கோவில் (3000 Years Old Temple)',
        'ஹாட் லேக் பார்வை (Hot Lake View)',
        'திரைப்பட படப்பிடிப்பு முனை (Cine Shooting Point)',
        'செம்மறி ஆட்டு பண்ணை தேசிய ஆராய்ச்சி மையம் (Sheep Farm National Resource Center)',
        'மன்னவனூர் ஏரி (Mannavanur Lake)',
        'சூரிய வானியல் ஆய்வகம் (Solar Observatory)',
        'கொடை ஏரி அல்லது நகரில் டிராப் (Kodai Lake or City Drop)'
      ],
      itinerary: [
        {
          time: '09:30 AM',
          place: 'Pine tree forest',
          tamilPlace: 'பைன் மரக் காடு',
          description: 'Majestic towering pine tree woods offering peaceful woodland shade, cool mountain air, and picturesque photo spots.',
          tamilDescription: 'வானுயர்ந்த அடர்ந்த பைன் மரங்களின் குளிர்ந்த நிழல், புதிய நறுமணக் காற்று மற்றும் புகைப்படங்கள் எடுக்க அருமையான இடம்.'
        },
        {
          time: '10:00 AM',
          place: 'Gudar falls view',
          tamilPlace: 'குண்டாறு அருவி பார்வை',
          description: 'Spectacular cliff-side vantage point presenting a breathtaking distant view of the cascading Gundar / Gudar waterfall.',
          tamilDescription: 'மலைகளுக்கு நடுவே இயற்கை எழிலோடு ஆர்ப்பரித்துக் கொட்டும் குண்டாறு அருவியின் தொலைதூர கண்கவர் பார்வை.'
        },
        {
          time: '10:25 AM',
          place: 'Natural forest view',
          tamilPlace: 'இயற்கை வனக் காட்சி',
          description: 'Untouched evergreen Shola forest panoramas showcasing the pristine biodiverse ecosystem of the Western Ghats.',
          tamilDescription: 'மேற்குத் தொடர்ச்சி மலையின் அடர்ந்த இயற்கை காடுகளையும் பசுமை மாறா பள்ளத்தாக்குகளையும் ரசிக்கும் தளம்.'
        },
        {
          time: '10:50 AM',
          place: 'Palani hill view',
          tamilPlace: 'பழனி மலைக் காட்சி',
          description: 'High-altitude overlook providing sweeping views of the sacred Palani temple hills and surrounding plains below.',
          tamilDescription: 'புனித பழனி மலைகளையும் அடிவார சமவெளி கிராமங்களையும் தெளிவாக காணக்கூடிய பிரமிக்க வைக்கும் காட்சி முனை.'
        },
        {
          time: '11:15 AM',
          place: 'Mahalaxmi temple',
          tamilPlace: 'ஸ்ரீ மகாலக்ஷ்மி கோவில்',
          description: 'Serene temple dedicated to Goddess Mahalakshmi nestled on the scenic hillside, offering tranquil spiritual energy.',
          tamilDescription: 'அமைதியான கிராம மலைச் சரிவில் அமைந்துள்ள அருள்மிகு மகாலக்ஷ்மி கோவில் மற்றும் ஆன்மீக தரிசனம்.'
        },
        {
          time: '11:45 AM',
          place: 'Kodai shirdi sai Baba temple',
          tamilPlace: 'கொடை சீரடி சாய்பாபா கோவில்',
          description: 'Peaceful devotional sanctuary offering meditation and blessings amidst cool mountain breezes and flowering gardens.',
          tamilDescription: 'குளிர்ந்த மலைச் சூழலில் தியானம் மற்றும் அமைதியான பிரார்த்தனைக்கு ஏற்ற புகழ்பெற்ற கொடை சீரடி சாய்பாபா திருக்கோவில்.'
        },
        {
          time: '12:15 PM',
          place: 'Kuzandhai velappar Murugan temple',
          tamilPlace: 'குழந்தை வேலப்பர் முருகன் கோவில்',
          description: 'Centuries-old sacred temple dedicated to Lord Murugan in Poombarai village, believed to have been consecrated by sage Bogar.',
          tamilDescription: 'போகர் சித்தரின் திருக்கரங்களால் பிரதிஷ்டை செய்யப்பட்டதாக நம்பப்படும் புகழ்பெற்ற பூம்பாறை குழந்தை வேலப்பர் கோவில்.'
        },
        {
          time: '12:45 PM',
          place: '3000years old temple',
          tamilPlace: '3000 வருட பழமையான கோவில்',
          description: 'Ancient stone temple heritage site in Poombarai valley showcasing centuries-old Dravidian architecture and cultural legacy.',
          tamilDescription: 'பூம்பாறை பள்ளத்தாக்கில் 3000 ஆண்டுகள் பழமை வாய்ந்த வரலாற்று சிறப்புமிக்க கல்வெட்டுகள் மற்றும் பாரம்பரிய திராவிட கலைநயம்.'
        },
        {
          time: '01:30 PM',
          place: 'Hot lake view',
          tamilPlace: 'ஹாட் லேக் பார்வை',
          description: 'Captivating panoramic view of the pristine geothermal/warm water body surrounded by lush terrace crops and rolling ridges.',
          tamilDescription: 'மலைச் சரிவுகளுக்கு நடுவே அமைந்துள்ள அழகிய ஹாட் லேக் நீர்நிலையின் எழில் கொஞ்சும் காட்சி முனை.'
        },
        {
          time: '02:00 PM',
          place: 'Cine shooting point',
          tamilPlace: 'திரைப்பட படப்பிடிப்பு முனை',
          description: 'Famous verdant green meadows and rolling hills popular in Indian cinema for scenic movie shoots and photography.',
          tamilDescription: 'பிரபல திரைப்படங்களின் காட்சிகள் படமாக்கப்பட்ட பரந்த பசுமைப் புல்வெளி மற்றும் புகைப்படங்களுக்கு சிறந்த இடம்.'
        },
        {
          time: '02:30 PM',
          place: 'Sheep farm national resource center',
          tamilPlace: 'செம்மறி ஆட்டு பண்ணை தேசிய ஆராய்ச்சி மையம்',
          description: 'Southern Regional Research Centre (SRRC) sprawling across 1,000 acres, home to specialized high-altitude sheep and rabbits.',
          tamilDescription: 'மத்திய அரசின் தேசிய ஆராய்ச்சி மையமான 1,000 ஏக்கர் பரப்பளவிலான செம்மறி ஆடுகள் மற்றும் முயல்கள் ஆராய்ச்சி பண்ணை உலா.'
        },
        {
          time: '03:00 PM',
          place: 'Mannavanur lake',
          tamilPlace: 'மன்னவனூர் ஏரி',
          description: 'Idyllic high-altitude eco-tourism lake offering coracle boat rides, horse riding, and serene pine lakeside strolls.',
          tamilDescription: 'சுற்றுச்சூழல் பாதுகாப்பு நிறைந்த அழகிய மன்னவனூர் ஏரி, பரிசல் படகு சவாரி, குதிரை சவாரி மற்றும் அமைதியான நடைபாதை.'
        },
        {
          time: '03:50 PM',
          place: 'Solar observatory',
          tamilPlace: 'சூரிய வானியல் ஆய்வகம்',
          description: 'Premier 100+ year old astrophysical observatory established in 1899, perched on the highest crest with panoramic vistas.',
          tamilDescription: '1899 ஆம் ஆண்டு நிறுவப்பட்ட இந்தியாவின் பழமையான சர்வதேச புகழ் பெற்ற சூரிய மற்றும் வான்வெளி அறிவியல் ஆய்வகம்.'
        },
        {
          time: '04:30 PM',
          place: 'Kodai Lake or City Drop',
          tamilPlace: 'கொடை ஏரி அல்லது நகரில் டிராப்',
          description: 'Pleasant return drive concluding your village tour with drop-off at Kodai Lake for evening relaxation or your hotel.',
          tamilDescription: 'அழகிய கிராமச் சுற்றுலாவை நிறைவு செய்து மாலை நேர படகு சவாரிக்கு கொடை ஏரி அல்லது உங்கள் ஹோட்டலில் பாதுகாப்பான டிராப்.'
        }
      ],
      included: [
        'Pickup and drop-off from your hotel in Kodaikanal',
        'Experienced driver or guide',
        'Comfortable cab/car for transportation',
        'Package Inclusion: Only Transportation'
      ],
      tamilIncluded: [
        'கொடைக்கானலில் உங்கள் ஹோட்டலில் பிக்அப் மற்றும் டிராப் வசதி',
        'அனுபவமிக்க ஓட்டுநர் அல்லது வழிகாட்டி',
        'சுற்றுலாவுக்கு வசதியான சொகுசு கார் / வாகனம்',
        'பேக்கேஜ் உள்ளடக்கம்: போக்குவரத்து மட்டும் (Only Transportation)'
      ],
      excluded: [
        'Entrance/Guide Charge',
        'Food & personal expenses',
        'Boating & Shopping expenses'
      ],
      tamilExcluded: [
        'சுற்றுலா தல நுழைவுக் கட்டணம் / வழிகாட்டி கட்டணம்',
        'உணவு மற்றும் தனிப்பட்ட செலவுகள்',
        'படகு சவாரி & ஷாப்பிங் செலவுகள்'
      ],
      cancellationPolicy: [
        '15 days before scheduled arrival – 90% refund',
        '8 – 14 days before scheduled arrival – 50% refund',
        '7 days or less – no refund'
      ],
      tamilCancellationPolicy: [
        'பயண தேதிக்கு 15 நாட்களுக்கு முன் – 90% கட்டணத் திரும்பப்பெறுதல்',
        'பயண தேதிக்கு 8 முதல் 14 நாட்களுக்குள் – 50% கட்டணத் திரும்பப்பெறுதல்',
        'பயண தேதிக்கு 7 நாட்களுக்குள் – கட்டணம் திரும்பப்பெறப்படாது (No refund)'
      ],
      tariff: {
        sharing: {
          offSeason: 'Rs. 300/- Per Person',
          season: 'Rs. 350/- Per Person',
          vehicle: '20 Seater Coach'
        },
        carsHalfSeason: [
          { vehicle: 'Indica', price: 1800, capacity: '4 Pax' },
          { vehicle: 'Etios / Dzire', price: 2000, capacity: '4 Pax' },
          { vehicle: 'Innova / Xylo', price: 2800, capacity: '7-8 Pax' },
          { vehicle: 'Tempo Traveller', price: 3800, capacity: '12-14 Pax' },
          { vehicle: '21 Seats Mini Bus', price: 4500, capacity: '21 Pax' }
        ],
        carsSeason: [
          { vehicle: 'Indica', price: 2200, capacity: '4 Pax' },
          { vehicle: 'Etios / Dzire', price: 2500, capacity: '4 Pax' },
          { vehicle: 'Innova / Xylo', price: 3200, capacity: '7-8 Pax' },
          { vehicle: 'Tempo Traveller', price: 4200, capacity: '12-14 Pax' },
          { vehicle: '21 Seats Mini Bus', price: 5000, capacity: '21 Pax' }
        ]
      }
    },
    {
      id: 'park-tours',
      title: 'Kodaikanal Park Tours',
      tamilTitle: 'கொடைக்கானல் பார்க் டூர் (Park & Local Sightseeing)',
      duration: '09:30 AM – 04:00 PM',
      price: 1300,
      originalPrice: 1600,
      rating: 4.85,
      reviewsCount: 198,
      image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80',
      category: 'popular',
      badge: 'Popular Pick',
      highlights: [
        'Kurinji Andavar Temple & Palani View',
        'Jain Temple Spiritual Sanctuary',
        'Kodai City Panoramic Viewpoint',
        'Chettiyar Park & Kodai Lake Drop'
      ],
      tamilHighlights: [
        'குறிஞ்சி ஆண்டவர் கோவில் & பழனி காட்சி',
        'ஜெயின் கோவில் கலைநயமிக்க ஆலயம்',
        'கொடை சிட்டி வியூ உன்னத பார்வை',
        'செட்டியார் பூங்கா & கொடை ஏரி வருகை'
      ],
      description: 'Discover the "Princess of Hill Stations" with our Kodaikanal Park Tour package, designed to offer you a perfect blend of nature, tranquility, and adventure. Explore Kurinji Andavar Temple, Palani View, Jain Temple, Kodai City View, Chettiyar Park, and serene Kodai Lake in a comfortable sanitized cab with hotel pickup and drop-off.',
      tamilDescription: 'கொடைக்கானலின் புகழ்பெற்ற குறிஞ்சி ஆண்டவர் முருகன் கோவில், பழனி பார்வைத் தளம், சமணர் கோவில், கொடை சிட்டி வியூ, செட்டியார் பூங்கா மற்றும் கொடை ஏரியை உங்கள் ஹோட்டல் பிக்அப்-டிராப் உடன் வசதியான வாகனத்தில் கண்டு ரசியுங்கள்.',
      placesToVisit: [
        'Kurinji Andaver Temple',
        'Palani View',
        'Jain Temple',
        'Kodai City View',
        'Chettiyar Park',
        'Kodai Lake Drop'
      ],
      tamilPlacesToVisit: [
        'குறிஞ்சி ஆண்டவர் கோவில்',
        'பழனி பார்வைத் தளம்',
        'ஜெயின் கோவில்',
        'கொடை சிட்டி வியூ',
        'செட்டியார் பூங்கா',
        'கொடை ஏரி வருகை'
      ],
      itinerary: [
        {
          time: '09:30 AM',
          place: 'Kurinji Andaver Temple',
          tamilPlace: 'குறிஞ்சி ஆண்டவர் கோவில்',
          description: 'Historic hilltop temple dedicated to Lord Murugan, famous for Kurinji flowers that bloom every 12 years with majestic mountain vistas.',
          tamilDescription: '12 ஆண்டுகளுக்கு ஒருமுறை பூக்கும் குறிஞ்சி மலருக்கு பெயர் பெற்ற வரலாற்று சிறப்புமிக்க முருகன் கோவில் தரிசனம்.'
        },
        {
          time: '10:30 AM',
          place: 'Palani View',
          tamilPlace: 'பழனி பார்வைத் தளம்',
          description: 'Breathtaking panoramic cliff lookout offering a bird\'s-eye view of the northern plains and the holy Palani hills.',
          tamilDescription: 'வடக்கு சமவெளிகள் மற்றும் பழனி மலையின் கண்கவர் வான்வழி காட்சியை வழங்கும் அருமையான பார்வைத் தளம்.'
        },
        {
          time: '11:30 AM',
          place: 'Jain Temple',
          tamilPlace: 'ஜெயின் கோவில்',
          description: 'Peaceful white marble architectural sanctuary known for its soothing spiritual calm and tranquil surroundings.',
          tamilDescription: 'அமைதியான சூழல் மற்றும் கலை நயமிக்க பளிங்கு கட்டிடக்கலை கொண்ட வழிபாட்டுத் தலம்.'
        },
        {
          time: '12:30 PM',
          place: 'Kodai City View & Lunch Break',
          tamilPlace: 'கொடை சிட்டி வியூ & மதிய உணவு',
          description: 'Elevated scenic vantage point overlooking the entire cityscape of Kodaikanal followed by a relaxing hill-station lunch.',
          tamilDescription: 'பசுமை மலைகளுக்கு நடுவே அமைந்த கொடைக்கானல் நகர அழகை ரசிக்கும் காட்சி முனை மற்றும் மதிய உணவு.'
        },
        {
          time: '01:30 PM',
          place: 'Chettiyar Park',
          tamilPlace: 'செட்டியார் பூங்கா',
          description: 'Tranquil landscaped hillside botanical park adorned with colorful exotic flowers, green lawns, and quiet walking trails.',
          tamilDescription: 'அரிய வகை மலர்கள், பசுமையான புல்வெளிகள் மற்றும் அமைதியான நடைபாதைகள் கொண்ட இயற்கை பூங்கா.'
        },
        {
          time: '03:30 PM',
          place: 'Kodai Lake Drop',
          tamilPlace: 'கொடை ஏரி வருகை',
          description: 'Scenic drop at the centerpiece star-shaped Kodai Lake for evening lakeside strolls, cycling, or pedal boating and shopping.',
          tamilDescription: 'மாலையில் அமைதியான நடைபயிற்சி, சைக்கிள் சவாரி, படகு ஓட்டுதல் அல்லது ஷாப்பிங் செய்ய கொடை ஏரியில் டிராப் வசதி.'
        }
      ],
      included: [
        'Pickup and drop-off from your hotel in Kodaikanal',
        'Experienced driver or guide',
        'Comfortable cab/car for transportation',
        'Package Inclusion: Only Transportation'
      ],
      tamilIncluded: [
        'கொடைக்கானலில் உங்கள் ஹோட்டலில் பிக்அப் மற்றும் டிராப் வசதி',
        'அனுபவமிக்க ஓட்டுநர் அல்லது வழிகாட்டி',
        'சுற்றுலாவுக்கு வசதியான சொகுசு கார் / வாகனம்',
        'பேக்கேஜ் உள்ளடக்கம்: போக்குவரத்து மட்டும் (Only Transportation)'
      ],
      excluded: [
        'Entrance/Guide Charge',
        'Food & personal expenses',
        'Boating & Shopping expenses'
      ],
      tamilExcluded: [
        'சுற்றுலா தல நுழைவுக் கட்டணம் / வழிகாட்டி கட்டணம்',
        'உணவு மற்றும் பிற தனிப்பட்ட செலவுகள்',
        'படகு சவாரி & ஷாப்பிங் செலவுகள்'
      ],
      cancellationPolicy: [
        '15 days before scheduled arrival – 90% refund',
        '8 – 14 days before scheduled arrival – 50% refund',
        '7 days or less – no refund'
      ],
      tamilCancellationPolicy: [
        'பயண தேதிக்கு 15 நாட்களுக்கு முன் – 90% கட்டணத் திரும்பப்பெறுதல்',
        'பயண தேதிக்கு 8 முதல் 14 நாட்களுக்குள் – 50% கட்டணத் திரும்பப்பெறுதல்',
        'பயண தேதிக்கு 7 நாட்களுக்குள் – கட்டணம் திரும்பப்பெறப்படாது (No refund)'
      ],
      tariff: {
        sharing: {
          offSeason: 'Rs. 250/- Per Person',
          season: 'Rs. 300/- Per Person',
          vehicle: '20 Seater Coach'
        },
        carsHalfSeason: [
          { vehicle: 'Indica', price: 1300, capacity: '4 Pax' },
          { vehicle: 'Etios / Indica', price: 1500, capacity: '4 Pax' },
          { vehicle: 'Innova / Xylo', price: 2200, capacity: '7-8 Pax' },
          { vehicle: 'Tempo Traveller', price: 3000, capacity: '12-14 Pax' },
          { vehicle: '21 Seats Mini Bus', price: 3500, capacity: '21 Pax' }
        ],
        carsSeason: [
          { vehicle: 'Indica', price: 1600, capacity: '4 Pax' },
          { vehicle: 'Etios / Indica', price: 1800, capacity: '4 Pax' },
          { vehicle: 'Innova / Xylo', price: 2500, capacity: '7-8 Pax' },
          { vehicle: 'Tempo Traveller', price: 2800, capacity: '12-14 Pax' },
          { vehicle: '21 Seats Mini Bus', price: 3000, capacity: '21 Pax' }
        ]
      }
    },
    {
      id: 'honeymoon-tour',
      title: 'Kodaikanal Honeymoon Packages',
      tamilTitle: 'கொடைக்கானல் தேனிலவு சிறப்பு சுற்றுலா (Honeymoon Packages)',
      duration: '2 Nights / 3 Days',
      price: 8999,
      originalPrice: 11500,
      rating: 5.0,
      reviewsCount: 420,
      image: 'https://kodaitent.com/wp-content/uploads/2022/11/kodaikanal-honeymoon4-768x409.jpg',
      category: 'honeymoon',
      badge: 'Honeymoon Suite + Car',
      highlights: [
        'Stay at premium resorts with candlelight dinner arrangements',
        'Sightseeing to Coaker’s Walk, Pine Forest, Silver Cascade Falls, and Bryant Park',
        'Romantic boat ride on Kodai Lake & Flower bed room decoration',
        'Visits to Pillar Rocks, Guna Caves, Dolphin\'s Nose & Vattakanal Falls',
        'Fruit basket, homemade chocolates & scenic photography sessions'
      ],
      tamilHighlights: [
        'சொகுசு தேனிலவு சூட் அறை & மெழுகுவர்த்தி இரவு உணவு (Candlelight Dinner)',
        'கோக்கர்ஸ் வாக், பைன் மரக் காடு, சில்வர் கேஸ்கேட் அருவி & பிரையண்ட் பார்க் சுற்றுலா',
        'கொடை ஏரி ரொமாண்டிக் படகு சவாரி & மலர் அலங்காரம் (Flower Bed Decor)',
        'பில்லர் ராக்ஸ், குணா குகை, டால்பின் நோஸ் & வட்டக்கானல் அருவி உலா',
        'பழக் கூடை, ஹோம் மேட் சாக்லேட்ஸ் & அழகான புகைப்படத் தருணங்கள்'
      ],
      description: 'Make your romantic getaway unforgettable with our exclusive Kodaikanal Honeymoon Packages designed to create magical moments for you and your loved one. Whether it’s a cozy stroll amidst misty landscapes, a serene boat ride on the enchanting Kodai Lake, or breathtaking views from the lush green hills, Kodaikanal promises a perfect start to your new journey together. Stay in handpicked honeymoon resorts with luxurious amenities, private settings, and a tranquil atmosphere.',
      tamilDescription: 'கொடைக்கானலில் உங்கள் புதிய வாழ்க்கைப் பயணத்தை ஒரு இனிமையான அனுபவமாகத் தொடங்க எங்களின் பிரத்யேக தேனிலவு சுற்றுலா பேக்கேஜ். பசுமை மலைகள், மூடுபனி நடைபயணம், அமைதியான கொடை ஏரி படகு சவாரி மற்றும் சொகுசு தேனிலவு சூட் அறை வசதியுடன் அன்பான தருணங்களை அனுபவியுங்கள்.',
      placesToVisit: [
        'Kodai Lake & Romantic Boating',
        'Horse Riding & Cycling Path',
        'Lakeside Shopping & Homemade Chocolates',
        'Coakers Walk',
        'Upper Lake View',
        'Moier Point',
        'Devils Kitchen (Guna Cave)',
        'Pillar Rock',
        'Golf Course',
        'Green Valley View (Suicide Point)',
        'Bryant Park',
        'La Saleth Church',
        'Vattakanal Falls',
        'Pambar Falls',
        'Lion Cave',
        'Dolphins Nose',
        'Eco Rock',
        'Bear Shola Falls',
        'Kodai Deluxe Bus Terminal Drop'
      ],
      tamilPlacesToVisit: [
        'கொடை ஏரி & படகு சவாரி (Kodai Lake)',
        'குதிரை சவாரி & சைக்கிளிங் பாதை',
        'ஏரிக்கரை ஷாப்பிங் & ஹோம்மேட் சாக்லேட்',
        'கோக்கர்ஸ் வாக் (Coakers Walk)',
        'அப்பர் லேக் வியூ (Upper Lake View)',
        'மோயர் பாயிண்ட் (Moier Point)',
        'டெவில்ஸ் கிச்சன் குணா குகை (Guna Cave)',
        'பில்லர் ராக்ஸ் (Pillar Rock)',
        'கோல்ஃப் மைதானம் (Golf Course)',
        'கிரீன் வேலி வியூ (Green Valley View)',
        'பிரையண்ட் பார்க் (Bryant Park)',
        'லா சாலெட் மாதா தேவாலயம் (La Saleth Church)',
        'வட்டக்கானல் அருவி (Vattakanal Falls)',
        'பாம்பார் அருவி (Pambar Falls)',
        'லயன் குகை (Lion Cave)',
        'டால்பின் நோஸ் (Dolphins Nose)',
        'எக்கோ ராக் (Eco Rock)',
        'பியர் சோலா அருவி (Bear Shola Falls)',
        'கொடை மத்திய பேருந்து நிலையம் / டிராப்'
      ],
      itinerary: [
        {
          time: 'Day 1 - 12:00 PM',
          place: 'Arrival, Meet & Greet & Honeymoon Suite Check-in',
          tamilPlace: 'கொடைக்கானல் வருகை & ஹோட்டல் வரவேற்பு',
          description: 'Warm welcome on arrival in Kodaikanal, private transfer to your hotel and check-in to your specially prepared Honeymoon Suite.',
          tamilDescription: 'கொடைக்கானல் வருகையின் போது கனிவான வரவேற்பு, பிரத்யேக வாகனத்தில் ஹோட்டல் சென்று தேனிலவு சூட் அறையில் செக்-இன்.'
        },
        {
          time: 'Day 1 - 03:00 PM',
          place: 'Kodai Lake Leisure, Boating, Cycling & Shopping',
          tamilPlace: 'கொடை ஏரி உலா, படகு சவாரி, சைக்கிளிங் & ஷாப்பிங்',
          description: 'Romantic leisure activities around the lake including boating, horse riding, cycling, and shopping for fresh homemade chocolates.',
          tamilDescription: 'ஏரியைச் சுற்றி இனிமையான படகு சவாரி, குதிரை சவாரி, சைக்கிளிங் மற்றும் கொடைக்கானல் புகழ்பெற்ற சாக்லேட் ஷாப்பிங்.'
        },
        {
          time: 'Day 1 - 07:00 PM',
          place: 'Flower Bed Decor, Fruit Basket & Candlelight Dinner',
          tamilPlace: 'மலர் படுக்கை அலங்காரம், பழக் கூடை & கேண்டில் லைட் டின்னர்',
          description: 'Evening room decorated with fresh fragrant flowers, complimentary fruit basket, homemade chocolates, and optional candlelight dinner.',
          tamilDescription: 'மலர் அலங்காரம் செய்யப்பட்ட அறை, பழக் கூடை, ஹோம்மேட் சாக்லேட்கள் மற்றும் விருப்பத்தின் பேரில் ரொமாண்டிக் மெழுகுவர்த்தி இரவு உணவு.'
        },
        {
          time: 'Day 2 - 09:30 AM',
          place: 'Coaker’s Walk & Upper Lake View',
          tamilPlace: 'கோக்கர்ஸ் வாக் & அப்பர் லேக் வியூ',
          description: 'After breakfast, stroll along the misty mountain cliff path with panoramic valley vistas followed by the bird’s-eye view of Kodai Lake.',
          tamilDescription: 'காலை உணவுக்குப் பின் மூடுபனி படர்ந்த கோக்கர்ஸ் வாக் நடைபாதை மற்றும் கொடை ஏரியின் முழுமையான மேலிருந்து பார்க்கும் காட்சி.'
        },
        {
          time: 'Day 2 - 11:30 AM',
          place: 'Moiré Point, Devil’s Kitchen (Guna Cave) & Pillar Rock',
          tamilPlace: 'மோயர் பாயிண்ட், குணா குகை & பில்லர் ராக்ஸ்',
          description: 'Explore historic Moiré viewpoint, dramatic mist-shrouded deep rock crevices of Devil’s Kitchen, and the towering majestic Pillar Rocks.',
          tamilDescription: 'மோயர் பாயிண்ட், ஆழமான மர்மங்கள் நிறைந்த குணா குகை மற்றும் 400 அடி உயர கம்பீரமான தூண் பாறைகள் (பில்லர் ராக்ஸ்).'
        },
        {
          time: 'Day 2 - 02:00 PM',
          place: 'Golf Course, Green Valley View & Bryant Park',
          tamilPlace: 'கோல்ஃப் மைதானம், கிரீன் வேலி வியூ & பிரையண்ட் பார்க்',
          description: 'Scenic drive past lush golf greens, breathtaking vistas at Green Valley View (Suicide Point), and a romantic stroll among vibrant flowers at Bryant Park.',
          tamilDescription: 'பசுமையான கோல்ஃப் மைதானம், பிரமிக்க வைக்கும் கிரீன் வேலி வியூ மற்றும் வண்ண மலர்கள் நிறைந்த பிரையண்ட் பூங்கா உலா.'
        },
        {
          time: 'Day 2 - 06:00 PM',
          place: 'Lakeside Sunset & Overnight Stay at Hotel',
          tamilPlace: 'ஏரிக்கரை சூரிய அஸ்தமனம் & ஹோட்டலில் இரவு தங்குதல்',
          description: 'Unwind by the lake admiring the sunset, followed by a cozy overnight stay in your comfortable honeymoon suite.',
          tamilDescription: 'மாலையில் அமைதியான ஏரிக்கரை உலா, இதமான தட்பவெப்பநிலை மற்றும் ஹோட்டலில் நிம்மதியான இரவு தங்குதல்.'
        },
        {
          time: 'Day 3 - 09:30 AM',
          place: 'Hotel Check-out & La Saleth Church',
          tamilPlace: 'ஹோட்டல் செக்-அவுட் & லா சாலெட் தேவாலயம்',
          description: 'After breakfast, check out of the hotel and begin the picnic tour visiting the historic 150-year-old French-styled La Saleth Church.',
          tamilDescription: 'காலை உணவுக்குப் பின் ஹோட்டல் செக்-அவுட் செய்து, வரலாற்று சிறப்புமிக்க பிரெஞ்சு கட்டிடக்கலை கொண்ட லா சாலெட் தேவாலயம் வருகை.'
        },
        {
          time: 'Day 3 - 11:00 AM',
          place: 'Vattakanal Falls, Pambar Falls & Lion Cave',
          tamilPlace: 'வட்டக்கானல் அருவி, பாம்பார் அருவி & லயன் குகை',
          description: 'Scenic forested mountain cascades at Vattakanal and Pambar Falls, followed by exploring the ancient Lion Cave rock formation.',
          tamilDescription: 'இயற்கை எழில் கொஞ்சும் வட்டக்கானல் அருவி, பாம்பார் அருவி மற்றும் இயற்கை பாறை அமைப்பான லயன் குகை பார்வை.'
        },
        {
          time: 'Day 3 - 01:30 PM',
          place: 'Dolphin’s Nose, Eco Rock & Bear Shola Falls',
          tamilPlace: 'டால்பின் நோஸ், எக்கோ ராக் & பியர் சோலா அருவி',
          description: 'Breathtaking flat rock projecting over 6,600 ft abyss at Dolphin’s Nose, thrilling panoramic views from Eco Rock, and quiet Bear Shola Falls.',
          tamilDescription: '6,600 அடி செங்குத்தான பள்ளத்தாக்கு விளிம்பில் அமைந்துள்ள டால்பின் நோஸ், எக்கோ ராக் மற்றும் பியர் சோலா அருவி.'
        },
        {
          time: 'Day 3 - 04:30 PM',
          place: 'Kodaikanal Central Bus Stand / Deluxe Bus Terminal Drop',
          tamilPlace: 'கொடைக்கானல் பேருந்து நிலையம் / டீலக்ஸ் டெர்மினல் டிராப்',
          description: 'Safe return transfer with memorable honeymoon memories, dropping off at Kodaikanal Central Bus Stand / Deluxe Bus Terminal.',
          tamilDescription: 'மறக்க முடியாத தேனிலவு நினைவுகளுடன் கொடைக்கானல் மத்திய பேருந்து நிலையம் அல்லது டீலக்ஸ் டெர்மினலில் பாதுகாப்பான டிராப்.'
        }
      ],
      included: [
        '2 Nights / 3 Days Accommodation in Honeymoon Suite Room',
        '3 Days Sightseeing Tours in Private Sanitized Car',
        'Pickup and Drop-off in Kodaikanal',
        'Honeymoon Special: Flower Bed Decoration, Fruit Basket & Homemade Chocolates',
        'Candlelight Dinner arrangement (available on request)',
        'Inclusive of All Taxes and Sightseeing Transportation'
      ],
      tamilIncluded: [
        'தேனிலவு சூட் அறையில் 2 இரவுகள் / 3 நாட்கள் சொகுசு தங்குமிடம்',
        'தனியார் காரில் 3 நாட்கள் முழுமையான சுற்றுலா பயணம்',
        'கொடைக்கானலில் பிக்அப் மற்றும் டிராப் வசதி',
        'தேனிலவு சிறப்பு: மலர் அலங்காரம், பழக் கூடை & பிரத்யேக ஹோம்மேட் சாக்லேட்கள்',
        'மெழுகுவர்த்தி இரவு உணவு ஏற்பாடு (விருப்பத்தின் பேரில்)',
        'அனைத்து வரிகளும் மற்றும் சுற்றுலாவுக்கான போக்குவரத்து கட்டணங்களும் அடங்கும்'
      ],
      excluded: [
        'Personal expenses like telephone, entrance charges, laundry, tip, etc.',
        'Driver allowances and parking charges outside the planned itinerary',
        'Bed Tea / Coffee and personal meals not specified'
      ],
      tamilExcluded: [
        'தொலைபேசி, சுற்றுலா தல நுழைவுக் கட்டணம், சலவை, டிப்ஸ் போன்ற தனிப்பட்ட செலவுகள்',
        'திட்டமிடப்பட்ட பயண அட்டவணைக்கு அப்பாற்பட்ட பார்க்கிங் மற்றும் கூடுதல் ஓட்டுநர் கட்டணங்கள்',
        'பெட் டீ / காபி மற்றும் குறிப்பிடப்படாத தனிப்பட்ட உணவு செலவுகள்'
      ],
      cancellationPolicy: [
        '15 days before scheduled arrival – 90% refund',
        '8 – 14 days before scheduled arrival – 50% refund',
        '7 days or less – no refund'
      ],
      tamilCancellationPolicy: [
        'பயண தேதிக்கு 15 நாட்களுக்கு முன் – 90% கட்டணத் திரும்பப்பெறுதல்',
        'பயண தேதிக்கு 8 முதல் 14 நாட்களுக்குள் – 50% கட்டணத் திரும்பப்பெறுதல்',
        'பயண தேதிக்கு 7 நாட்களுக்குள் – கட்டணம் திரும்பப்பெறப்படாது (No refund)'
      ],
      tariff: {
        sharing: {
          offSeason: 'Rs. 8,999/- Per Couple',
          season: 'Rs. 11,999/- Per Couple',
          vehicle: 'Honeymoon Suite + Private Car'
        },
        carsHalfSeason: [
          { vehicle: 'Honeymoon Suite + Sedan (Dzire / Etios)', price: 8999, capacity: '2 Adults (Couple)' },
          { vehicle: 'Luxury Valley Resort + Sedan', price: 11499, capacity: '2 Adults (Couple)' },
          { vehicle: 'Premium Suite + SUV (Innova / Ertiga)', price: 13999, capacity: '2 Adults (Couple)' }
        ],
        carsSeason: [
          { vehicle: 'Honeymoon Suite + Sedan (Dzire / Etios)', price: 11999, capacity: '2 Adults (Couple)' },
          { vehicle: 'Luxury Valley Resort + Sedan', price: 14499, capacity: '2 Adults (Couple)' },
          { vehicle: 'Premium Suite + SUV (Innova / Ertiga)', price: 16999, capacity: '2 Adults (Couple)' }
        ]
      }
    },
    {
      id: 'temples-tour',
      title: 'Madurai Rameshwaram Kanyakumari Tour Package (Temples Tour)',
      tamilTitle: 'மதுரை ராமேஸ்வரம் கன்னியாகுமரி திருக்கோயில் சுற்றுலா (Temples Tour)',
      duration: '3 Nights / 4 Days',
      price: 14999,
      originalPrice: 18500,
      rating: 4.95,
      reviewsCount: 380,
      image: 'https://kodaitent.com/wp-content/uploads/2022/11/kodaikanal-weekend-package.jpg',
      category: 'temples',
      badge: '3N/4D Pilgrimage Circuit',
      highlights: [
        'Madurai Sri Meenakshi Amman Temple & Dravidian Architecture',
        'Rameshwaram Ramanathaswamy Temple, Agni Theertham & Pamban Sea Bridge',
        'Kanyakumari Triveni Sangam Sunrise & Vivekananda Rock Memorial',
        'Suchindram Thanumalayan Temple & 18 Ft Colossal Hanuman Statue',
        'Kodaikanal Hill Station Sightseeing & Deluxe Hotel Accommodations'
      ],
      tamilHighlights: [
        'மதுரை அருள்மிகு மீனாட்சி அம்மன் திருக்கோவில் & திராவிட கட்டிடக்கலை',
        'ராமேஸ்வரம் ராமநாதசுவாமி கோவில், அக்னி தீர்த்தம் & பாம்பன் கடல் பாலம்',
        'கன்னியாகுமரி முக்கடல் சங்கம சூரியோதயம் & விவேகானந்தர் பாறை நினைவு மண்டபம்',
        'சுசீந்திரம் தாணுமாலையன் திருக்கோவில் & 18 அடி விஸ்வரூப அனுமன் சிலை',
        'கொடைக்கானல் மலைச் சுற்றுலா தலங்கள் & 3 இரவுகள் டீலக்ஸ் தங்குமிடம்'
      ],
      description: 'Explore the spiritual and cultural heart of Tamil Nadu with our meticulously designed Madurai, Rameshwaram, and Kanyakumari Tour Package starting from Kodaikanal. From the misty heights of Kodaikanal to the divine sanctum of Madurai Meenakshi Amman Temple, the sacred Char Dham waters of Rameshwaram, and the ocean confluence sunrise at Kanyakumari, enjoy a seamless 3 Nights / 4 Days pilgrimage by private sanitized car with deluxe hotel stays.',
      tamilDescription: 'கொடைக்கானலின் இதமான மலைக் காற்றுடன் தொடங்கி, மதுரை மீனாட்சி அம்மன் கோவில், புனித ராமேஸ்வரம் அக்னி தீர்த்தம் மற்றும் கன்னியாகுமரி முக்கடல் சங்கமம் ஆகிய ஆன்மீக & கலாச்சார புண்ணிய தலங்களை இணைக்கும் 3 இரவுகள் / 4 நாட்கள் சிறப்பு சுற்றுலா பேக்கேஜ். தனியார் சொகுசு கார் மற்றும் டீலக்ஸ் தங்குமிட வசதியுடன் கண்டு மகிழுங்கள்.',
      placesToVisit: [
        'Coakers Walk',
        'Green Valley View',
        'Pillar Rock',
        'Pine Forest (Cine Shooting Point)',
        'Chettiar Park',
        'Kurinji Andavar Temple',
        'Madurai Meenakshi Amman Temple',
        'Pamban Bridge (Annai Indira Gandhi Bridge)',
        'Agni Theertham',
        'Sri Ramanathaswamy Temple',
        'Panchamukhi Hanuman Temple',
        'Sita Theertham & Ramachandra Temple',
        'Kanyakumari Sunrise Point',
        'Thiruvalluvar Statue (133 Ft)',
        'Swami Vivekananda Rock Memorial',
        'Triveni Sangam (Sea Confluence)',
        'Gandhi Memorial Mandapam',
        'Suchindram Thanumalayan Temple & 18 Ft Hanuman Statue',
        'Chennai / Bangalore / Trivandrum Bus Terminal Drop'
      ],
      tamilPlacesToVisit: [
        'கோக்கர்ஸ் வாக் (Coakers Walk)',
        'கிரீன் வேலி வியூ (Green Valley View)',
        'பில்லர் ராக்ஸ் (Pillar Rock)',
        'பைன் மரக் காடு & படப்பிடிப்பு தளம் (Pine Forest)',
        'செட்டியார் பூங்கா (Chettiar Park)',
        'குறிஞ்சி ஆண்டவர் கோவில் (Kurinji Andavar Temple)',
        'மதுரை மீனாட்சி அம்மன் கோவில் (Meenakshi Temple)',
        'பாம்பன் கடல் பாலம் (Pamban Bridge)',
        'அக்னி தீர்த்தம் (Agni Theertham)',
        'ராமேஸ்வரம் ஸ்ரீ ராமநாதசுவாமி கோவில் (Ramanathaswamy Temple)',
        'பஞ்சமுக ஆஞ்சநேயர் கோவில் (Panchamukhi Hanuman)',
        'சீதா தீர்த்தம் & ராமச்சந்திரா கோவில்',
        'கன்னியாகுமரி சூரியோதய முனை (Sunrise Point)',
        '133 அடி திருவள்ளுவர் சிலை (Thiruvalluvar Statue)',
        'விவேகானந்தர் பாறை நினைவு மண்டபம் (Vivekananda Rock)',
        'முக்கடல் சங்கமம் - திரிவேணி சங்கமம் (Triveni Sangam)',
        'காந்தி நினைவு மண்டபம் (Gandhi Mandapam)',
        'சுசீந்திரம் தாணுமாலையன் கோவில் & 18 அடி அனுமன் சிலை',
        'சென்னை / பெங்களூரு / திருவனந்தபுரம் பேருந்து டிராப்'
      ],
      itinerary: [
        {
          time: 'Day 1',
          place: 'Arrival in Kodaikanal & Hotel Transfer',
          tamilPlace: 'கொடைக்கானல் வருகை & ஹோட்டல் பரிமாற்றம்',
          description: 'Arrival in misty Kodaikanal, warm meet & greet, pickup transfer to hotel with free leisure day to explore the lake and relax. Overnight halt at Kodaikanal.',
          tamilDescription: 'கொடைக்கானல் வருகை, கனிவான வரவேற்பு மற்றும் ஹோட்டல் பரிமாற்றம். ஏரிக்கரை நடைபயிற்சி மற்றும் ஓய்வுக்குப் பின் இரவில் கொடைக்கானலில் தங்குதல்.'
        },
        {
          time: 'Day 2 - Morning',
          place: 'Kodaikanal Sightseeing Circuit',
          tamilPlace: 'கொடைக்கானல் முக்கிய தலங்கள் உலா',
          description: 'Check out of hotel; visit Coaker’s Walk, Green Valley View, Pillar Rocks, Pine Forest (cine shooting point), Chettiar Park, and Kurinji Andavar Temple.',
          tamilDescription: 'ஹோட்டல் செக்-அவுட் முடித்து கோக்கர்ஸ் வாக், கிரீன் வேலி வியூ, பில்லர் ராக்ஸ், பைன் காடு, செட்டியார் பார்க் மற்றும் குறிஞ்சி ஆண்டவர் கோவில் உலா.'
        },
        {
          time: 'Day 2 - Afternoon / Evening',
          place: 'Drive to Madurai & Sri Meenakshi Amman Temple',
          tamilPlace: 'மதுரை பயணம் & அருள்மிகு மீனாட்சி அம்மன் கோவில்',
          description: 'Scenic ghat drive descending towards Madurai. Divine darshan at the world-famous Meenakshi Amman Temple and overnight halt at Madurai.',
          tamilDescription: 'மலைப் பாதையிலிருந்து மதுரை மாநகருக்குப் பயணம். உலகப் புகழ்பெற்ற அருள்மிகு மீனாட்சி அம்மன் கோவில் தரிசனம் முடித்து இரவில் மதுரையில் தங்குதல்.'
        },
        {
          time: 'Day 3 - Morning',
          place: 'Pamban Bridge & Sacred Rameshwaram Pilgrimage',
          tamilPlace: 'பாம்பன் பாலம் & புனித ராமேஸ்வரம் தீர்த்த தரிசனம்',
          description: 'Check out of Madurai and drive to Rameshwaram via Annai Indira Gandhi Pamban Bridge over the sea. Holy bath at Agni Theertham and darshan at Sri Ramanathaswamy Temple.',
          tamilDescription: 'கடல் மீது அமைந்துள்ள பிரம்மாண்ட இந்திரா காந்தி பாம்பன் பாலம் வழியாக ராமேஸ்வரம் பயணம். அக்னி தீர்த்த நீராடல் மற்றும் ராமநாதசுவாமி திருக்கோவில் தரிசனம்.'
        },
        {
          time: 'Day 3 - Afternoon / Evening',
          place: 'Panchamukhi Hanuman, Sita Theertham & Transfer to Kanyakumari',
          tamilPlace: 'பஞ்சமுக ஆஞ்சநேயர் கோவில் & கன்னியாகுமரி புறப்பாடு',
          description: 'Visit Panchamukhi Hanuman Temple with floating stones, Sita Theertham, and Ramachandra Temple. Evening scenic drive to Kanyakumari and overnight halt.',
          tamilDescription: 'மிதக்கும் கல் உள்ள பஞ்சமுக ஆஞ்சநேயர் கோவில், சீதா தீர்த்தம், ராமச்சந்திரா கோவில் தரிசனம் முடித்து மாலையில் கன்னியாகுமரி பயணம் & இரவு தங்குதல்.'
        },
        {
          time: 'Day 4 - Morning',
          place: 'Triveni Sangam Sunrise, Vivekananda Rock & Thiruvalluvar Statue',
          tamilPlace: 'முக்கடல் சங்கம சூரியோதயம், விவேகானந்தர் பாறை & திருவள்ளுவர் சிலை',
          description: 'Early morning sunrise view at Triveni Sangam (confluence of 3 seas). Ferry ride to Swami Vivekananda Rock Memorial & 133 Ft Thiruvalluvar Statue.',
          tamilDescription: 'முக்கடல் சங்கமத்தில் கண்கவர் சூரியோதயக் காட்சி. படகு சவாரி மூலம் விவேகானந்தர் பாறை மற்றும் 133 அடி உயர திருவள்ளுவர் சிலை பார்வை.'
        },
        {
          time: 'Day 4 - Afternoon',
          place: 'Gandhi Mandapam, Suchindram Temple & 18 Ft Hanuman Statue',
          tamilPlace: 'காந்தி மண்டபம், சுசீந்திரம் கோவில் & 18 அடி அனுமன் சிலை',
          description: 'Visit Gandhi Memorial Mandapam, architectural marvel Suchindram Thanumalayan Temple, and the colossal 18 Ft Hanuman Statue.',
          tamilDescription: 'காந்தி நினைவு மண்டபம், மும்மூர்த்திகள் அருளும் சுசீந்திரம் தாணுமாலையன் கோவில் மற்றும் 18 அடி பிரம்மாண்ட அனுமன் சிலை தரிசனம்.'
        },
        {
          time: 'Day 4 - Evening',
          place: 'Departure to Chennai / Bangalore / Trivandrum',
          tamilPlace: 'சென்னை / பெங்களூரு / திருவனந்தபுரம் பேருந்து டிராப்',
          description: 'Evening drop at Kanyakumari / Nagercoil bus or railway terminal for onward luxury bus journeys to Chennai, Bangalore, or Trivandrum.',
          tamilDescription: 'மாலையில் கன்னியாகுமரி / நாகர்கோவில் பேருந்து முனையம் அல்லது ரயில் நிலையத்தில் சென்னை, பெங்களூரு, திருவனந்தபுரம் செல்லும் பேருந்துகளில் டிராப்.'
        }
      ],
      included: [
        '3 Nights Deluxe Room Accommodation (Kodaikanal, Madurai, Kanyakumari)',
        '4 Days Comprehensive Sightseeing Tours by Private Sanitized Car',
        'Pickup and Drop-off at designated transit points',
        'Chauffeur allowances, fuel charges, and road toll taxes included',
        'Package inclusive of all applicable taxes'
      ],
      tamilIncluded: [
        '3 இரவுகள் டீலக்ஸ் அறை தங்குமிடம் (கொடைக்கானல், மதுரை, கன்னியாகுமரி)',
        'தனியார் காரில் 4 நாட்கள் முழுமையான சுற்றுலா பயணம்',
        'பிக்அப் மற்றும் டிராப் வசதி',
        'ஓட்டுநர் கட்டணம், எரிபொருள் மற்றும் அனைத்து சாலை சுங்க வரிகள் அடங்கும்',
        'அனைத்து வரிகளும் உள்ளடங்கிய பேக்கேஜ்'
      ],
      excluded: [
        'Personal expenses like telephone, temple pooja donations, laundry, tips, etc.',
        'Driver night allowances and parking charges outside the planned itinerary',
        'Bed Tea / Coffee and personal meals not specified'
      ],
      tamilExcluded: [
        'தொலைபேசி, கோவில் அர்ச்சனை & சிறப்பு தரிசனக் கட்டணம், சலவை, டிப்ஸ் போன்ற தனிப்பட்ட செலவுகள்',
        'திட்டமிடப்பட்ட பயண அட்டவணைக்கு அப்பாற்பட்ட பார்க்கிங் மற்றும் கூடுதல் ஓட்டுநர் கட்டணங்கள்',
        'பெட் டீ / காபி மற்றும் குறிப்பிடப்படாத தனிப்பட்ட உணவு செலவுகள்'
      ],
      cancellationPolicy: [
        '15 days before scheduled arrival – 90% refund',
        '8 – 14 days before scheduled arrival – 50% refund',
        '7 days or less – no refund'
      ],
      tamilCancellationPolicy: [
        'பயண தேதிக்கு 15 நாட்களுக்கு முன் – 90% கட்டணத் திரும்பப்பெறுதல்',
        'பயண தேதிக்கு 8 முதல் 14 நாட்களுக்குள் – 50% கட்டணத் திரும்பப்பெறுதல்',
        'பயண தேதிக்கு 7 நாட்களுக்குள் – கட்டணம் திரும்பப்பெறப்படாது (No refund)'
      ],
      tariff: {
        sharing: {
          offSeason: 'Rs. 4,999/- Per Person',
          season: 'Rs. 6,499/- Per Person',
          vehicle: 'Deluxe Coach (20 Seater)'
        },
        carsHalfSeason: [
          { vehicle: 'Sedan (Dzire / Etios) + Deluxe Rooms', price: 14999, capacity: '4 Pax' },
          { vehicle: 'Innova / Xylo + Deluxe Rooms', price: 21999, capacity: '7-8 Pax' },
          { vehicle: 'Tempo Traveller + Deluxe Rooms', price: 29999, capacity: '12-14 Pax' }
        ],
        carsSeason: [
          { vehicle: 'Sedan (Dzire / Etios) + Deluxe Rooms', price: 18499, capacity: '4 Pax' },
          { vehicle: 'Innova / Xylo + Deluxe Rooms', price: 25999, capacity: '7-8 Pax' },
          { vehicle: 'Tempo Traveller + Deluxe Rooms', price: 34999, capacity: '12-14 Pax' }
        ]
      }
    },
    {
      id: 'hills-tour',
      title: 'Kodaikanal – Ooty – Mysore – Bangalore Tour Package (Hills Tour)',
      tamilTitle: 'கொடைக்கானல் – ஊட்டி – மைசூர் – பெங்களூரு மலைச் சுற்றுலா (Hills Tour)',
      duration: '4 Nights / 5 Days',
      price: 19999,
      originalPrice: 24999,
      rating: 4.95,
      reviewsCount: 320,
      image: 'https://kodaitent.com/wp-content/uploads/2022/11/ooty-768x356.jpg',
      category: 'hills',
      badge: '4N/5D Grand Hill Circuit',
      highlights: [
        'Scenic Nilgiri & Palani Ghats Drive across Kodaikanal & Ooty',
        'Pillar Rocks, Coakers Walk, Kurinji Temple & Kodai Lake Sightseeing',
        'Ooty Lake, Botanical Garden, Doddabetta Peak, Sim’s Park & Dolphin’s Nose',
        'Royal Mysore Palace, Brindavan Garden, Chamundi Hills & Zoo',
        'Bangalore Lalbagh Botanical Garden, Tipu Sultan Palace & Vidhana Soudha Drop'
      ],
      tamilHighlights: [
        'கொடைக்கானல் & நீலகிரி மலைப்பாதை வழியே சிலிர்ப்பூட்டும் மலைப் பயணம்',
        'பில்லர் ராக்ஸ், கோக்கர்ஸ் வாக், குறிஞ்சி ஆண்டவர் கோவில் & கொடை ஏரி உலா',
        'ஊட்டி ஏரி, தாவரவியல் பூங்கா, தொட்டபெட்டா சிகரம், சிம்ஸ் பார்க் & டால்பின்ஸ் நோஸ்',
        'பிரமாண்ட மைசூர் அரண்மனை, பிருந்தாவன் கார்டன், சாமுண்டி மலை & மிருகக்காட்சி சாலை',
        'பெங்களூரு லால்பாக் பூங்கா, திப்பு சுல்தான் அரண்மனை & விதான் சவுதா டிராப்'
      ],
      description: 'Experience South India’s ultimate grand mountain and heritage circuit with our Kodaikanal – Ooty – Mysore – Bangalore 4 Nights / 5 Days Tour Package. Starting amidst the pine mist of Kodaikanal, journey through the queen of hill stations Ooty, the royal heritage city of Mysore, and conclude in the vibrant garden city of Bangalore. Includes deluxe hotel accommodation, sanitized private car, dedicated chauffeur, interstate permits, and complete sightseeing across 26+ iconic landmarks.',
      tamilDescription: 'தென்னிந்தியாவின் தலைசிறந்த மலை வாசஸ்தலங்களையும் அரச கலாச்சார நகரங்களையும் இணைக்கும் பிரம்மாண்ட 4 இரவுகள் / 5 நாட்கள் சுற்றுலா பேக்கேஜ். கொடைக்கானலின் குளிர்ச்சியான பைன் காடுகள், மலைகளின் அரசி ஊட்டி, அரச மாளிகைகள் நிறைந்த மைசூர் மற்றும் பெங்களூரு தோட்ட நகரம் வரை 26-க்கும் மேற்பட்ட புகழ்பெற்ற தலங்களை டீலக்ஸ் அறை மற்றும் தனி சொகுசு கார் வசதியுடன் கண்டு மகிழுங்கள்.',
      placesToVisit: [
        'Coakers Walk',
        'Green Valley View',
        'Pillar Rock',
        'Pine Forest (Cine Shooting Point)',
        'Chettiar Park',
        'Kurinji Andavar Temple',
        'Bryant Park',
        'Kodai Lake',
        'Ooty Lake & Boat House',
        'Government Botanical Garden',
        'Doddabetta Peak & Park',
        'Valley View & Nilgiri Golf Course',
        'Sim’s Park (Coonoor)',
        'Lamb’s Rock',
        'Dolphin’s Nose (Coonoor)',
        'Brindavan Gardens (Mysore)',
        'Mysore Maharaja Palace',
        'Sri Chamarajendra Zoological Gardens',
        'Bull Temple & Chamundi Hills',
        'Mysore Art Gallery & Tipu’s Fort',
        'St. Philomena’s Church',
        'Channapatna Wooden Toys Centre',
        'Tipu Sultan Summer Palace (Bangalore)',
        'Lalbagh Botanical Garden',
        'Cubbon Park & Ulsoor Lake',
        'Visvesvaraya Industrial & Technological Museum',
        'Vidhana Soudha & Bangalore Drop'
      ],
      tamilPlacesToVisit: [
        'கோக்கர்ஸ் வாக் (Coakers Walk)',
        'கிரீன் வேலி வியூ (Green Valley View)',
        'பில்லர் ராக்ஸ் (Pillar Rock)',
        'பைன் மரக் காடு & படப்பிடிப்பு தளம் (Pine Forest)',
        'செட்டியார் பூங்கா (Chettiar Park)',
        'குறிஞ்சி ஆண்டவர் கோவில் (Kurinji Temple)',
        'பிரையண்ட் பார்க் (Bryant Park)',
        'கொடைக்கானல் ஏரி (Kodai Lake)',
        'ஊட்டி படகு இல்லம் & ஏரி (Ooty Lake)',
        'அரசு தாவரவியல் பூங்கா (Botanical Garden)',
        'தொட்டபெட்டா சிகரம் & பூங்கா (Doddabetta Peak)',
        'பள்ளத்தாக்கு காட்சி & கோல்ஃப் மைதானம்',
        'சிம்ஸ் பூங்கா - குன்னூர் (Sim’s Park)',
        'லாம்ப்ஸ் ராக் (Lamb’s Rock)',
        'டால்பின்ஸ் நோஸ் - குன்னூர் (Dolphin’s Nose)',
        'பிருந்தாவன் கார்டன்ஸ் (Brindavan Gardens)',
        'மைசூர் மகாராஜா அரண்மனை (Mysore Palace)',
        'மைசூர் மிருகக்காட்சி சாலை (Mysore Zoo)',
        'காளை கோவில் & சாமுண்டி மலை (Chamundi Hills)',
        'மைசூர் கலைக்கூடம் & திப்பு கோட்டை',
        'புனித பிலோமினா தேவாலயம் (St. Philomena’s)',
        'சென்னபட்டணா மர பொம்மைகள் விற்பனையகம்',
        'திப்பு சுல்தான் கோடைக்கால அரண்மனை (Bangalore)',
        'லால்பாக் தாவரவியல் பூங்கா (Lalbagh Garden)',
        'கப்பன்பார்க் & அல்சூர் ஏரி (Cubbon Park)',
        'விஸ்வேஸ்வரய்யா தொழிறநுட்ப அருங்காட்சியகம்',
        'விதான சவுதா & பெங்களூரு டிராப்'
      ],
      itinerary: [
        {
          time: 'Day 1',
          place: 'Arrival in Kodaikanal & Hotel Check-in',
          tamilPlace: 'கொடைக்கானல் வருகை & ஹோட்டல் செக்-இன்',
          description: 'Arrival at Kodaikanal, warm pickup transfer to your deluxe hotel. Spend a peaceful leisure evening strolling around the scenic Kodai Lake. Overnight halt at Kodaikanal.',
          tamilDescription: 'கொடைக்கானல் வருகை, பிக்அப் மற்றும் டீலக்ஸ் ஹோட்டல் செக்-இன். மாலையில் கொடை ஏரிக்கரை நடைபயிற்சி மற்றும் இயற்கை அழகை ரசித்துவிட்டு கொடைக்கானலில் இரவு தங்குதல்.'
        },
        {
          time: 'Day 2 - Morning',
          place: 'Kodaikanal Sightseeing Tour',
          tamilPlace: 'கொடைக்கானல் முக்கிய சுற்றுலா தலங்கள் உலா',
          description: 'Check out of hotel; visit Coaker’s Walk, Green Valley View, Pillar Rocks, Pine Forest (Cine shooting point), Chettiar Park, Kurinji Andavar Temple, and Bryant Park.',
          tamilDescription: 'ஹோட்டல் செக்-அவுட் முடித்து கோக்கர்ஸ் வாக், கிரீன் வேலி வியூ, பில்லர் ராக்ஸ், பைன் காடு, செட்டியார் பார்க், குறிஞ்சி ஆண்டவர் கோவில் மற்றும் பிரையண்ட் பார்க் தரிசனம்.'
        },
        {
          time: 'Day 2 - Afternoon / Evening',
          place: 'Scenic Ghat Journey to Ooty & Hotel Check-in',
          tamilPlace: 'ஊட்டி மலைப்பாதை பயணம் & ஹோட்டல் தங்குதல்',
          description: 'Embark on a picturesque ghat journey traversing misty mountain passes to Ooty (Queen of Hill Stations). Check into your deluxe room and overnight halt at Ooty.',
          tamilDescription: 'மலைகளின் அரசி ஊட்டிக்கு சிலிர்ப்பூட்டும் மலைப்பாதை பிரயாணம். ஹோட்டல் செக்-இன் முடித்து இரவில் ஊட்டியில் தங்குதல்.'
        },
        {
          time: 'Day 3',
          place: 'Ooty & Coonoor Sightseeing Extravaganza',
          tamilPlace: 'ஊட்டி & குன்னூர் முழு நாள் சுற்றுலா உலா',
          description: 'Full day sightseeing covering Ooty Lake & Boat House, Government Botanical Garden, Doddabetta Peak & Park, Valley View, Nilgiri Golf Course, Sim’s Park (Coonoor), Lamb’s Rock, and Dolphin’s Nose. Overnight halt at Ooty.',
          tamilDescription: 'ஊட்டி ஏரி படகு சவாரி, தாவரவியல் பூங்கா, தொட்டபெட்டா சிகரம், பள்ளத்தாக்கு காட்சி, கோல்ஃப் மைதானம், குன்னூர் சிம்ஸ் பார்க், லாம்ப்ஸ் ராக் மற்றும் டால்பின்ஸ் நோஸ் உலா. ஊட்டியில் இரவு தங்குதல்.'
        },
        {
          time: 'Day 4',
          place: 'Ooty to Royal Mysore & Heritage Tour',
          tamilPlace: 'ஊட்டி to அரச மைசூர் பாரம்பரிய உலா',
          description: 'Morning checkout and scenic drive through Nilgiri forests to Mysore. Hotel check-in followed by visits to Mysore Maharaja Palace, Sri Chamarajendra Zoological Gardens, Bull Temple & Chamundi Hills, Mysore Art Gallery, Tipu’s Fort, St. Philomena’s Church, and illumination at Brindavan Gardens. Overnight halt at Mysore.',
          tamilDescription: 'காலையில் ஊட்டியில் இருந்து புறப்பட்டு வனப்பகுதி வழியாக மைசூர் பயணம். மைசூர் அரண்மனை, மிருகக்காட்சி சாலை, சாமுண்டி மலை, மைசூர் கலைக்கூடம், திப்பு கோட்டை, புனித பிலோமினா தேவாலயம் மற்றும் வண்ணமயமான பிருந்தாவன் கார்டன் உலா. மைசூரில் இரவு தங்குதல்.'
        },
        {
          time: 'Day 5',
          place: 'Mysore to Bangalore & Sightseeing / Departure Drop',
          tamilPlace: 'மைசூர் to பெங்களூரு உலா & வழியனுப்புதல்',
          description: 'Morning checkout and proceed to Bangalore, stopping at Channapatna Wooden Toys Centre en route. Bangalore city sightseeing: Tipu Sultan Summer Palace, Bull Temple, Lalbagh Botanical Garden, Cauvery Arts Emporium, Cubbon Park, Ulsoor Lake, Visvesvaraya Museum, and Vidhana Soudha. Evening departure drop at Bangalore bus station / railway terminal / airport.',
          tamilDescription: 'மைசூரில் இருந்து பெங்களூரு பயணம்; வழியில் சென்னபட்டணா மர பொம்மைகள் மையம். பெங்களூருவில் திப்பு சுல்தான் கோடை அரண்மனை, காளை கோவில், லால்பாக் தோட்டம், கப்பன் பார்க், அல்சூர் ஏரி, விஸ்வேஸ்வரய்யா அருங்காட்சியகம் & விதான் சவுதா பார்வை. மாலையில் பெங்களூரு பேருந்து/ரயில்/விமான நிலையத்தில் வழியனுப்புதல்.'
        }
      ],
      included: [
        '4 Nights Deluxe Room Accommodation (Kodaikanal, Ooty, Mysore)',
        '5 Days Comprehensive Sightseeing Tours by Private Sanitized Car',
        'Pickup in Kodaikanal and Drop-off at Bangalore (Bus / Rail / Airport)',
        'Chauffeur allowances, interstate permits, fuel charges, and road toll taxes included',
        'Package inclusive of all applicable luxury & service taxes'
      ],
      tamilIncluded: [
        '4 இரவுகள் டீலக்ஸ் அறை தங்குமிடம் (கொடைக்கானல், ஊட்டி, மைசூர்)',
        'தனியார் சொகுசு காரில் 5 நாட்கள் முழுமையான சுற்றுலா பயணம்',
        'கொடைக்கானலில் பிக்அப் மற்றும் பெங்களூருவில் டிராப் வசதி',
        'ஓட்டுநர் படி, மாநில அனுமதி வரி (Interstate Permit), எரிபொருள் & சுங்க வரிகள் அடங்கும்',
        'அனைத்து வரிகளும் உள்ளடங்கிய பேக்கேஜ்'
      ],
      excluded: [
        'Personal expenses like telephone, laundry, tips, boating, entry tickets, and camera charges',
        'Driver night allowances and parking charges outside the scheduled itinerary',
        'Bed Tea / Coffee and personal meals not specified in the package'
      ],
      tamilExcluded: [
        'தொலைபேசி, சலவை, டிப்ஸ், படகு சவாரி, நுழைவுக் கட்டணம் மற்றும் கேமரா கட்டணங்கள் போன்ற தனிப்பட்ட செலவுகள்',
        'திட்டமிடப்பட்ட பயண அட்டவணைக்கு அப்பாற்பட்ட பார்க்கிங் மற்றும் கூடுதல் ஓட்டுநர் கட்டணங்கள்',
        'பெட் டீ / காபி மற்றும் குறிப்பிடப்படாத தனிப்பட்ட உணவு செலவுகள்'
      ],
      cancellationPolicy: [
        '15 days before scheduled arrival – 90% refund',
        '8 – 14 days before scheduled arrival – 50% refund',
        '7 days or less – no refund'
      ],
      tamilCancellationPolicy: [
        'பயண தேதிக்கு 15 நாட்களுக்கு முன் – 90% கட்டணத் திரும்பப்பெறுதல்',
        'பயண தேதிக்கு 8 முதல் 14 நாட்களுக்குள் – 50% கட்டணத் திரும்பப்பெறுதல்',
        'பயண தேதிக்கு 7 நாட்களுக்குள் – கட்டணம் திரும்பப்பெறப்படாது (No refund)'
      ],
      tariff: {
        sharing: {
          offSeason: 'Rs. 6,999/- Per Person',
          season: 'Rs. 8,999/- Per Person',
          vehicle: 'Deluxe AC Coach'
        },
        carsHalfSeason: [
          { vehicle: 'Sedan (Dzire / Etios) + Deluxe Rooms', price: 19999, capacity: '4 Pax' },
          { vehicle: 'Innova / Xylo + Deluxe Rooms', price: 28999, capacity: '7-8 Pax' },
          { vehicle: 'Tempo Traveller + Deluxe Rooms', price: 38999, capacity: '12-14 Pax' }
        ],
        carsSeason: [
          { vehicle: 'Sedan (Dzire / Etios) + Deluxe Rooms', price: 24999, capacity: '4 Pax' },
          { vehicle: 'Innova / Xylo + Deluxe Rooms', price: 33999, capacity: '7-8 Pax' },
          { vehicle: 'Tempo Traveller + Deluxe Rooms', price: 44999, capacity: '12-14 Pax' }
        ]
      }
    },
    {
      id: 'kerala-tours',
      title: 'Kodaikanal – Thekkady – Munnar – Alleppey Tour Package (Kerala Tours)',
      tamilTitle: 'கொடைக்கானல் – தேக்கடி – மூணார் – ஆலப்புழா கேரளா சுற்றுலா (Kerala Tours)',
      duration: '5 Nights / 6 Days',
      price: 24999,
      originalPrice: 29999,
      rating: 4.98,
      reviewsCount: 410,
      image: 'https://kodaitent.com/wp-content/uploads/2022/11/alleppey-768x356.jpg',
      category: 'kerala',
      badge: '5N/6D Kerala & Houseboat Special',
      highlights: [
        'Kodaikanal Valley & Park Tours across 20 Signature Hill Landmarks',
        'Thekkady Periyar Wildlife Sanctuary Boating & Aromatic Spice Plantations',
        'Munnar Tea Gardens, Lockhart Gap, Echo Point & Mattupetty Lake',
        'Alleppey Luxury Houseboat Cruise & Overnight Stay with Traditional Meals',
        'Deluxe Hotel Stays across Kodaikanal, Thekkady, Munnar & Houseboat in Alleppey'
      ],
      tamilHighlights: [
        'கொடைக்கானலின் 20-க்கும் மேற்பட்ட பள்ளத்தாக்கு, பூங்கா & பிக்னிக் தலங்கள் உலா',
        'தேக்கடி பெரியார் வனவிலங்கு சரணாலய படகு சவாரி & வாசனைப் பொருட்கள் பண்ணை',
        'மூணார் தேயிலைத் தோட்டங்கள், லாக்ஹார்ட் கேப், எதிரொலி பாறை & மாட்டுப்பட்டி ஏரி',
        'ஆலப்புழா உப்பங்கழியில் பாரம்பரிய சொகுசு ஹவுஸ்போட் படகு இல்ல உலா & இரவு தங்குதல்',
        'கொடைக்கானல், தேக்கடி, மூணாரில் டீலக்ஸ் அறைகள் & ஆலப்புழாவில் ஹவுஸ்போட் தங்குமிடம்'
      ],
      description: 'Discover the ultimate cross-state journey of a lifetime from the mist-crowned heights of Kodaikanal to God’s Own Country with our exclusive 5 Nights / 6 Days Kodaikanal – Thekkady – Munnar – Alleppey Kerala Tour Package. Explore Kodaikanal’s signature cliffs and pine forests, delve into the wilderness of Periyar Wildlife Sanctuary in Thekkady, wander through endless rolling tea estates in Munnar, and conclude with an unforgettable overnight luxury houseboat cruise on the serene palm-fringed backwaters of Alleppey with authentic Kerala meals, sanitized private car, and deluxe accommodations.',
      tamilDescription: 'கொடைக்கானலின் குளிர்ச்சியான மலை முகடுகளில் தொடங்கி கடவுளின் சொந்த தேசமான கேரளாவின் உப்பங்கழி வரை இணைக்கும் பிரம்மாண்ட 5 இரவுகள் / 6 நாட்கள் சுற்றுலா பேக்கேஜ். கொடைக்கானல் அழகிய பள்ளத்தாக்குகள், தேக்கடி பெரியார் சரணாலய படகு சவாரி, நறுமண வாசனைப் பண்ணைகள், மூணாரின் பனி படர்ந்த தேயிலைத் தோட்டங்கள் மற்றும் ஆலப்புழா காயலில் சுவையான கேரள உணவுடன் கூடிய சொகுசு ஹவுஸ்போட் இரவு தங்குதல் என அனைத்தையும் டீலக்ஸ் அறைகள் மற்றும் தனி காரில் கண்டு மகிழுங்கள்.',
      placesToVisit: [
        'Coakers Walk',
        'Green Valley View',
        'Golf Course',
        'Pillar Rocks',
        'Devil’s Kitchen (Guna Cave)',
        'Pine Forest',
        'Moir Point',
        'Upper Lake View',
        'Shanthi Valley View',
        'Kodai City View',
        'Silver Cascade Waterfalls',
        'Kurinji Andavar Temple',
        'Bryant Park & Chettiar Park',
        'Kodai Lake',
        'Bear Shola Falls',
        'Mountain Beauty View',
        'La Saleth Church',
        'Pambar Falls (Liril Falls)',
        '500-Year-Old Tree',
        'Fairy Falls & Dolphin’s Nose',
        'Periyar Wildlife Sanctuary & National Park',
        'Periyar Lake Boating & Tiger Trail',
        'Aromatic Spice Plantations Walk',
        'Anaiyirankal Dam View',
        'Lockhart Gap & Nyayamakad Waterfalls',
        'Tea Factory & Tea Gardens',
        'Photo Point & Echo Point',
        'Mattupetty Lake & Speed Boating',
        'Indo-Swiss Project View & Kundala Lake',
        'Alleppey Backwaters & Canals Cruise',
        'Overnight Luxury Houseboat Stay & Traditional Kerala Dining',
        'Cochin / Madurai / Coimbatore Airport or Railway Station Drop'
      ],
      tamilPlacesToVisit: [
        'கோக்கர்ஸ் வாக் (Coakers Walk)',
        'கிரீன் வேலி View (Green Valley View)',
        'கோல்ஃப் மைதானம் (Golf Course)',
        'பில்லர் ராக்ஸ் (Pillar Rocks)',
        'குணா குகை - டெவில்ஸ் கிச்சன் (Guna Cave)',
        'பைன் மரக் காடு (Pine Forest)',
        'மோயர் பாயிண்ட் (Moir Point)',
        'அப்பர் லேக் வியூ (Upper Lake View)',
        'சாந்தி பள்ளத்தாக்கு காட்சி (Shanthi Valley)',
        'கொடை சிட்டி வியூ (Kodai City View)',
        'சில்வர் கேஸ்கேட் அருவி (Silver Cascade)',
        'குறிஞ்சி ஆண்டவர் கோவில் (Kurinji Temple)',
        'பிரையண்ட் பார்க் & செட்டியார் பார்க்',
        'கொடைக்கானல் ஏரி (Kodai Lake)',
        'பியர் சோலா அருவி (Bear Shola Falls)',
        'மவுண்டன் பியூட்டி காட்சி முனை',
        'லா சலேத் வரலாற்று தேவாலயம் (La Saleth Church)',
        'பாம்பார் அருவி (Pambar Falls)',
        '500 ஆண்டுகள் பழமையான மரம்',
        'ஃபேரி அருவி & டால்பின்ஸ் நோஸ் (Dolphin’s Nose)',
        'பெரியார் வனவிலங்கு சரணாலயம் (Periyar Sanctuary)',
        'பெரியார் ஏரி படகு சவாரி & புலிகள் காப்பகம்',
        'நறுமண வாசனைப் பொருட்கள் பண்ணை (Spice Plantation)',
        'ஆனையிறங்கல் அணை காட்சி (Anaiyirankal Dam)',
        'லாக்ஹார்ட் கேப் & நியாமக்காடு அருவி',
        'தேயிலை தொழிற்சாலை & தேயிலைத் தோட்டங்கள்',
        'போட்டோ பாயிண்ட் & எதிரொலி பாறை (Echo Point)',
        'மாட்டுப்பட்டி அணை & வேக படகு சவாரி',
        'இந்தோ-சுவிஸ் பண்ணை திட்டம் & குண்டலா ஏரி',
        'ஆலப்புழா உப்பங்கழி காயல் கால்வாய்கள் (Alleppey Backwaters)',
        'பாரம்பரிய சொகுசு ஹவுஸ்போட் & கேரள உணவு விருந்து',
        'கொச்சின் / மதுரை / கோவை விமான/ரயில் நிலைய டிராப்'
      ],
      itinerary: [
        {
          time: 'Day 1',
          place: 'Arrival in Kodaikanal – Valley & Park Tour',
          tamilPlace: 'கொடைக்கானல் வருகை – பள்ளத்தாக்கு & பூங்காக்கள் உலா',
          description: 'Arrival in Kodaikanal, pickup transfer to hotel. Valley Tour: Coaker\'s Walk, Green Valley view, Golf Course, Pillar Rocks, Devil\'s Kitchen (Guna Cave), Pine Forest, Moir Point, Upper Lake View, and Shanthi Valley. After lunch, Park Tour: Kodai City View, Silver Cascade, Kurinji Andavar Temple, Palani View, Bryant Park, Chettiar Park, and Kodai Lake. Overnight halt at Kodaikanal.',
          tamilDescription: 'கொடைக்கானல் வருகை, பிக்அப் மற்றும் ஹோட்டல் செக்-இன். பள்ளத்தாக்கு உலா: கோக்கர்ஸ் வாக், கிரீன் வேலி, கோல்ஃப் மைதானம், பில்லர் ராக்ஸ், குணா குகை, பைன் காடு, மோயர் பாயிண்ட், அப்பர் லேக் & சாந்தி பள்ளத்தாக்கு. மதிய உணவுக்குப் பின்: சில்வர் கேஸ்கேட், குறிஞ்சி ஆண்டவர் கோவில், பிரையண்ட் பார்க், செட்டியார் பார்க் மற்றும் கொடை ஏரி உலா. கொடைக்கானலில் இரவு தங்குதல்.'
        },
        {
          time: 'Day 2',
          place: 'Picnic Sightseeing in Kodaikanal & Departure to Thekkady',
          tamilPlace: 'கொடைக்கானல் பிக்னிக் உலா & தேக்கடி பயணம்',
          description: 'Check out of hotel. Picnic Tour sightseeing: Bear Shola Falls, Mountain Beauty, La Saleth Church, Pambar Falls, 500-Year-Old Tree, Fairy Falls, and Dolphin’s Nose cliff. Afternoon scenic drive descending through Cumbum grapes valley into Thekkady. Hotel check-in and overnight halt at Thekkady.',
          tamilDescription: 'ஹோட்டல் செக்-அவுட் முடித்து பியர் சோலா அருவி, மவுண்டன் பியூட்டி, லா சலேத் தேவாலயம், பாம்பார் அருவி, 500 ஆண்டுகள் பழமையான மரம், ஃபேரி அருவி & டால்பின்ஸ் நோஸ் உலா. கம்பம் திராட்சை பள்ளத்தாக்கு வழியாக தேக்கடிக்கு மாலை மலைப்பாதை பயணம்; ஹோட்டல் செக்-இன் முடித்து தேக்கடியில் இரவு தங்குதல்.'
        },
        {
          time: 'Day 3',
          place: 'Thekkady Wildlife Sanctuary & Spice Plantation Walk',
          tamilPlace: 'தேக்கடி வனவிலங்கு சரணாலயம் & வாசனைப் பொருட்கள் பண்ணை',
          description: 'Full day in Thekkady: Wildlife boat cruise on Periyar Lake inside Periyar National Park watching wild elephants and aquatic birds, walking tour of aromatic cardamom, pepper and cinnamon spice plantations, and Periyar Tiger Trail exploration. Overnight halt at Thekkady.',
          tamilDescription: 'பெரியார் தேசிய பூங்கா & சரணாலய ஏரி படகு சவாரியில் காட்டு யானைகள் & பறவைகள் தரிசனம். ஏலக்காய், மிளகு உள்ளிட்ட நறுமண வாசனைப் பொருட்கள் பண்ணை நடைபயிற்சி மற்றும் புலிகள் காப்பக பகுதி உலா. மாலையில் பாரம்பரிய கலை நிகழ்வுகள் கண்டு களித்து தேக்கடியில் இரவு தங்குதல்.'
        },
        {
          time: 'Day 4',
          place: 'Thekkady to Munnar & Tea Gardens Sightseeing',
          tamilPlace: 'தேக்கடி to மூணார் & தேயிலைத் தோட்டங்கள் உலா',
          description: 'Check out of Thekkady and scenic drive to Munnar. Sightseeing covers Anaiyirankal Dam view, Lockhart Gap, Nyayamakad waterfalls, tea factory visit, rolling tea garden photo walks, Photo Point, Echo Point, Mattupetty Lake speed boating, Indo-Swiss project view, and Kundala Lake. Overnight halt at Munnar.',
          tamilDescription: 'தேக்கடியில் இருந்து புறப்பட்டு மூணார் பயணம். வழியில் ஆனையிறங்கல் அணை காட்சி, லாக்ஹார்ட் கேப், நியாமக்காடு அருவி, தேயிலை தொழிற்சாலை மற்றும் பரந்த தேயிலைத் தோட்டங்கள், போட்டோ பாயிண்ட், எதிரொலி பாறை, மாட்டுப்பட்டி ஏரி வேக படகு சவாரி, இந்தோ-சுவிஸ் பண்ணை & குண்டலா ஏரி பார்வை. மூணாரில் இரவு தங்குதல்.'
        },
        {
          time: 'Day 5',
          place: 'Munnar to Alleppey – Traditional Houseboat Cruise & Overnight Stay',
          tamilPlace: 'மூணார் to ஆலப்புழா – சொகுசு ஹவுஸ்போட் உலா & இரவு தங்குதல்',
          description: 'Check out from Munnar and journey to Alleppey (Venice of the East). Board your private luxury Kerala houseboat by 12:00 PM. Cruise through serene canals, paddy fields, and backwater lagoons while enjoying authentic freshly prepared Kerala cuisine (Lunch, Evening Snacks, and Dinner). Overnight stay aboard the houseboat on the tranquil waters.',
          tamilDescription: 'மூணாரில் இருந்து புறப்பட்டு ஆலப்புழா பயணம். மதியம் 12 மணிக்கு பாரம்பரிய சொகுசு ஹவுஸ்போட்டில் செக்-இன். தென்னை மரங்கள் சூழ்ந்த காயல் கால்வாய்கள் மற்றும் கிராமப்புற இயற்கை அழகை ரசித்தபடி பாரம்பரிய கேரள உணவு உபசரிப்பு (மதிய உணவு, மாலை தேநீர், இரவு உணவு). உப்பங்கழியில் ஹவுஸ்போட்டில் மறக்க முடியாத இரவு தங்குதல்.'
        },
        {
          time: 'Day 6',
          place: 'Alleppey Morning Cruise & Departure Drop',
          tamilPlace: 'ஆலப்புழா காலை உப்பங்கழி உலா & வழியனுப்புதல்',
          description: 'Wake up to a mesmerizing sunrise over the backwaters and enjoy a traditional Kerala breakfast. Check out of the houseboat at 09:00 AM. Transfer and drop-off to Cochin (Kochi) Airport / Railway Station or Madurai / Coimbatore for onward journey.',
          tamilDescription: 'காயல் மீது விடியும் அழகிய காலைக் காட்சி; படகிலேயே சுவையான காலை உணவு. காலை 9:00 மணிக்கு ஹவுஸ்போட் செக்-அவுட் முடித்து கொச்சின் விமான நிலையம்/ரயில் நிலையம் அல்லது மதுரை/கோவைக்கு சௌகரியமான டிராப்.'
        }
      ],
      included: [
        '4 Nights Deluxe Room Accommodation (Kodaikanal, Thekkady, Munnar)',
        '1 Night Luxury Houseboat Cruise & Stay in Alleppey with All Meals (Lunch, Dinner, Breakfast)',
        '6 Days Sightseeing Tours by Dedicated Sanitized Private Car',
        'Pickup in Kodaikanal and Drop-off at Cochin / Madurai / Coimbatore (Airport / Railway Station)',
        'Chauffeur allowances, interstate permits (Tamil Nadu - Kerala), fuel, and road toll taxes included',
        'Package inclusive of all applicable luxury & service taxes'
      ],
      tamilIncluded: [
        '4 இரவுகள் டீலக்ஸ் அறை தங்குமிடம் (கொடைக்கானல், தேக்கடி, மூணார்)',
        '1 இரவு ஆலப்புழா சொகுசு ஹவுஸ்போட் தங்குமிடம் & அனைத்து வேளை உணவு (Lunch, Dinner, Breakfast)',
        'தனி சொகுசு காரில் 6 நாட்கள் முழுமையான சுற்றுலா பயணம்',
        'கொடைக்கானலில் பிக்அப் மற்றும் கொச்சின் / மதுரை / கோவை ரயில்/விமான நிலைய டிராப் வசதி',
        'ஓட்டுநர் படி, தமிழ்நாடு-கேரளா மாநில எல்லை அனுமதி (Interstate Permit), எரிபொருள் & சுங்க வரிகள் அடங்கும்',
        'அனைத்து வரிகளும் உள்ளடங்கிய பேக்கேஜ்'
      ],
      excluded: [
        'Personal expenses like telephone calls, laundry, tips, and camera tickets',
        'Forest safari & wildlife lake boating tickets (can be arranged on request)',
        'Driver night allowances and parking charges outside the scheduled itinerary',
        'Bed Tea / Coffee and personal meals not specified in the package'
      ],
      tamilExcluded: [
        'தொலைபேசி, சலவை, டிப்ஸ், நுழைவுக் கட்டணம் மற்றும் கேமரா கட்டணங்கள் போன்ற தனிப்பட்ட செலவுகள்',
        'வனவிலங்கு சரணாலய படகு சவாரி கட்டணங்கள் (முன்பதிவு செய்து தரப்படும்)',
        'திட்டமிடப்பட்ட பயண அட்டவணைக்கு அப்பாற்பட்ட பார்க்கிங் மற்றும் கூடுதல் ஓட்டுநர் கட்டணங்கள்',
        'பெட் டீ / காபி மற்றும் குறிப்பிடப்படாத தனிப்பட்ட உணவு செலவுகள்'
      ],
      cancellationPolicy: [
        '15 days before scheduled arrival – 90% refund',
        '8 – 14 days before scheduled arrival – 50% refund',
        '7 days or less – no refund'
      ],
      tamilCancellationPolicy: [
        'பயண தேதிக்கு 15 நாட்களுக்கு முன் – 90% கட்டணத் திரும்பப்பெறுதல்',
        'பயண தேதிக்கு 8 முதல் 14 நாட்களுக்குள் – 50% கட்டணத் திரும்பப்பெறுதல்',
        'பயண தேதிக்கு 7 நாட்களுக்குள் – கட்டணம் திரும்பப்பெறப்படாது (No refund)'
      ],
      tariff: {
        sharing: {
          offSeason: 'Rs. 8,999/- Per Person',
          season: 'Rs. 11,999/- Per Person',
          vehicle: 'Deluxe AC Coach + Houseboat Cruise'
        },
        carsHalfSeason: [
          { vehicle: 'Sedan (Dzire / Etios) + Deluxe Rooms & Houseboat', price: 24999, capacity: '4 Pax' },
          { vehicle: 'Innova / Xylo + Deluxe Rooms & Houseboat', price: 34999, capacity: '7-8 Pax' },
          { vehicle: 'Tempo Traveller + Deluxe Rooms & Houseboat', price: 46999, capacity: '12-14 Pax' }
        ],
        carsSeason: [
          { vehicle: 'Sedan (Dzire / Etios) + Deluxe Rooms & Houseboat', price: 29999, capacity: '4 Pax' },
          { vehicle: 'Innova / Xylo + Deluxe Rooms & Houseboat', price: 41999, capacity: '7-8 Pax' },
          { vehicle: 'Tempo Traveller + Deluxe Rooms & Houseboat', price: 54999, capacity: '12-14 Pax' }
        ]
      }
    }
  ]);

  // Adventure Activities from plan.md
  adventureActivities = signal<AdventureActivity[]>([
    {
      id: 'trekking',
      title: 'High Altitude Trekking',
      tamilTitle: 'உயர் மலை ட்ரெக்கிங்',
      difficulty: 'Medium',
      duration: '4-5 Hours',
      price: 1200,
      image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=800&q=80',
      description: 'Trek through pristine pine forests, mist-shrouded ridges, and secret tribal paths with certified mountain guides.',
      location: 'Perumal Peak / Elephant Valley',
      altitude: '2,440 m',
      bestTime: 'October to May',
      included: ['Local certified guide', 'Trekking poles', 'First aid & snacks', 'Forest entry permission']
    },
    {
      id: 'jeep-safari',
      title: 'Offroad Jeep Safari',
      tamilTitle: 'ஆஃப்ரோடு ஜீப் சபாரி',
      difficulty: 'Medium',
      duration: '3-4 Hours',
      price: 2800,
      image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
      description: '4x4 mountain crawler adventure tackling rocky trails, stream crossings, and steep forest climbs to unexplored valleys.',
      location: 'Silent Valley & Vattakanal Ridges',
      altitude: '2,100 m',
      bestTime: 'All Year Round',
      included: ['Modified 4x4 Thar/Jeep', 'Experienced offroad pilot', 'Safety brief', 'Water bottles']
    },
    {
      id: 'camping',
      title: 'Wilderness Ridge Camping',
      tamilTitle: 'கூடார கேம்பிங் & முகாம் தீ',
      difficulty: 'Easy',
      duration: 'Overnight (4 PM - 10 AM)',
      price: 1800,
      image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80',
      description: 'Stargazing at 7,000 feet, crackling campfires, hot mountain BBQ, and waking up to panoramic sea-of-clouds.',
      location: 'Pine Hills / Poombarai Valley',
      altitude: '2,200 m',
      bestTime: 'September to June',
      included: ['Weatherproof alpine tent', 'Sleeping bags & mattresses', 'Campfire with music', 'Dinner & Breakfast']
    },
    {
      id: 'sunrise-trek',
      title: 'Perumal Peak Sunrise Trek',
      tamilTitle: 'சூரிய உதய உச்சி நடைபயணம்',
      difficulty: 'Hard',
      duration: '5 Hours (Starts 4:30 AM)',
      price: 1500,
      image: 'https://images.unsplash.com/photo-1470246973918-29a93221c455?auto=format&fit=crop&w=800&q=80',
      description: 'Reach the summit before dawn to witness the majestic orange sunrise breaking through rolling cloud blankets.',
      location: 'Perumalmalai',
      altitude: '2,440 m',
      bestTime: 'November to April',
      included: ['Headlamp / torch', 'Summit guide', 'Energy drinks & dry fruits', 'Summit photography']
    },
    {
      id: 'sunset-point',
      title: 'Sunset Point & Golden Hour Tour',
      tamilTitle: 'சூரிய அஸ்தமன காட்சி உலா',
      difficulty: 'Easy',
      duration: '2.5 Hours (Starts 4:00 PM)',
      price: 900,
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
      description: 'Catch dramatic purple and crimson mountain twilights at the highest uncrowded cliff vantage points.',
      location: 'Vattakanal Cliff / Moir Point',
      altitude: '2,150 m',
      bestTime: '5:15 PM - 6:30 PM',
      included: ['Private pickup & drop', 'Hot hill-station tea & snacks', 'Photographer tips']
    },
    {
      id: 'cycling',
      title: 'Lake Perimeter & Pine Trail Cycling',
      tamilTitle: 'ஏரி & பைன் காடு சைக்கிளிங்',
      difficulty: 'Easy',
      duration: '2 Hours',
      price: 450,
      image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80',
      description: 'Pedal around the scenic 5 km perimeter of Kodai Lake and gentle forested gravel tracks with mountain bikes.',
      location: 'Kodai Lake & Upper Shola Road',
      altitude: '2,133 m',
      bestTime: '6:30 AM - 10:00 AM',
      included: ['Geared mountain cycle', 'Safety helmet', 'Route map guide']
    },
    {
      id: 'bird-watching',
      title: 'Western Ghats Bird Watching',
      tamilTitle: 'மேற்கு தொடர்ச்சி மலை பறவைகள் கண்காணிப்பு',
      difficulty: 'Easy',
      duration: '3 Hours',
      price: 1100,
      image: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=800&q=80',
      description: 'Spot endemic species including the Nilgiri Flycatcher, White-bellied Shortwing, and Palani Laughingthrush.',
      location: 'Berijam Fringe & Bombay Shola',
      altitude: '2,250 m',
      bestTime: '6:00 AM - 9:00 AM',
      included: ['Naturalist birding guide', 'High-magnification binocular', 'Bird checklist booklet']
    },
    {
      id: 'photography-tours',
      title: 'Mountain Photography Expeditions',
      tamilTitle: 'மலைப்பகுதி புகைப்பட பயணம்',
      difficulty: 'Easy',
      duration: '4 Hours',
      price: 1600,
      image: 'https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?auto=format&fit=crop&w=800&q=80',
      description: 'Led by a published landscape photographer targeting mist layers, terraced village geometry, and hidden water pools.',
      location: 'Poombarai Terraces & Pine Shola',
      altitude: '2,100 m',
      bestTime: 'Early Morning & Late Afternoon',
      included: ['Photo guide with route access', 'Composition tips', 'Post-processing guide sheet']
    }
  ]);

  // Destinations for interactive map & cards
  destinations = signal<Destination[]>([
    {
      id: 'pillar-rocks',
      name: 'Pillar Rocks',
      tamilName: 'தூண் பாறைகள்',
      tagline: 'Gigantic 400-foot vertical granite monoliths',
      altitude: '2,200 m',
      distanceFromTown: '7.5 km from Lake',
      entryFee: '₹10 per person',
      bestTime: '10:00 AM - 3:00 PM (Before mist settles)',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
      description: 'Three majestic granite pillars rising vertically to a dizzying 400 feet, offering stunning valley glimpses and dramatic mist roll-ins.',
      coordinates: { x: 38, y: 62 },
      highlights: ['Mini garden viewpoint', 'Camera viewpoint', 'Warm tea & fried corn stalls']
    },
    {
      id: 'pine-forest',
      name: 'Pine Forest',
      tamilName: 'பைன் காடுகள்',
      tagline: 'Towering Himalayan pine groves planted in 1906',
      altitude: '2,150 m',
      distanceFromTown: '8 km from Lake',
      entryFee: 'Free (Parking ₹50)',
      bestTime: '8:00 AM - 11:30 AM (Soft sunbeams)',
      image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
      description: 'A cinematic wonderland of straight, towering pine trunks casting long shadows on fallen pine-needle beds. Prime movie filming location.',
      coordinates: { x: 42, y: 55 },
      highlights: ['Cinematic sun rays', 'Horse riding', 'Calm forest meditation']
    },
    {
      id: 'guna-cave',
      name: 'Guna Cave (Devil\'s Kitchen)',
      tamilName: 'குணா குகை',
      tagline: 'Deep mystical cavern chambers between rock pillars',
      altitude: '2,230 m',
      distanceFromTown: '8.5 km from Lake',
      entryFee: '₹10 per person',
      bestTime: '9:00 AM - 4:00 PM',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
      description: 'Deep natural rock crevices surrounded by intertwining exposed tree roots and thick mist. Famous from Kamal Haasan\'s movie Guna.',
      coordinates: { x: 45, y: 68 },
      highlights: ['Tree root photography', 'Pine tree canopy walkway', 'Chilled mist currents']
    },
    {
      id: 'poombarai',
      name: 'Poombarai Village Terraces',
      tamilName: 'பூம்பாறை படிநிலைப் பண்ணைகள்',
      tagline: '3,000-year-old terraced agriculture amphitheater',
      altitude: '1,920 m',
      distanceFromTown: '18 km from Lake',
      entryFee: 'Free',
      bestTime: '9:00 AM - 12:00 PM & 3:00 PM - 5:30 PM',
      image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
      description: 'A breathtaking village surrounded by stepped emerald hills growing famous Kodaikanal hill-garlic and vegetables. Vibrant colorful house clusters.',
      coordinates: { x: 22, y: 40 },
      highlights: ['Ancient Murugan temple', 'Organic garlic markets', 'Terraced valley viewpoints']
    },
    {
      id: 'mannavanur',
      name: 'Mannavanur Eco Lake & Meadows',
      tamilName: 'மன்னவனூர் சூழல் ஏரி & புல்வெளி',
      tagline: 'Rolling green pastures resembling the Swiss Alps',
      altitude: '1,880 m',
      distanceFromTown: '32 km from Lake',
      entryFee: '₹25 per person',
      bestTime: '10:00 AM - 4:00 PM',
      image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=800&q=80',
      description: 'High-altitude agricultural research farm with hundreds of grazing sheep, expansive calm lake with coracle and kayak rides.',
      coordinates: { x: 12, y: 28 },
      highlights: ['Coracle & Kayak boating', 'Sheep farm tours', 'Pine tree picnic spots']
    },
    {
      id: 'berijam-lake',
      name: 'Berijam Lake',
      tamilName: 'பேரிஜம் ஏரி',
      tagline: 'Pristine protected reserve in deep shola woods',
      altitude: '2,165 m',
      distanceFromTown: '21 km from Lake',
      entryFee: 'Forest Permit Required (Included in our tour)',
      bestTime: '9:30 AM - 1:30 PM',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
      description: 'A calm, glass-like natural freshwater lake hidden inside core forest zone. Zero plastic zone with deer and wild gaur sightings.',
      coordinates: { x: 18, y: 72 },
      highlights: ['Protected wilderness', 'Caps Fly Valley on the route', 'Purest water reservoir']
    }
  ]);

  // Stays: Tent stay & curated hotels
  stays = signal<StayAccommodation[]>([
    {
      id: 'ridge-tent-camp',
      name: 'Misty Ridge Alpine Tents (Poombarai)',
      tamilName: 'மிஸ்டி ரிட்ஜ் அல்பைன் கூடாரங்கள் (பூம்பாறை)',
      type: 'tent',
      location: 'Poombarai Terrace Hills (7,200 ft)',
      tamilLocation: 'பூம்பாறை மலை பள்ளத்தாக்கு (7,200 அடி)',
      pricePerNight: 1499,
      rating: 4.9,
      reviewsCount: 185,
      image: 'https://kodaitent.com/wp-content/uploads/2022/11/WhatsApp-Image-2022-11-27-at-10.29.32fgf.jpg',
      amenities: ['3 Times Meal (Veg/Non-Veg)', 'Camp Fire with Music', 'Free WiFi Internet', 'All Activities Included', 'Clean Restrooms & Hot Water', 'Free Pickup & Drop'],
      tamilAmenities: ['3 வேளை உணவு (சைவம்/அசைவம்)', 'கேம்ப்ஃபையர் மற்றும் இசை', 'இலவச வைஃபை', 'அனைத்து செயல்பாடுகளும் இலவசம்', 'சுத்தமான கழிப்பறை & சுடுநீர்', 'இலவச பிக்அப் & டிராப்'],
      description: 'Escape into the heart of nature perched on a private mountain ridge overlooking Poombarai terrace valley. Double-layer waterproof alpine tents, 3-times buffet meals, campfire, and sunrise valley treks.',
      tamilDescription: 'பூம்பாறை பள்ளத்தாக்கின் எழில் கொஞ்சும் மலை முகட்டில் கூடார தங்கல். இரட்டை அடுக்கு நீர்ப்புகா கூடாரங்கள், 3 வேளை அறுசுவை உணவு, இரவு கேம்ப்ஃபையர் மற்றும் மலை உலா.',
      badge: 'Bestseller Tent',
      tamilBadge: 'அதிகம் விற்கும் கூடாரம்',
      capacity: '2-4 Guests',
      tamilCapacity: '2-4 நபர்கள்',
      bedType: 'Alpine Sleep Mats & Thermal Sleeping Bags',
      tamilBedType: 'அல்பைன் மெத்தை & ஸ்லீப்பிங் பேக்ஸ்'
    },
    {
      id: 'dome-glamping-tent',
      name: 'Luxury Glamping Dome Tents',
      tamilName: 'சொகுசு க்ளம்பிங் டோம் கூடாரங்கள்',
      type: 'tent',
      location: 'Pine Hills / Near Pillar Rocks Forest',
      tamilLocation: 'பைன் ஹில்ஸ் / பில்லர் ராக்ஸ் அருகில்',
      pricePerNight: 1999,
      rating: 4.95,
      reviewsCount: 142,
      image: 'https://kodaitent.com/wp-content/uploads/2022/11/WhatsApp-Image-2022-11-27-at-10.28.25f.jpg',
      amenities: ['Geodesic Stargazer Dome', 'King-Size Bedding & Heaters', '3 Times Meals Included', 'Private Sit-Out Deck', 'Camp Fire & BBQ Dinner', 'Free High-Speed WiFi'],
      tamilAmenities: ['நட்சத்திரம் பார்க்கும் டோம்', 'கிங்-சைஸ் படுக்கை & ஹீட்டர்', '3 வேளை உணவு உள்ளடக்கம்', 'தனி பால்கனி தளம்', 'கேம்ப்ஃபையர் & பார்பிக்யூ டின்னர்', 'இலவச அதிவேக வைஃபை'],
      description: 'Luxurious glamping dome tents equipped with modern comforts, thick plush bedding, clean attached washrooms, and panoramic valley views surrounded by the soothing scent of pine trees.',
      tamilDescription: 'நவீன வசதிகள், தடிமனான சொகுசு மெத்தை, இணைக்கப்பட்ட கழிப்பறைகள் மற்றும் பைன் மர வாசனை நிறைந்த அழகிய பள்ளத்தாக்கு பார்வையுடன் கூடிய நவீன டோம் கூடாரங்கள்.',
      badge: 'Luxury Glamping',
      tamilBadge: 'சொகுசு க்ளம்பிங்',
      capacity: '2-3 Guests',
      tamilCapacity: '2-3 நபர்கள்',
      bedType: 'Queen Glamping Mattress',
      tamilBedType: 'குயின் க்ளம்பிங் மெத்தை'
    },
    {
      id: 'family-camping-resort',
      name: 'Kodaikanal Tent Resort & Camp',
      tamilName: 'கொடைக்கானல் டென்ட் ரிசார்ட் & முகாம்',
      type: 'tent',
      location: 'Upper Shola Reserve / Lakeside Fringe',
      tamilLocation: 'அப்பர் சோலா ரிசர்வ் / ஏரி எல்லை',
      pricePerNight: 1699,
      rating: 4.88,
      reviewsCount: 120,
      image: 'https://kodaitent.com/wp-content/uploads/2022/11/WhatsApp-Image-2022-11-27-at-10.17.12.jpg',
      amenities: ['Spacious Multi-Person Tents', 'Kid-Friendly Buffet Included', 'Complimentary Welcome Drink', 'Bonfire & Stargazing', 'Free Parking', '24/7 Camp Service'],
      tamilAmenities: ['விசாலமான கூடாரங்கள்', 'குழந்தைகளுக்கான உணவு வசதி', 'வரவேற்பு பானம்', 'கேம்ப்ஃபையர் & விண்மீன் பார்வை', 'இலவச பார்க்கிங்', '24/7 முகாம் சேவை'],
      description: 'Combines rustic outdoor camping with modern resort comforts. Wake up to the sound of chirping birds, trek through private shola trails, and enjoy outdoor dining under starry skies.',
      tamilDescription: 'இயற்கை எழிலும் ரிசார்ட் வசதிகளும் இணைந்த கூடார அனுபவம். பறவைகளின் இன்னிசை, சோலைக்காடு மலையேற்றம் மற்றும் நட்சத்திரங்களின் கீழ் இரவு உணவு.',
      badge: 'Family & Group Camp',
      tamilBadge: 'குடும்ப & குழு முகாம்',
      capacity: '3-6 Guests',
      tamilCapacity: '3-6 நபர்கள்',
      bedType: 'Multi-Bed Family Setup',
      tamilBedType: 'பல படுக்கைகள் கொண்ட குடும்ப அமைப்பு'
    },
    {
      id: 'deluxe-room',
      name: 'Deluxe Room',
      tamilName: 'டீலக்ஸ் அறை',
      type: 'hotel',
      category: 'deluxe',
      location: 'Near Kodaikanal Bus Stand & Town Lake',
      tamilLocation: 'பஸ் நிலையம் & கொடை ஏரி அருகில்',
      pricePerNight: 1499,
      rating: 4.8,
      reviewsCount: 210,
      image: 'https://kodaitent.com/wp-content/uploads/2022/11/room1-1.jpg',
      amenities: ['Spacious Car Parking', '24 Hours Current Backup', 'Hot Water Generator', 'Free High-Speed Wi-Fi', 'Well Furnished Room', 'Large Master Bathroom', 'Satellite & Cable TV'],
      tamilAmenities: ['விசாலமான கார் பார்க்கிங்', '24 மணி நேர மின்சார பேக்கப்', 'சுடுநீர் கீசர் வசதி', 'இலவச அதிவேக வைஃபை', 'நேர்த்தியான தளபாடங்கள்', 'பெரிய குளியலறை', 'சாட்டிலைட் டிவி'],
      description: 'Comfortable, well-furnished budget room featuring a comfortable queen bed, hot water generator geyser, sanitized master bathroom, and city valley views. Located close to the Bus Stand for ultimate travel convenience.',
      tamilDescription: 'வசதியான, நேர்த்தியாக வடிவமைக்கப்பட்ட பட்ஜெட் அறை. குயின் படுக்கை, சுடுநீர் வசதி, சுத்தமான கழிப்பறை மற்றும் பள்ளத்தாக்கு பார்வை கொண்ட அறை.',
      badge: 'Best Budget Value',
      tamilBadge: 'சிறந்த பட்ஜெட் மதிப்பு',
      capacity: '2 Adults + 1 Child',
      tamilCapacity: '2 பெரியவர்கள் + 1 குழந்தை',
      bedType: 'Queen-Size Bed',
      tamilBedType: 'குயின்-சைஸ் படுக்கை'
    },
    {
      id: 'super-deluxe-room',
      name: 'Super Deluxe Room',
      tamilName: 'சூப்பர் டீலக்ஸ் அறை',
      type: 'hotel',
      category: 'super-deluxe',
      location: 'Upper Lake Road / Valley View Corridor',
      tamilLocation: 'அப்பர் லேக் ரோடு / வேலி வியூ',
      pricePerNight: 2199,
      rating: 4.9,
      reviewsCount: 275,
      image: 'https://kodaitent.com/wp-content/uploads/2022/11/rooms2.jpg',
      amenities: ['Private Balconies with Valley View', 'Kingsize Bed', '24 Hours Room Service', 'Tea/Coffee Facilities', 'Personal In-Room Safe', 'Free High-Speed Wi-Fi', 'Hot Water Generator', 'Direct Dial Telephone'],
      tamilAmenities: ['பள்ளத்தாக்கு பார்வை பால்கனி', 'கிங்சைஸ் படுக்கை', '24 மணி நேர அறை சேவை', 'டீ/காபி வசதி', 'அறை பாதுகாப்பு பெட்டகம்', 'இலவச அதிவேக வைஃபை', 'சுடுநீர் கீசர்', 'நேரடி தொலைபேசி'],
      description: 'Spacious super deluxe room featuring an ultra-comfortable king bed, private scenic balcony with misty valley vistas, dedicated dining table, tea/coffee maker, direct dial telephone, and 24-hour in-room dining.',
      tamilDescription: 'அல்ட்ரா-கம்ஃபோர்ட் கிங் படுக்கை, பனிமூட்ட பள்ளத்தாக்கு காட்சியுடன் கூடிய தனி பால்கனி, உணவு மேஜை, டீ/காபி மேக்கர் மற்றும் 24 மணி நேர அறை சேவை.',
      badge: 'Most Popular',
      tamilBadge: 'மிகவும் பிரபலம்',
      capacity: '2-3 Adults',
      tamilCapacity: '2-3 பெரியவர்கள்',
      bedType: 'King-Size Bed',
      tamilBedType: 'கிங்-சைஸ் படுக்கை'
    },
    {
      id: 'family-room',
      name: 'Spacious Family Room',
      tamilName: 'விசாலமான குடும்ப அறை',
      type: 'hotel',
      category: 'family',
      location: 'Central Kodaikanal (Walk to Lake & Coaker\'s Walk)',
      tamilLocation: 'மைய கொடைக்கானல் (ஏரி & கோக்கர்ஸ் வாக் நடை தூரம்)',
      pricePerNight: 3499,
      rating: 4.92,
      reviewsCount: 320,
      image: 'https://kodaitent.com/wp-content/uploads/2022/11/rooms3.jpg',
      amenities: ['Children\'s Play Area Access', 'Dining Table & Living Space', 'Large Master Bathroom with Tub', '24 Hours Room Service', 'Spacious Car Parking', 'Free Wi-Fi', 'Firecamp Lawn Access', 'Veg & Non-Veg Restaurant'],
      tamilAmenities: ['குழந்தைகள் விளையாட்டு பகுதி', 'டைனிங் டேபிள் & வரவேற்பறை', 'பாத் டப் கொண்ட பெரிய குளியலறை', '24 மணி நேர அறை சேவை', 'விசாலமான கார் பார்க்கிங்', 'இலவச வைஃபை', 'கேம்ப்ஃபையர் புல்வெளி', 'சைவ & அசைவ உணவகம்'],
      description: 'Expansive family room curated for family vacations. Offers multiple beds, large master bathroom with tub and shower, dining table, children play area access, and 24-hour power generator backup.',
      tamilDescription: 'குடும்ப விடுமுறைக்கு ஏற்ற பெரிய அறை. பல படுக்கைகள், குளியலறை தொட்டியுடன் கூடிய பெரிய குளியலறை, குழந்தைகள் விளையாடும் இடம் மற்றும் 24 மணி நேர பவர் பேக்கப்.',
      badge: 'Family Favorite',
      tamilBadge: 'குடும்பங்களின் தேர்வு',
      capacity: '4-6 Guests',
      tamilCapacity: '4-6 நபர்கள்',
      bedType: '2 Queen Beds + Extra Rollaway',
      tamilBedType: '2 குயின் படுக்கைகள் + கூடுதல் ரோலவே'
    },
    {
      id: 'lake-view-resort',
      name: 'Kodaikanal Lake View Resort',
      tamilName: 'கொடைக்கானல் ஏரி முகப்பு ரிசார்ட்',
      type: 'resort',
      category: 'lake-view',
      location: 'Direct Kodaikanal Lake Promenade',
      tamilLocation: 'கொடைக்கானல் ஏரி நடைபாதை முகப்பு',
      pricePerNight: 3899,
      rating: 4.88,
      reviewsCount: 195,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
      amenities: ['Panoramic Lake View Balconies', 'Multi-Cuisine Veg & Non-Veg Dining', 'Conference Hall', 'Fitness Center / GYM', '24 Hours Reception Service', 'Spacious Car Parking', 'Lift Facility'],
      tamilAmenities: ['ஏரி பார்வை பால்கனிகள்', 'சைவ மற்றும் அசைவ உணவகம்', 'மாநாட்டு அரங்கம்', 'உடற்பயிற்சி கூடம் / ஜிம்', '24 மணி நேர வரவேற்பு சேவை', 'விசாலமான பார்க்கிங்', 'லிப்ட் வசதி'],
      description: 'Enjoy breathtaking views of the picturesque Kodaikanal Lake while staying in serene luxury. Perfect for a tranquil getaway, featuring lakeside balconies, fitness center, conference hall, and multi-cuisine restaurant.',
      tamilDescription: 'அழகிய கொடைக்கானல் ஏரியின் பரந்த காட்சிகளை ரசித்தபடி தங்கும் சொகுசு ரிசார்ட். ஏரி முகப்பு பால்கனிகள், உடற்பயிற்சி கூடம், மாநாட்டு கூடம் மற்றும் பலசுவை உணவகம்.',
      badge: 'Lake View Retreat',
      tamilBadge: 'ஏரி முகப்பு தங்குமிடம்',
      capacity: '2-4 Guests',
      tamilCapacity: '2-4 நபர்கள்',
      bedType: 'King-Size Bed & Sofa Bed',
      tamilBedType: 'கிங் படுக்கை & சோபா பெட்'
    },
    {
      id: 'kodaikanal-cottages',
      name: 'Kodaikanal Pine Wood Cottages',
      tamilName: 'கொடைக்கானல் பைன் மர காட்டேஜ்கள்',
      type: 'cottage',
      category: 'cottage',
      location: 'Coaker\'s Walk & Misty Pine Corridor',
      tamilLocation: 'கோக்கர்ஸ் வாக் & பைன் மர பகுதி',
      pricePerNight: 2999,
      rating: 4.85,
      reviewsCount: 188,
      image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
      amenities: ['Independent 2-BHK Private Cottage', 'Private Lawn & Campfire Area', '24/7 Caretaker & Current Backup', 'Spacious Car Parking', 'Dining Table & Kitchen Facility', 'Hot Water Generator'],
      tamilAmenities: ['தனி 2-BHK பிரைவேட் காட்டேஜ்', 'தனி புல்வெளி & கேம்ப்ஃபையர் பகுதி', '24/7 காப்பாளர் & மின்சார பேக்கப்', 'விசாலமான கார் பார்க்கிங்', 'டைனிங் டேபிள் & சமையலறை வசதி', 'சுடுநீர் கீசர்'],
      description: 'Experience the charm of Kodaikanal with cozy cottages ideal for families and groups. Offers a homely vibe, spacious rooms, private lawns, campfire arrangements, and easy access to major tourist spots.',
      tamilDescription: 'குடும்பங்கள் மற்றும் நண்பர்கள் குழுக்களுக்கு ஏற்ற அமைதியான காட்டேஜ்கள். வீட்டு போன்ற சூழல், தனி புல்வெளி, கேம்ப்ஃபையர் வசதி மற்றும் சுற்றுலா இடங்களுக்கு எளிதான அணுகல்.',
      badge: 'Private Cottage',
      tamilBadge: 'தனி மர காட்டேஜ்',
      capacity: '4-8 Guests',
      tamilCapacity: '4-8 நபர்கள்',
      bedType: '2 King Bedrooms',
      tamilBedType: '2 கிங் படுக்கையறைகள்'
    },
    {
      id: 'kodaikanal-homestay',
      name: 'Serene Mountain View Homestay',
      tamilName: 'அமைதியான மலை முகப்பு ஹோம்ஸ்டே',
      type: 'homestay',
      category: 'homestay',
      location: 'Poombarai Terraced Valley View',
      tamilLocation: 'பூம்பாறை படிமுறை பள்ளத்தாக்கு பார்வை',
      pricePerNight: 2299,
      rating: 4.9,
      reviewsCount: 142,
      image: 'https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=800&q=80',
      amenities: ['Terrace Mountain Valley View', 'Home Cooked Fresh Food', 'Personalized Local Hospitality', 'Hot Water 24/7', 'Safe Car Parking', 'Firecamp on Request'],
      tamilAmenities: ['மலை பள்ளத்தாக்கு பார்வை மாடி', 'சுவையான வீட்டு உணவு', 'அன்பான உள்ளூர் உபசரிப்பு', '24/7 சுடுநீர் வசதி', 'பாதுகாப்பான கார் பார்க்கிங்', 'கேம்ப்ஃபையர் வசதி'],
      description: 'Choose from authentic homestays in Kodaikanal with scenic mountain views and lush greenery. Enjoy warm personalized hospitality, delicious local dining, and a tranquil stay that truly makes you feel at home.',
      tamilDescription: 'இயற்கை எழில் கொஞ்சும் மலை காட்சிகளுடன் கூடிய பாரம்பரிய ஹோம்ஸ்டே. அன்பான உபசரிப்பு, சுவையான உள்ளூர் வீட்டு உணவு மற்றும் வீட்டில் இருப்பது போன்ற உணர்வு.',
      badge: 'Authentic Homestay',
      tamilBadge: 'பாரம்பரிய ஹோம்ஸ்டே',
      capacity: '2-5 Guests',
      tamilCapacity: '2-5 நபர்கள்',
      bedType: 'Queen Bed + Single Bed',
      tamilBedType: 'குயின் படுக்கை + சிங்கிள் பெட்'
    },
    {
      id: 'private-pool-resort',
      name: 'Kodaikanal Private Pool Villa & Resort',
      tamilName: 'கொடைக்கானல் பிரைவேட் பூல் வில்லா & ரிசார்ட்',
      type: 'resort',
      category: 'private-pool',
      location: 'Shenbaganur Private Forest Estate',
      tamilLocation: 'செண்பகனூர் பிரைவேட் எஸ்டேட்',
      pricePerNight: 5499,
      rating: 4.96,
      reviewsCount: 110,
      image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
      amenities: ['Private Heated Plunge Pool', 'Private Balconies & Forest Deck', 'Personal In-Room Safe', 'Shower & Bath Tub / Jacuzzi', 'High-Speed Wi-Fi', '24 Hours In-Room Dining', 'King-Size Bed'],
      tamilAmenities: ['தனி சூடான நீச்சல் குளம் (Plunge Pool)', 'தனி பால்கனி & காட்டு தளம்', 'அறை பாதுகாப்பு பெட்டகம்', 'ஜாக்குசி / குளியல் தொட்டி', 'அதிவேக வைஃபை', '24 மணி நேர அறை உணவு சேவை', 'கிங்-சைஸ் படுக்கை'],
      description: 'Elevate your vacation by booking luxurious resorts with private plunge pools. These exclusive accommodations provide ultimate relaxation, total privacy, private decks, and stunning forest surroundings.',
      tamilDescription: 'தனி நீச்சல் குளத்துடன் கூடிய அதிநவீன சொகுசு ரிசார்ட். முழுமையான தனிமை, அமைதியான காடுகள் சூழ்ந்த சூழல், தனி பால்கனி தளம் மற்றும் உயர்தர வசதிகள்.',
      badge: 'Private Pool Villa',
      tamilBadge: 'பிரைவேட் பூல் வில்லா',
      capacity: '2-4 Guests',
      tamilCapacity: '2-4 நபர்கள்',
      bedType: 'Super King Suite',
      tamilBedType: 'சூப்பர் கிங் சூட்'
    }
  ]);

  getPackageById(id: string): TourPackage | undefined {
    return this.packages().find(p => p.id === id);
  }

  getAdventureById(id: string): AdventureActivity | undefined {
    return this.adventureActivities().find(a => a.id === id);
  }
}
