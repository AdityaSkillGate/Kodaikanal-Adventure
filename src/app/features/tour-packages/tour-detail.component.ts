import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { TourService } from '../../core/services/tour.service';
import { TranslationService } from '../../core/services/translation.service';
import { SeoService } from '../../core/services/seo.service';
import { TourPackage } from '../../core/models/tour.model';

@Component({
  selector: 'app-tour-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './tour-detail.component.html',
  styleUrls: ['./tour-detail.component.scss']
})
export class TourDetailComponent implements OnInit {
  tourService = inject(TourService);
  translationService = inject(TranslationService);
  private seoService = inject(SeoService);
  route = inject(ActivatedRoute);

  tour = signal<TourPackage | undefined>(undefined);
  selectedVehicle = signal<'sedan' | 'suv' | 'tempo'>('sedan');
  selectedSeasonTab = signal<'halfSeason' | 'season'>('halfSeason');

  ngOnInit() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        const found = this.tourService.getPackageById(id);
        this.tour.set(found);
        if (found) {
          this.seoService.updateTags({
            title: `${found.title} | Kodaikanal Adventure Tours`,
            description: found.description.slice(0, 158),
            canonicalPath: `/tours/${found.id}`,
            image: found.image
          });
        } else {
          this.seoService.updateTags({
            title: 'Tour Package Not Found | Kodaikanal Adventure Tours',
            description: 'The requested Kodaikanal tour package was not found. View all available sightseeing circuits.',
            canonicalPath: `/tours/${id}`,
            robots: 'noindex, follow'
          });
        }
      }
    });
  }

  setVehicle(veh: 'sedan' | 'suv' | 'tempo') {
    this.selectedVehicle.set(veh);
  }

  get calculatedPrice(): number {
    const pkg = this.tour();
    if (!pkg) return 0;

    if (pkg.tariff) {
      const list = this.selectedSeasonTab() === 'season' ? pkg.tariff.carsSeason : pkg.tariff.carsHalfSeason;
      if (list && list.length > 0) {
        if (this.selectedVehicle() === 'sedan') {
          const found = list.find(c => c.vehicle.toLowerCase().includes('etios') || c.vehicle.toLowerCase().includes('indica'));
          if (found) return found.price;
        } else if (this.selectedVehicle() === 'suv') {
          const found = list.find(c => c.vehicle.toLowerCase().includes('innova'));
          if (found) return found.price;
        } else if (this.selectedVehicle() === 'tempo') {
          const found = list.find(c => c.vehicle.toLowerCase().includes('tempo'));
          if (found) return found.price;
        }
      }
    }

    switch (this.selectedVehicle()) {
      case 'suv': return Math.round(pkg.price * 1.35);
      case 'tempo': return Math.round(pkg.price * 2.1);
      default: return pkg.price;
    }
  }
}
