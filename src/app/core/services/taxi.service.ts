import { Injectable, signal } from '@angular/core';
import { TaxiTariff, PickupDropTariff, DayRentalTariff, BusTimetableItem } from '../models/taxi.model';

@Injectable({
  providedIn: 'root'
})
export class TaxiService {
  // 4 Client Sightseeing Tour Tariffs
  sightseeingTariffs = signal<TaxiTariff[]>([
    {
      id: 'fullday-tour',
      title: 'Kodaikanal Fullday Sightseeing Tour Tariff',
      clientHeading: 'kodaikanal fullday sightseeing tour tariff',
      tamilTitle: 'கொடைக்கானல் முழு நாள் சுற்றுலா டாக்சி கட்டணம்',
      routeName: 'Kodaikanal Fullday Sightseeing Tour',
      tamilRouteName: 'கொடைக்கானல் முழு நாள் சுற்றுலா',
      slug: 'fullday-tour',
      badge: 'MOST POPULAR',
      popular: true,
      description: 'Covers premier iconic attractions of Kodaikanal in a relaxed full-day private journey with flexible timings.',
      tamilDescription: 'கொடைக்கானலின் மிக முக்கிய 14 சுற்றுலா தலங்களை உள்ளடக்கிய முழு நாள் சொகுசு டாக்சி சுற்றுலா.',
      coveredPoints: [
        'Coaker\'s Walk',
        'Vaigaidam View',
        'Upper Lake View',
        'Moir Point',
        'Shanthi Valley',
        'Guna Cave (Devils Kitchen)',
        'Pillar Rocks',
        'Pine Tree Forest',
        'Golf Course',
        'Pambar Falls',
        'Bryant Park',
        'Green Valley View',
        'Kodai Lake & Boating'
      ],
      duration: '09:30 AM – 04:00 PM (Full Day)',
      distanceKm: '55 km',
      timing: '09:30 AM - 04:00 PM',
      vehicles: [
        {
          vehicle: 'Etios / Dzire / Swift',
          headerLabel: 'ETIOS/INDICO/SWIFT',
          tamilVehicle: 'எட்டியோஸ் / டிசையர் / ஸ்விப்ட்',
          seats: '4+1 Seater',
          seasonPrice: 2400,
          offSeasonPrice: 2000,
          category: 'Sedan'
        },
        {
          vehicle: 'Innova',
          headerLabel: 'INNOVA',
          tamilVehicle: 'இன்னோவா',
          seats: '7+1 Seater',
          seasonPrice: 3000,
          offSeasonPrice: 2600,
          category: 'SUV'
        },
        {
          vehicle: 'Indica',
          headerLabel: 'INDICA',
          tamilVehicle: 'இண்டிகா',
          seats: '4+1 Seater',
          seasonPrice: 2200,
          offSeasonPrice: 1800,
          category: 'Hatchback'
        },
        {
          vehicle: 'Tavera',
          headerLabel: 'TAVERA',
          tamilVehicle: 'டவேரா',
          seats: '7+1 Seater',
          seasonPrice: 2800,
          offSeasonPrice: 2400,
          category: 'SUV'
        },
        {
          vehicle: 'Tempo Traveller',
          headerLabel: 'TEMPO',
          tamilVehicle: 'டெம்போ டிராவலர்',
          seats: '12-14 Seater',
          seasonPrice: 4000,
          offSeasonPrice: 3000,
          category: 'Tempo'
        },
        {
          vehicle: '21 Seats Bus',
          headerLabel: '21 SEATS BUS',
          tamilVehicle: '21 சீட் மினி பஸ்',
          seats: '21 Seater Mini Bus',
          seasonPrice: 4800,
          offSeasonPrice: 4000,
          category: 'Mini Bus'
        }
      ],
      sedanRate: 2400,
      suvRate: 3000,
      tempoRate: 4000
    },
    {
      id: 'park-tour',
      title: 'Kodaikanal Park Sightseeing Tour Tariff',
      clientHeading: 'kodaikanal park sightseeing tour tariff',
      tamilTitle: 'கொடைக்கானல் பார்க் & உள்ளூர் சுற்றுலா கட்டணம்',
      routeName: 'Kodaikanal Park Sightseeing Tour',
      tamilRouteName: 'கொடைக்கானல் பார்க் சுற்றுலா',
      slug: 'park-tour',
      badge: 'FAMILY FAVORITE',
      popular: false,
      description: 'Delightful family-friendly tour covering beautiful parks, botanical gardens, serene viewpoints, and lake drop.',
      tamilDescription: 'குடும்பத்துடன் கண்டு ரசிக்கக்கூடிய பிரையண்ட் பார்க், செட்டியார் பார்க் மற்றும் குறிஞ்சி ஆண்டவர் கோவில் உலா.',
      coveredPoints: [
        'Kurinji Andavar Temple',
        'Palani Viewpoint',
        'Jain Temple',
        'Kodai City View',
        'Chettiar Park',
        'Bryant Park',
        'Kodai Lake Drop'
      ],
      duration: '09:30 AM – 04:00 PM',
      distanceKm: '35 km',
      timing: '09:30 AM - 04:00 PM',
      vehicles: [
        {
          vehicle: 'Etios / Dzire / Swift',
          headerLabel: 'ETIOS/INDICO/SWIFT',
          tamilVehicle: 'எட்டியோஸ் / டிசையர் / ஸ்விப்ட்',
          seats: '4+1 Seater',
          seasonPrice: 2000,
          offSeasonPrice: 1500,
          category: 'Sedan'
        },
        {
          vehicle: 'Innova',
          headerLabel: 'INNOVA',
          tamilVehicle: 'இன்னோவா',
          seats: '7+1 Seater',
          seasonPrice: 2400,
          offSeasonPrice: 1800,
          category: 'SUV'
        },
        {
          vehicle: 'Indica',
          headerLabel: 'INDICA',
          tamilVehicle: 'இண்டிகா',
          seats: '4+1 Seater',
          seasonPrice: 1600,
          offSeasonPrice: 1400,
          category: 'Hatchback'
        },
        {
          vehicle: 'Tavera',
          headerLabel: 'TAVERA',
          tamilVehicle: 'டவேரா',
          seats: '7+1 Seater',
          seasonPrice: 2000,
          offSeasonPrice: 1600,
          category: 'SUV'
        },
        {
          vehicle: 'Tempo Traveller',
          headerLabel: 'TEMPO',
          tamilVehicle: 'டெம்போ டிராவலர்',
          seats: '12-14 Seater',
          seasonPrice: 3000,
          offSeasonPrice: 2600,
          category: 'Tempo'
        },
        {
          vehicle: '21 Seats Bus',
          headerLabel: '21 SEATS BUS',
          tamilVehicle: '21 சீட் மினி பஸ்',
          seats: '21 Seater Mini Bus',
          seasonPrice: 3500,
          offSeasonPrice: 3000,
          category: 'Mini Bus'
        }
      ],
      sedanRate: 2000,
      suvRate: 2400,
      tempoRate: 3000
    },
    {
      id: 'forest-tour',
      title: 'Kodaikanal Forest Sightseeing Tour Tariff',
      clientHeading: 'kodaikanal forest sightseeing tour tariff',
      tamilTitle: 'கொடைக்கானல் வன சுற்றுலா டாக்சி கட்டணம்',
      routeName: 'Kodaikanal Forest Sightseeing Tour',
      tamilRouteName: 'கொடைக்கானல் வன சுற்றுலா (பேரிஜம்)',
      slug: 'forest-tour',
      badge: 'NATURE SAFARI',
      popular: false,
      description: 'Breathtaking forest safari drive through protected pine valleys, deep shola forests, watch towers, and Berijam lake reserve.',
      tamilDescription: 'பாதுகாக்கப்பட்ட பேரிஜம் காடுகள், சைலன்ட் வேலி மற்றும் கேப்ஸ் ப்ளை வியூ பாயிண்ட் சவாரி.',
      coveredPoints: [
        'Moir Viewpoint',
        'Green Mountain View',
        'Fire Watching Tower',
        'Silent Valley View',
        'Caps Fly Valley',
        'Mathikettan Shola Forest',
        'Medicinal Plantation',
        'Berijam Lake View & Gate',
        'Kodai City Drop'
      ],
      duration: '09:30 AM – 04:00 PM',
      distanceKm: '60 km',
      timing: '09:30 AM - 04:00 PM',
      vehicles: [
        {
          vehicle: 'Etios / Dzire / Swift',
          headerLabel: 'ETIOS/INDICO/SWIFT',
          tamilVehicle: 'எட்டியோஸ் / டிசையர் / ஸ்விப்ட்',
          seats: '4+1 Seater',
          seasonPrice: 2800,
          offSeasonPrice: 2600,
          category: 'Sedan'
        },
        {
          vehicle: 'Innova',
          headerLabel: 'INNOVA',
          tamilVehicle: 'இன்னோவா',
          seats: '7+1 Seater',
          seasonPrice: 3500,
          offSeasonPrice: 3000,
          category: 'SUV'
        },
        {
          vehicle: 'Indica',
          headerLabel: 'INDICA',
          tamilVehicle: 'இண்டிகா',
          seats: '4+1 Seater',
          seasonPrice: 2800,
          offSeasonPrice: 2600,
          category: 'Hatchback'
        },
        {
          vehicle: 'Tavera',
          headerLabel: 'TAVERA',
          tamilVehicle: 'டவேரா',
          seats: '7+1 Seater',
          seasonPrice: 3200,
          offSeasonPrice: 3000,
          category: 'SUV'
        },
        {
          vehicle: 'Tempo Traveller',
          headerLabel: 'TEMPO',
          tamilVehicle: 'டெம்போ டிராவலர்',
          seats: '12-14 Seater',
          seasonPrice: 4500,
          offSeasonPrice: 4000,
          category: 'Tempo'
        },
        {
          vehicle: '21 Seats Bus',
          headerLabel: '21 SEATS BUS',
          tamilVehicle: '21 சீட் மினி பஸ்',
          seats: '21 Seater Mini Bus',
          seasonPrice: 5500,
          offSeasonPrice: 4500,
          category: 'Mini Bus'
        }
      ],
      sedanRate: 2800,
      suvRate: 3500,
      tempoRate: 4500
    },
    {
      id: 'village-tour',
      title: 'Kodaikanal Village Sightseeing Tour Tariff',
      clientHeading: 'kodaikanal village sightseeing tour tariff',
      tamilTitle: 'கொடைக்கானல் கிராமப்புற சுற்றுலா கட்டணம்',
      routeName: 'Kodaikanal Village Sightseeing Tour',
      tamilRouteName: 'கொடைக்கானல் கிராமப்புற சுற்றுலா (மன்னவனூர்)',
      slug: 'village-tour',
      badge: 'TOP SCENIC CIRUIT',
      popular: true,
      description: 'Scenic country tour exploring 3,000-year-old terraced farming villages, historic temples, sheep farm research center, and serene eco lake.',
      tamilDescription: '3000 ஆண்டுகள் பழமையான பூம்பாறை முருகன் கோவில் மற்றும் இயற்கை எழில் கொஞ்சும் மன்னவனூர் ஏரி பயணம்.',
      coveredPoints: [
        'Pine Tree Forest',
        'Gudar Falls View',
        'Natural Forest View',
        'Palani Hill View',
        'Mahalaxmi Temple',
        'Kodai Shirdi Sai Baba Temple',
        'Kuzhandhai Velappar Murugan Temple (3000 Yrs Old)',
        'Hot Lake View',
        'Cine Shooting Point',
        'Sheep Farm National Resource Center',
        'Mannavanur Lake',
        'Solar Observatory',
        'Kodai Lake / City Drop'
      ],
      duration: '09:30 AM – 04:30 PM',
      distanceKm: '80 km',
      timing: '09:30 AM - 04:30 PM',
      vehicles: [
        {
          vehicle: 'Etios / Dzire / Swift',
          headerLabel: 'ETIOS/INDICO/SWIFT',
          tamilVehicle: 'எட்டியோஸ் / டிசையர் / ஸ்விப்ட்',
          seats: '4+1 Seater',
          seasonPrice: 3000,
          offSeasonPrice: 2600,
          category: 'Sedan'
        },
        {
          vehicle: 'Innova',
          headerLabel: 'INNOVA',
          tamilVehicle: 'இன்னோவா',
          seats: '7+1 Seater',
          seasonPrice: 3600,
          offSeasonPrice: 3200,
          category: 'SUV'
        },
        {
          vehicle: 'Indica',
          headerLabel: 'INDICA',
          tamilVehicle: 'இண்டிகா',
          seats: '4+1 Seater',
          seasonPrice: 3000,
          offSeasonPrice: 3000,
          category: 'Hatchback'
        },
        {
          vehicle: 'Tavera',
          headerLabel: 'TAVERA',
          tamilVehicle: 'டவேரா',
          seats: '7+1 Seater',
          seasonPrice: 3200,
          offSeasonPrice: 3200,
          category: 'SUV'
        },
        {
          vehicle: 'Tempo Traveller',
          headerLabel: 'TEMPO',
          tamilVehicle: 'டெம்போ டிராவலர்',
          seats: '12-14 Seater',
          seasonPrice: 4500,
          offSeasonPrice: 3000,
          category: 'Tempo'
        },
        {
          vehicle: '21 Seats Bus',
          headerLabel: '21 SEATS BUS',
          tamilVehicle: '21 சீட் மினி பஸ்',
          seats: '21 Seater Mini Bus',
          seasonPrice: 5500,
          offSeasonPrice: 4500,
          category: 'Mini Bus'
        }
      ],
      sedanRate: 3000,
      suvRate: 3600,
      tempoRate: 4500
    }
  ]);

  // Outstation / Station Pickup & Drop Tariffs (From Client Screenshots)
  pickupDropTariffs = signal<PickupDropTariff[]>([
    {
      id: 'kodai-road',
      subheading: 'Pickup from Kodaikanal and drop-off in Kodai Road - Travel 80 KM in just 2 hours.',
      tamilSubheading: 'கொடைக்கானலிலிருந்து கொடை ரோடு பிக்-அப் & டிராப் - 80 கிமீ, 2 மணி நேரம் பயணம்.',
      fromLocation: 'Kodaikanal',
      tamilFromLocation: 'கொடைக்கானல்',
      toLocation: 'Kodai Road',
      tamilToLocation: 'கொடை ரோடு',
      distanceKm: '80 KM',
      approxDuration: '2 Hours',
      vehicles: [
        { vehicle: 'Indigo', headerLabel: 'INDICO', acPrice: 2000, nonAcPrice: 1500, category: 'Sedan', seats: '4+1 Seater' },
        { vehicle: 'Indica', headerLabel: 'INDICA', acPrice: 2000, nonAcPrice: 1500, category: 'Hatchback', seats: '4+1 Seater' },
        { vehicle: 'Innova', headerLabel: 'INNOVA', acPrice: 3500, nonAcPrice: 3000, category: 'SUV', seats: '7+1 Seater' },
        { vehicle: 'Etios', headerLabel: 'ETIOS', acPrice: 2200, nonAcPrice: 1700, category: 'Sedan', seats: '4+1 Seater' },
        { vehicle: 'Swift', headerLabel: 'SWIFT', acPrice: 2000, nonAcPrice: 1500, category: 'Hatchback', seats: '4+1 Seater' },
        { vehicle: 'Tavera', headerLabel: 'TAVERA', acPrice: 2800, nonAcPrice: 2300, category: 'SUV', seats: '7+1 Seater' },
        { vehicle: 'Tempo Traveller', headerLabel: 'TEMPO', acPrice: 4000, nonAcPrice: 3500, category: 'Tempo', seats: '12-14 Seater' },
        { vehicle: '21 Seats Bus', headerLabel: '21 SEATS BUS', acPrice: 5000, nonAcPrice: 4500, category: 'Mini Bus', seats: '21 Seater' }
      ],
      sedanRate: 2000,
      suvRate: 3500,
      tempoRate: 4000
    },
    {
      id: 'coimbatore',
      subheading: 'Pickup from Kodaikanal and drop-off in Coimbatore - Travel 180 KM in just 4 hours.',
      tamilSubheading: 'கொடைக்கானலிலிருந்து கோயம்புத்தூர் பிக்-அப் & டிராப் - 180 கிமீ, 4 மணி நேரம் பயணம்.',
      fromLocation: 'Kodaikanal',
      tamilFromLocation: 'கொடைக்கானல்',
      toLocation: 'Coimbatore',
      tamilToLocation: 'கோயம்புத்தூர்',
      distanceKm: '180 KM',
      approxDuration: '4 Hours',
      vehicles: [
        { vehicle: 'Indigo', headerLabel: 'INDICO', acPrice: 4700, nonAcPrice: 4200, category: 'Sedan', seats: '4+1 Seater' },
        { vehicle: 'Indica', headerLabel: 'INDICA', acPrice: 4500, nonAcPrice: 4000, category: 'Hatchback', seats: '4+1 Seater' },
        { vehicle: 'Innova', headerLabel: 'INNOVA', acPrice: 6600, nonAcPrice: 6100, category: 'SUV', seats: '7+1 Seater' },
        { vehicle: 'Etios', headerLabel: 'ETIOS', acPrice: 4800, nonAcPrice: 4300, category: 'Sedan', seats: '4+1 Seater' },
        { vehicle: 'Swift', headerLabel: 'SWIFT', acPrice: 4500, nonAcPrice: 4000, category: 'Hatchback', seats: '4+1 Seater' },
        { vehicle: 'Tavera', headerLabel: 'TAVERA', acPrice: 5500, nonAcPrice: 5000, category: 'SUV', seats: '7+1 Seater' },
        { vehicle: 'Tempo Traveller', headerLabel: 'TEMPO', acPrice: 8500, nonAcPrice: 8000, category: 'Tempo', seats: '12-14 Seater' },
        { vehicle: '21 Seats Bus', headerLabel: '21 SEATS BUS', acPrice: 9000, nonAcPrice: 8500, category: 'Mini Bus', seats: '21 Seater' }
      ],
      sedanRate: 4500,
      suvRate: 6600,
      tempoRate: 8500
    },
    {
      id: 'dindigul',
      subheading: 'Pickup from Kodaikanal and drop-off in Dindigul - Travel 98 KM in just 2 and half hours.',
      tamilSubheading: 'கொடைக்கானலிலிருந்து திண்டுக்கல் பிக்-அப் & டிராப் - 98 கிமீ, 2.5 மணி நேரம் பயணம்.',
      fromLocation: 'Kodaikanal',
      tamilFromLocation: 'கொடைக்கானல்',
      toLocation: 'Dindigul',
      tamilToLocation: 'திண்டுக்கல்',
      distanceKm: '98 KM',
      approxDuration: '2.5 Hours',
      vehicles: [
        { vehicle: 'Indigo', headerLabel: 'INDICO', acPrice: 2700, nonAcPrice: 2200, category: 'Sedan', seats: '4+1 Seater' },
        { vehicle: 'Indica', headerLabel: 'INDICA', acPrice: 2600, nonAcPrice: 2100, category: 'Hatchback', seats: '4+1 Seater' },
        { vehicle: 'Innova', headerLabel: 'INNOVA', acPrice: 4000, nonAcPrice: 3500, category: 'SUV', seats: '7+1 Seater' },
        { vehicle: 'Etios', headerLabel: 'ETIOS', acPrice: 2700, nonAcPrice: 2200, category: 'Sedan', seats: '4+1 Seater' },
        { vehicle: 'Swift', headerLabel: 'SWIFT', acPrice: 2600, nonAcPrice: 2100, category: 'Hatchback', seats: '4+1 Seater' },
        { vehicle: 'Tavera', headerLabel: 'TAVERA', acPrice: 3000, nonAcPrice: 2500, category: 'SUV', seats: '7+1 Seater' },
        { vehicle: 'Tempo Traveller', headerLabel: 'TEMPO', acPrice: 4500, nonAcPrice: 4000, category: 'Tempo', seats: '12-14 Seater' },
        { vehicle: '21 Seats Bus', headerLabel: '21 SEATS BUS', acPrice: 6500, nonAcPrice: 6000, category: 'Mini Bus', seats: '21 Seater' }
      ],
      sedanRate: 2600,
      suvRate: 4000,
      tempoRate: 4500
    },
    {
      id: 'madurai',
      subheading: 'Pickup from Kodaikanal and drop-off in Madurai - Travel 120 KM in just 3 hours.',
      tamilSubheading: 'கொடைக்கானலிலிருந்து மதுரை பிக்-அப் & டிராப் - 120 கிமீ, 3 மணி நேரம் பயணம்.',
      fromLocation: 'Kodaikanal',
      tamilFromLocation: 'கொடைக்கானல்',
      toLocation: 'Madurai',
      tamilToLocation: 'மதுரை',
      distanceKm: '120 KM',
      approxDuration: '3 Hours',
      vehicles: [
        { vehicle: 'Indigo', headerLabel: 'INDICO', acPrice: 3200, nonAcPrice: 2700, category: 'Sedan', seats: '4+1 Seater' },
        { vehicle: 'Indica', headerLabel: 'INDICA', acPrice: 3000, nonAcPrice: 2500, category: 'Hatchback', seats: '4+1 Seater' },
        { vehicle: 'Innova', headerLabel: 'INNOVA', acPrice: 4500, nonAcPrice: 4000, category: 'SUV', seats: '7+1 Seater' },
        { vehicle: 'Etios', headerLabel: 'ETIOS', acPrice: 3200, nonAcPrice: 2700, category: 'Sedan', seats: '4+1 Seater' },
        { vehicle: 'Swift', headerLabel: 'SWIFT', acPrice: 3000, nonAcPrice: 2500, category: 'Hatchback', seats: '4+1 Seater' },
        { vehicle: 'Tavera', headerLabel: 'TAVERA', acPrice: 3800, nonAcPrice: 3300, category: 'SUV', seats: '7+1 Seater' },
        { vehicle: 'Tempo Traveller', headerLabel: 'TEMPO', acPrice: 6000, nonAcPrice: 5500, category: 'Tempo', seats: '12-14 Seater' },
        { vehicle: '21 Seats Bus', headerLabel: '21 SEATS BUS', acPrice: 7500, nonAcPrice: 7000, category: 'Mini Bus', seats: '21 Seater' }
      ],
      sedanRate: 3000,
      suvRate: 4500,
      tempoRate: 6000
    },
    {
      id: 'munnar',
      subheading: 'Pickup from Kodaikanal and drop-off in Munnar - Travel 170 KM in just 5 hours.',
      tamilSubheading: 'கொடைக்கானலிலிருந்து மூணார் பிக்-அப் & டிராப் - 170 கிமீ, 5 மணி நேரம் பயணம்.',
      fromLocation: 'Kodaikanal',
      tamilFromLocation: 'கொடைக்கானல்',
      toLocation: 'Munnar',
      tamilToLocation: 'மூணார்',
      distanceKm: '170 KM',
      approxDuration: '5 Hours',
      vehicles: [
        { vehicle: 'Indigo', headerLabel: 'INDICO', acPrice: 3800, nonAcPrice: 3600, category: 'Sedan', seats: '4+1 Seater' },
        { vehicle: 'Indica', headerLabel: 'INDICA', acPrice: 3800, nonAcPrice: 3600, category: 'Hatchback', seats: '4+1 Seater' },
        { vehicle: 'Innova', headerLabel: 'INNOVA', acPrice: 5500, nonAcPrice: 5200, category: 'SUV', seats: '7+1 Seater' },
        { vehicle: 'Etios', headerLabel: 'ETIOS', acPrice: 3800, nonAcPrice: 3600, category: 'Sedan', seats: '4+1 Seater' },
        { vehicle: 'Swift', headerLabel: 'SWIFT', acPrice: 3800, nonAcPrice: 3600, category: 'Hatchback', seats: '4+1 Seater' },
        { vehicle: 'Tavera', headerLabel: 'TAVERA', acPrice: 4800, nonAcPrice: 4500, category: 'SUV', seats: '7+1 Seater' },
        { vehicle: 'Tempo Traveller', headerLabel: 'TEMPO', acPrice: 8400, nonAcPrice: 5500, category: 'Tempo', seats: '12-14 Seater' },
        { vehicle: '21 Seats Bus', headerLabel: '21 SEATS BUS', acPrice: 9000, nonAcPrice: 7000, category: 'Mini Bus', seats: '21 Seater' }
      ],
      sedanRate: 3800,
      suvRate: 5500,
      tempoRate: 8400
    },
    {
      id: 'palani',
      subheading: 'Pickup from Kodaikanal and drop-off in Palani - Travel 65 KM in just 2 and half hours.',
      tamilSubheading: 'கொடைக்கானலிலிருந்து பழனி பிக்-அப் & டிராப் - 65 கிமீ, 2.5 மணி நேரம் பயணம்.',
      fromLocation: 'Kodaikanal',
      tamilFromLocation: 'கொடைக்கானல்',
      toLocation: 'Palani',
      tamilToLocation: 'பழனி',
      distanceKm: '65 KM',
      approxDuration: '2.5 Hours',
      vehicles: [
        { vehicle: 'Indigo', headerLabel: 'INDICO', acPrice: 2500, nonAcPrice: 2000, category: 'Sedan', seats: '4+1 Seater' },
        { vehicle: 'Indica', headerLabel: 'INDICA', acPrice: 2300, nonAcPrice: 1800, category: 'Hatchback', seats: '4+1 Seater' },
        { vehicle: 'Innova', headerLabel: 'INNOVA', acPrice: 3000, nonAcPrice: 2500, category: 'SUV', seats: '7+1 Seater' },
        { vehicle: 'Etios', headerLabel: 'ETIOS', acPrice: 2400, nonAcPrice: 1900, category: 'Sedan', seats: '4+1 Seater' },
        { vehicle: 'Swift', headerLabel: 'SWIFT', acPrice: 2300, nonAcPrice: 1800, category: 'Hatchback', seats: '4+1 Seater' },
        { vehicle: 'Tavera', headerLabel: 'TAVERA', acPrice: 3000, nonAcPrice: 2500, category: 'SUV', seats: '7+1 Seater' },
        { vehicle: 'Tempo Traveller', headerLabel: 'TEMPO', acPrice: 8500, nonAcPrice: 8000, category: 'Tempo', seats: '12-14 Seater' },
        { vehicle: '21 Seats Bus', headerLabel: '21 SEATS BUS', acPrice: 9000, nonAcPrice: 8500, category: 'Mini Bus', seats: '21 Seater' }
      ],
      sedanRate: 2300,
      suvRate: 3000,
      tempoRate: 8500
    }
  ]);

  // Day Rentals (From Client Kodaikanal Car Rental Page)
  dayRentals = signal<DayRentalTariff[]>([
    {
      vehicle: 'Indica',
      headerLabel: 'Indica - 2999/-',
      tamilVehicle: 'இண்டிகா',
      rate: 2999,
      seats: 4,
      allowedKmPerDay: 250,
      extraKmRate: 12.00,
      driverBataPerDay: 500.00,
      category: 'Hatchback',
      image: 'assets/images/taxi/indica.png',
      popular: false
    },
    {
      vehicle: 'Indic0',
      headerLabel: 'Indic0 - 2999/-',
      tamilVehicle: 'இண்டிகோ',
      rate: 2999,
      seats: 4,
      allowedKmPerDay: 250,
      extraKmRate: 12.00,
      driverBataPerDay: 500.00,
      category: 'Sedan',
      image: 'assets/images/taxi/indico.png',
      popular: false
    },
    {
      vehicle: 'Innova',
      headerLabel: 'Innova - 2999/-',
      tamilVehicle: 'இன்னோவா',
      rate: 2999,
      seats: 7,
      allowedKmPerDay: 250,
      extraKmRate: 12.00,
      driverBataPerDay: 500.00,
      category: 'SUV',
      image: 'assets/images/taxi/innova.png',
      popular: true
    },
    {
      vehicle: 'Etios',
      headerLabel: 'Etios - 2999/-',
      tamilVehicle: 'எட்டியோஸ்',
      rate: 2999,
      seats: 4,
      allowedKmPerDay: 250,
      extraKmRate: 12.00,
      driverBataPerDay: 500.00,
      category: 'Sedan',
      image: 'assets/images/taxi/etios.png',
      popular: true
    },
    {
      vehicle: 'Swift',
      headerLabel: 'Swift - 2999/-',
      tamilVehicle: 'ஸ்விப்ட்',
      rate: 2999,
      seats: 4,
      allowedKmPerDay: 250,
      extraKmRate: 12.00,
      driverBataPerDay: 500.00,
      category: 'Hatchback',
      image: 'assets/images/taxi/swift.png',
      popular: false
    },
    {
      vehicle: 'Tavera',
      headerLabel: 'Tavera - 2999/-',
      tamilVehicle: 'டவேரா',
      rate: 2999,
      seats: 7,
      allowedKmPerDay: 250,
      extraKmRate: 12.00,
      driverBataPerDay: 500.00,
      category: 'SUV',
      image: 'assets/images/taxi/tavera.png',
      popular: false
    },
    {
      vehicle: 'Tempo Travelers',
      headerLabel: 'Tempo Travelers - 8999/-',
      tamilVehicle: 'டெம்போ டிராவலர்',
      rate: 8999,
      seats: 14,
      allowedKmPerDay: 250,
      extraKmRate: 12.00,
      driverBataPerDay: 500.00,
      category: 'Tempo',
      image: 'assets/images/taxi/tempo.png',
      popular: false
    },
    {
      vehicle: '21 Seat Mini Bus',
      headerLabel: '21 Seat Mini Bus - 8999/-',
      tamilVehicle: '21 சீட் மினி பஸ்',
      rate: 8999,
      seats: 21,
      allowedKmPerDay: 250,
      extraKmRate: 12.00,
      driverBataPerDay: 500.00,
      category: 'Mini Bus',
      image: 'assets/images/taxi/minibus.png',
      popular: false
    }
  ]);

  // Fleet Gallery Photos (Client Real Assets)
  taxiGallery = signal([
    {
      src: 'assets/images/taxi/taxi-fleet-1.jpg',
      alt: 'Clean Sanitized Cabs at Kodaikanal Sightseeing Points',
      title: 'Comfortable Mountain Cabs',
      tamilTitle: 'பாதுகாப்பான மலைப்பாதை டாக்சிகள்',
      caption: 'Well-maintained Hatchbacks, Sedans & SUVs ready for private sightseeing'
    },
    {
      src: 'assets/images/taxi/taxi-fleet-2.jpg',
      alt: 'Kodaikanal Private Taxi Tour in Scenic Ghats',
      title: 'Experienced Hill Chauffeurs',
      tamilTitle: 'அனுபவமிக்க உள்ளூர் ஓட்டுநர்கள்',
      caption: 'Courteous drivers with extensive experience across Western Ghats hairpin bends'
    },
    {
      src: 'assets/images/taxi/taxi-fleet-3.jpg',
      alt: 'Kodaikanal Fleet of Hatchback Sedan SUV and Tempo',
      title: 'Tempo & Mini Bus for Groups',
      tamilTitle: 'குழுக்களுக்கான டெம்போ & மினி பஸ்',
      caption: 'Spacious 14-seater tempo travellers and 21-seater mini buses for family tours'
    }
  ]);

  // Bus Service Timetable (From Client Kodaikanal Bus Ticket Booking Page)
  busTimetable = signal<BusTimetableItem[]>([
    { destination: 'KODAI LOCAL SIGHTSEEING MINI LUXURY VAN', departureTime: '09.30 AM', category: 'Sightseeing', tag: 'Local Tour' },
    { destination: 'MUNNAR', departureTime: '09.30 AM', category: 'Hill Station', tag: 'Morning Hill Coach' },
    { destination: 'KODAIKANAL ROAD', departureTime: '04.00 PM', category: 'Station Transfer', tag: 'Train Connection' },
    { destination: 'CHENNAI A/C VOLVO SEATER', departureTime: '06.00 PM', category: 'Intercity', tag: 'Volvo AC' },
    { destination: 'CHENNAI SEMI SLEEPER', departureTime: '06.00 PM', category: 'Intercity', tag: 'Semi Sleeper' },
    { destination: 'CHENNAI A/C SLEEPER', departureTime: '06.15 PM', category: 'Intercity', tag: 'Luxury AC Sleeper' },
    { destination: 'COCHIN A/C | NON A/C SLEEPER BUS', departureTime: '06.20 PM', category: 'Intercity', tag: 'Kerala Route' },
    { destination: 'PONDICERRY A/C SLEEPER', departureTime: '06.00 PM', category: 'Intercity', tag: 'Direct Sleeper' },
    { destination: 'BANGLORE SLEEPER A/C', departureTime: '06.00 PM', category: 'Intercity', tag: 'Bengaluru Express' },
    { destination: 'BANGLORE SEMI SLEEPER', departureTime: '06.15 PM', category: 'Intercity', tag: 'Bengaluru Coach' },
    { destination: 'PALANI SEMI SLEEPER', departureTime: '06.45 PM', category: 'Intercity', tag: 'Foothill Connect' },
    { destination: 'COIMPATORE SEMI SLEEPER', departureTime: '06.45 PM', category: 'Intercity', tag: 'Direct Coach' },
    { destination: 'OOTY SEMI SLEEPER', departureTime: '06.45 PM', category: 'Hill Station', tag: 'Nilgiris Connect' }
  ]);

  // Client Value Highlights
  taxiHighlights = signal([
    {
      icon: '🚗',
      title: 'Comfortable & Well-Maintained Taxis',
      tamilTitle: 'சௌகரியமான & தூய்மையான வாகனங்கள்',
      description: 'Clean, sanitized sedans, spacious SUVs and well-tuned tourist vehicles.'
    },
    {
      icon: '👨‍✈️',
      title: 'Experienced Local Drivers',
      tamilTitle: 'அனுபவமிக்க உள்ளூர் ஓட்டுநர்கள்',
      description: 'Mountain-trained drivers knowledgeable in local sights, mist navigation & photo spots.'
    },
    {
      icon: '🏷️',
      title: 'Transparent Pricing - No Hidden Charges',
      tamilTitle: 'மறைமுக கட்டணம் இல்லை',
      description: 'Fixed all-inclusive tariffs with driver bata, fuel, parking & toll considerations.'
    },
    {
      icon: '⏱️',
      title: 'Customizable Tour Plans',
      tamilTitle: 'விருப்பத்திற்கேற்ப மாற்றியமைக்கும் சுற்றுலா',
      description: 'Explore the "Princess of Hill Stations" at your own pace without time rush.'
    }
  ]);
}

