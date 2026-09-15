import { Component, inject, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslationService } from '../../core/services/translation.service';
import { WeatherService } from '../../core/services/weather.service';
import { AiChatbotService } from '../../core/services/ai-chatbot.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent implements AfterViewInit {
  translationService = inject(TranslationService);
  weatherService = inject(WeatherService);
  chatbotService = inject(AiChatbotService);

  @ViewChild('heroVideo') heroVideo?: ElementRef<HTMLVideoElement>;

  ngAfterViewInit() {
    if (this.heroVideo?.nativeElement) {
      const v = this.heroVideo.nativeElement;
      v.muted = true;
      v.play().catch(err => {
        console.warn('Hero video autoplay prevented:', err);
      });
    }
  }
}
