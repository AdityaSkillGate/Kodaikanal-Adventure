import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TourService } from '../../core/services/tour.service';
import { TranslationService } from '../../core/services/translation.service';
import { AdventureActivity } from '../../core/models/tour.model';

@Component({
  selector: 'app-adventure',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './adventure.component.html',
  styleUrls: ['./adventure.component.scss']
})
export class AdventureComponent {
  tourService = inject(TourService);
  translationService = inject(TranslationService);

  selectedDifficulty = signal<string>('all');

  filteredActivities = computed(() => {
    const diff = this.selectedDifficulty();
    const activities = this.tourService.adventureActivities();
    if (diff === 'all') {
      return activities;
    }
    return activities.filter(act => act.difficulty.toLowerCase() === diff.toLowerCase());
  });

  setDifficulty(diff: string) {
    this.selectedDifficulty.set(diff);
  }
}
