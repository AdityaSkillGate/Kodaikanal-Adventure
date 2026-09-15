import { Component, inject, signal, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AiChatbotService, ChatMessage } from '../../core/services/ai-chatbot.service';
import { TranslationService } from '../../core/services/translation.service';

@Component({
  selector: 'app-ai-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './ai-chatbot.component.html',
  styleUrls: ['./ai-chatbot.component.scss']
})
export class AiChatbotComponent implements AfterViewChecked {
  chatbotService = inject(AiChatbotService);
  translationService = inject(TranslationService);

  userInput = signal<string>('');
  @ViewChild('messagesScroll') private messagesScrollContainer?: ElementRef;

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  scrollToBottom(): void {
    if (this.messagesScrollContainer) {
      try {
        this.messagesScrollContainer.nativeElement.scrollTop = this.messagesScrollContainer.nativeElement.scrollHeight;
      } catch (err) {}
    }
  }

  handleSend() {
    const text = this.userInput();
    if (text.trim()) {
      this.chatbotService.sendMessage(text, this.translationService.isTamil());
      this.userInput.set('');
    }
  }

  handleQuickChip(chipId: string) {
    const isTa = this.translationService.isTamil();
    switch (chipId) {
      case 'tours':
        this.chatbotService.sendMessage(isTa ? 'சிறந்த சுற்றுலா தொகுப்புகள் என்னென்ன?' : 'What are your best tour packages?', isTa);
        break;
      case 'taxi':
        this.chatbotService.sendMessage(isTa ? 'சுற்றுலா டாக்சி கட்டண விபரம் சொல்லுங்கள்' : 'Show me taxi tariff details', isTa);
        break;
      case 'tent':
        this.chatbotService.sendMessage(isTa ? 'கூடார தங்கல் மற்றும் கேம்பிங் விபரம்' : 'Tell me about tent stay and camping prices', isTa);
        break;
      case 'hotels':
        this.chatbotService.sendMessage(isTa ? 'சிறந்த குடும்ப ஹோட்டல்கள்' : 'Recommend good family hotels in Kodaikanal', isTa);
        break;
      case 'weather':
        this.chatbotService.sendMessage(isTa ? 'இன்றைய கொடைக்கானல் வானிலை என்ன?' : 'How is the weather in Kodaikanal today?', isTa);
        break;
      case 'attractions':
        this.chatbotService.sendMessage(isTa ? 'புகைப்படம் எடுக்க சிறந்த இடங்கள்' : 'Best photography and sightseeing spots?', isTa);
        break;
      case 'contact':
        this.chatbotService.sendMessage(isTa ? 'உங்களை தொடர்பு கொள்வது எப்படி?' : 'How to contact your office?', isTa);
        break;
      case 'whatsapp':
        window.open('https://wa.me/919488212345?text=Hello%20Kodai%20Adventure%20Tours,%20I%20would%20like%20to%20book%20a%20tour', '_blank');
        break;
    }
  }

  handleQuickReply(replyText: string) {
    this.chatbotService.sendMessage(replyText, this.translationService.isTamil());
  }

  startVoice() {
    this.chatbotService.startVoiceInput(this.translationService.isTamil());
  }
}
