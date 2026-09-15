import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { AiChatbotComponent } from './components/ai-chatbot/ai-chatbot.component';
import { TranslationService } from './core/services/translation.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent, AiChatbotComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  translationService = inject(TranslationService);
}
