import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent),
    data: {
      seo: {
        title: 'Kodaikanal Adventure Tours | Mountain Expeditions, Stays & Cabs',
        description: 'Discover misty hills, pine trails, tent stays, offroad jeep safari, taxi bookings, and personalized tour packages in Kodaikanal.',
        canonicalPath: '/'
      }
    }
  },
  {
    path: 'tours',
    loadComponent: () => import('./features/tour-packages/tour-list.component').then(m => m.TourListComponent),
    data: {
      seo: {
        title: 'Kodaikanal Tour Packages | Local, Forest, Village & Honeymoon Circuits',
        description: 'Compare 8 curated Kodaikanal tour packages including Full Day Local, Berijam Forest Safari, Poombarai Village, Honeymoon, and Kerala extended tours.',
        canonicalPath: '/tours'
      }
    }
  },
  {
    path: 'tours/:id',
    loadComponent: () => import('./features/tour-packages/tour-detail.component').then(m => m.TourDetailComponent),
    data: {
      seo: {
        title: 'Tour Package Details | Kodaikanal Adventure Tours',
        description: 'Detailed itinerary, sightseeing landmarks, inclusions, and cab tariff options for Kodaikanal tour packages.',
        canonicalPath: '/tours'
      }
    }
  },
  {
    path: 'adventure',
    loadComponent: () => import('./features/adventure/adventure.component').then(m => m.AdventureComponent),
    data: {
      seo: {
        title: 'Kodaikanal Adventure Activities | Trekking, Jeep Safari & Camping',
        description: 'Book high-altitude Perumal Peak sunrise treks, 4x4 Silent Valley jeep safaris, ridge camping, lake cycling, and bird watching in Kodaikanal.',
        canonicalPath: '/adventure'
      }
    }
  },
  {
    path: 'tent-stay',
    loadComponent: () => import('./features/tent-stay/tent-stay.component').then(m => m.TentStayComponent),
    data: {
      seo: {
        title: 'Kodaikanal Tent Stay & Glamping Domes | Campfire & 3 Meals',
        description: 'Stay in misty Poombarai ridge alpine tents and luxury stargazer glamping domes with 3 meals, campfire with music, and sunrise treks.',
        canonicalPath: '/tent-stay'
      }
    }
  },
  {
    path: 'hotels',
    loadComponent: () => import('./features/hotels/hotels.component').then(m => m.HotelsComponent),
    data: {
      seo: {
        title: 'Kodaikanal Hotels, Cottages & Lake View Resorts | Verified Stays',
        description: 'Explore deluxe rooms, family suites, pine-wood cottages, valley homestays, and private pool resorts in Kodaikanal with transparent tariffs.',
        canonicalPath: '/hotels'
      }
    }
  },
  {
    path: 'car-taxi',
    loadComponent: () => import('./features/car-taxi/car-taxi.component').then(m => m.CarTaxiComponent),
    data: {
      seo: {
        title: 'Kodaikanal Car & Taxi Tariffs | Sightseeing, Pickup & Bus Timetable',
        description: 'Upfront Kodaikanal sightseeing cab rates, Kodai Road and Madurai station pickup/drop tariffs, hourly rentals, and daily Volvo bus timetable.',
        canonicalPath: '/car-taxi'
      }
    }
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent),
    data: {
      seo: {
        title: 'Kodaikanal Live Explorer Hub | Weather, Crowd Meter & Sunset Times',
        description: 'Live Kodaikanal mountain weather, tourist crowd density tracker, ghat road conditions, and daily golden hour sunrise/sunset timings.',
        canonicalPath: '/dashboard'
      }
    }
  },
  {
    path: 'planner',
    loadComponent: () => import('./features/trip-planner/trip-planner.component').then(m => m.TripPlannerComponent),
    data: {
      seo: {
        title: 'AI Kodaikanal Trip Planner & Budget Calculator',
        description: 'Generate custom 1 to 4-day Kodaikanal itineraries, calculate your exact trip budget, and compare local and forest tour packages.',
        canonicalPath: '/planner'
      }
    }
  },
  {
    path: 'map',
    loadComponent: () => import('./features/interactive-map/interactive-map.component').then(m => m.InteractiveMapComponent),
    data: {
      seo: {
        title: 'Interactive Kodaikanal Sightseeing Map | Attractions & Distances',
        description: 'Explore Pillar Rocks, Pine Forest, Guna Cave, Poombarai, Mannavanur, and Berijam Lake with entry fees, altitudes, and best visiting times.',
        canonicalPath: '/map'
      }
    }
  },
  {
    path: 'booking',
    loadComponent: () => import('./features/booking/booking.component').then(m => m.BookingComponent),
    data: {
      seo: {
        title: 'Book Kodaikanal Tour Packages & UPI Reservation Desk',
        description: 'Reserve Kodaikanal local sightseeing, forest permit tours, honeymoon packages, and UPI QR advance bookings with instant confirmation.',
        canonicalPath: '/booking'
      }
    }
  },
  {
    path: 'booking/tours',
    loadComponent: () => import('./features/booking/booking.component').then(m => m.BookingComponent),
    data: {
      seo: {
        title: 'Kodaikanal Tours Booking | Instant Package Reservation',
        description: 'Book Kodaikanal holiday circuits online with verified hill drivers and transparent tariffs.',
        canonicalPath: '/booking/tours'
      }
    }
  },
  {
    path: 'taxi-booking',
    loadComponent: () => import('./features/taxi-booking/taxi-booking.component').then(m => m.TaxiBookingComponent),
    data: {
      seo: {
        title: 'Kodaikanal Taxi Booking | Sedan, Innova & Tempo Traveller',
        description: 'Book sanitized Kodaikanal sightseeing cabs, railway station transfers, and group Tempo Travellers with experienced mountain chauffeurs.',
        canonicalPath: '/taxi-booking'
      }
    }
  },
  {
    path: 'booking/taxi',
    loadComponent: () => import('./features/taxi-booking/taxi-booking.component').then(m => m.TaxiBookingComponent),
    data: {
      seo: {
        title: 'Online Cab Booking Kodaikanal | Fixed Hill Tariffs',
        description: 'Reserve Kodaikanal cabs for local sightseeing and outstation drops from Kodai Road, Madurai, and Coimbatore.',
        canonicalPath: '/booking/taxi'
      }
    }
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact.component').then(m => m.ContactComponent),
    data: {
      seo: {
        title: 'Contact Kodaikanal Adventure Tours | 24/7 Support Desk',
        description: 'Contact Kodaikanal Adventure Tours on Laws Ghat Road for custom packages, cab reservations, and 24/7 mountain breakdown support.',
        canonicalPath: '/contact'
      }
    }
  },
  {
    path: '**',
    loadComponent: () => import('./features/not-found/not-found.component').then(m => m.NotFoundComponent),
    data: {
      seo: {
        title: 'Page Not Found (404) | Kodaikanal Adventure Tours',
        description: 'The requested page could not be found. Browse Kodaikanal tours, tent stays, hotels, and taxi services.',
        canonicalPath: '/404',
        robots: 'noindex, follow'
      }
    }
  }
];
