import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TourPackage } from '../../core/models/tour.model';
import { TranslationService } from '../../core/services/translation.service';

@Component({
  selector: 'app-package-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './package-card.component.html',
  styleUrls: ['./package-card.component.scss']
})
export class PackageCardComponent {
  @Input({ required: true }) tour!: TourPackage;
  translationService = inject(TranslationService);
}
