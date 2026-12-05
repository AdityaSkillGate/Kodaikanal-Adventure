import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { AiChatbotComponent } from './components/ai-chatbot/ai-chatbot.component';
import { TranslationService } from './core/services/translation.service';
import { SeoService } from './core/services/seo.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent, AiChatbotComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  translationService = inject(TranslationService);
  private seoService = inject(SeoService);

  ngOnInit(): void {
    this.seoService.init();
  }
}
