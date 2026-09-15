import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { PackageCardComponent } from '../../components/package-card/package-card.component';
import { TourService } from '../../core/services/tour.service';
import { TranslationService } from '../../core/services/translation.service';

@Component({
  selector: 'app-tour-list',
  standalone: true,
  imports: [CommonModule, RouterModule, PackageCardComponent],
  templateUrl: './tour-list.component.html',
  styleUrls: ['./tour-list.component.scss']
})
export class TourListComponent {
  tourService = inject(TourService);
  translationService = inject(TranslationService);
  route = inject(ActivatedRoute);

  selectedFilter = signal<string>('all');

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['category']) {
        this.selectedFilter.set(params['category']);
      }
    });
  }

  setFilter(cat: string) {
    this.selectedFilter.set(cat);
  }

  get filteredTours() {
    const f = this.selectedFilter();
    if (f === 'all') return this.tourService.packages();
    return this.tourService.packages().filter(p => p.category === f);
  }
}
