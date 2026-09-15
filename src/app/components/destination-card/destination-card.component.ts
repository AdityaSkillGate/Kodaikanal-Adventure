import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Destination } from '../../core/models/tour.model';
import { TranslationService } from '../../core/services/translation.service';

@Component({
  selector: 'app-destination-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './destination-card.component.html',
  styleUrls: ['./destination-card.component.scss']
})
export class DestinationCardComponent {
  @Input({ required: true }) destination!: Destination;
  translationService = inject(TranslationService);
}
