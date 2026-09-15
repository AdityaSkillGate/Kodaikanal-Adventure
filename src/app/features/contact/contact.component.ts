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

  handleSubmit() {
    if (!this.contactForm.name || !this.contactForm.phone) {
      alert(this.translationService.isTamil()
        ? 'தயவுசெய்து உங்கள் பெயர் மற்றும் மொபைல் எண்ணை உள்ளிடவும்.'
        : 'Please provide your Name and Phone Number.');
      return;
    }
    this.isSent.set(true);
    const msg = `Hi Kodai Adventure Tours,%0A*Contact Inquiry:*%0A- Name: ${encodeURIComponent(this.contactForm.name)}%0A- Phone: ${encodeURIComponent(this.contactForm.phone)}%0A- Email: ${encodeURIComponent(this.contactForm.email || 'N/A')}%0A- Topic: ${encodeURIComponent(this.contactForm.subject)}%0A- Message: ${encodeURIComponent(this.contactForm.message || 'N/A')}`;
    window.open(`https://wa.me/919488212345?text=${msg}`, '_blank');
  }
}
