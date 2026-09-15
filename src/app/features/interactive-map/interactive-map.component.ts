import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { TourService } from '../../core/services/tour.service';
import { Destination } from '../../core/models/tour.model';
import { TranslationService } from '../../core/services/translation.service';

@Component({
  selector: 'app-interactive-map',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './interactive-map.component.html',
  styleUrls: ['./interactive-map.component.scss']
})
export class InteractiveMapComponent implements OnInit {
  tourService = inject(TourService);
  translationService = inject(TranslationService);
  route = inject(ActivatedRoute);

  selectedSpot = signal<Destination | null>(null);

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['spot']) {
        const found = this.tourService.destinations().find(d => d.id === params['spot']);
        if (found) {
          this.selectedSpot.set(found);
        }
      }
    });

    // Default to Pillar Rocks if none selected
    if (!this.selectedSpot()) {
      this.selectedSpot.set(this.tourService.destinations()[0]);
    }
  }

  selectSpot(dest: Destination) {
    this.selectedSpot.set(dest);
  }
}
