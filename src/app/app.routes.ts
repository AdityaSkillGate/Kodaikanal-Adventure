import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'tours',
    loadComponent: () => import('./features/tour-packages/tour-list.component').then(m => m.TourListComponent)
  },
  {
    path: 'tours/:id',
    loadComponent: () => import('./features/tour-packages/tour-detail.component').then(m => m.TourDetailComponent)
  },
  {
    path: 'adventure',
    loadComponent: () => import('./features/adventure/adventure.component').then(m => m.AdventureComponent)
  },
  {
    path: 'tent-stay',
    loadComponent: () => import('./features/tent-stay/tent-stay.component').then(m => m.TentStayComponent)
  },
  {
    path: 'hotels',
    loadComponent: () => import('./features/hotels/hotels.component').then(m => m.HotelsComponent)
  },
  {
    path: 'car-taxi',
    loadComponent: () => import('./features/car-taxi/car-taxi.component').then(m => m.CarTaxiComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'planner',
    loadComponent: () => import('./features/trip-planner/trip-planner.component').then(m => m.TripPlannerComponent)
  },
  {
    path: 'map',
    loadComponent: () => import('./features/interactive-map/interactive-map.component').then(m => m.InteractiveMapComponent)
  },
  {
    path: 'booking',
    loadComponent: () => import('./features/booking/booking.component').then(m => m.BookingComponent)
  },
  {
    path: 'booking/tours',
    loadComponent: () => import('./features/booking/booking.component').then(m => m.BookingComponent)
  },
  {
    path: 'taxi-booking',
    loadComponent: () => import('./features/taxi-booking/taxi-booking.component').then(m => m.TaxiBookingComponent)
  },
  {
    path: 'booking/taxi',
    loadComponent: () => import('./features/taxi-booking/taxi-booking.component').then(m => m.TaxiBookingComponent)
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact.component').then(m => m.ContactComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
