import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TranslationService } from '../../core/services/translation.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  translationService = inject(TranslationService);

  contactForm = {
    name: '',
    phone: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  };

  isSent = signal<boolean>(false);
  errorMessage = signal<string | null>(null);

  handleSubmit() {
    this.errorMessage.set(null);
    const name = this.contactForm.name.trim().slice(0, 80);
    const phoneDigits = this.contactForm.phone.replace(/[^\d+]/g, '').trim();
    const email = this.contactForm.email.trim().slice(0, 120);
    const subject = this.contactForm.subject.trim().slice(0, 80);
    const message = this.contactForm.message.trim().slice(0, 600);

    if (name.length < 2 || phoneDigits.replace(/\D/g, '').length < 10) {
      this.errorMessage.set(
        this.translationService.isTamil()
          ? 'தயவுசெய்து சரியான பெயர் மற்றும் 10 இலக்க மொபைல் எண்ணை உள்ளிடவும்.'
          : 'Please enter a valid Name and at least 10-digit Mobile Number.'
      );
      return;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      this.errorMessage.set(
        this.translationService.isTamil()
          ? 'தயவுசெய்து சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.'
          : 'Please enter a valid email address.'
      );
      return;
    }

    this.isSent.set(true);
    const msg = `Hi Kodai Adventure Tours,%0A*Contact Inquiry:*%0A- Name: ${encodeURIComponent(name)}%0A- Phone: ${encodeURIComponent(phoneDigits)}%0A- Email: ${encodeURIComponent(email || 'N/A')}%0A- Topic: ${encodeURIComponent(subject)}%0A- Message: ${encodeURIComponent(message || 'N/A')}`;
    window.open(`https://wa.me/919488212345?text=${msg}`, '_blank', 'noopener,noreferrer');
  }
}
