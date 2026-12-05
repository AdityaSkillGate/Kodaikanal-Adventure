import { Component, HostListener, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslationService } from '../../core/services/translation.service';
import { TourService } from '../../core/services/tour.service';
import { AiChatbotService } from '../../core/services/ai-chatbot.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  translationService = inject(TranslationService);
  tourService = inject(TourService);
  chatbotService = inject(AiChatbotService);

  isScrolled = signal<boolean>(false);
  isMobileMenuOpen = signal<boolean>(false);
  activeDropdown = signal<string | null>(null);
  isCompactNav = signal<boolean>(typeof window !== 'undefined' ? window.innerWidth <= 1080 : false);

  private closeTimer: any = null;

  @HostListener('window:scroll')
  onWindowScroll() {
    if (typeof window !== 'undefined') {
      this.isScrolled.set(window.scrollY > 30);
    }
  }

  @HostListener('window:resize')
  onWindowResize() {
    if (typeof window !== 'undefined') {
      const compact = window.innerWidth <= 1080;
      this.isCompactNav.set(compact);
      if (!compact && this.isMobileMenuOpen()) {
        this.isMobileMenuOpen.set(false);
      }
    }
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen.update(v => !v);
  }

  closeMobileMenu() {
    this.isMobileMenuOpen.set(false);
    this.closeDropdown();
  }

  setDropdown(menu: string) {
    if (this.closeTimer) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
    this.activeDropdown.set(menu);
  }

  scheduleCloseDropdown() {
    if (this.closeTimer) {
      clearTimeout(this.closeTimer);
    }
    this.closeTimer = setTimeout(() => {
      this.activeDropdown.set(null);
    }, 220);
  }

  cancelCloseDropdown() {
    if (this.closeTimer) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
  }

  closeDropdown() {
    if (this.closeTimer) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
    this.activeDropdown.set(null);
  }

  toggleDropdown(menu: string) {
    this.activeDropdown.update(current => current === menu ? null : menu);
  }
}
