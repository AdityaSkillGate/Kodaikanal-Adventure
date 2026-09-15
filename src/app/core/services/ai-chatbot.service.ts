import { Injectable, signal } from '@angular/core';

export interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  tamilText?: string;
  timestamp: string;
  quickReplies?: string[];
  actionLink?: {
    label: string;
    tamilLabel?: string;
    url?: string;
    route?: string;
    isWhatsApp?: boolean;
  };
}

@Injectable({
  providedIn: 'root'
})
export class AiChatbotService {
  isOpen = signal<boolean>(false);
  isDark = signal<boolean>(false);
  isListening = signal<boolean>(false);
  messages = signal<ChatMessage[]>([]);

  readonly quickChips = [
    { label: '🏞 Tour Packages', tamilLabel: '🏞 சுற்றுலா தொகுப்புகள்', id: 'tours' },
    { label: '🚙 Taxi Booking', tamilLabel: '🚙 டாக்சி முன்பதிவு', id: 'taxi' },
    { label: '🏕 Tent Stay', tamilLabel: '🏕 கூடார தங்குமிடம்', id: 'tent' },
    { label: '🏨 Hotels', tamilLabel: '🏨 ஹோட்டல்கள்', id: 'hotels' },
    { label: '🌦 Weather', tamilLabel: '🌦 வானிலை', id: 'weather' },
    { label: '📍 Attractions', tamilLabel: '📍 முக்கிய இடங்கள்', id: 'attractions' },
    { label: '📞 Contact Us', tamilLabel: '📞 தொடர்பு கொள்ள', id: 'contact' },
    { label: '💬 WhatsApp Booking', tamilLabel: '💬 வாட்ஸ்அப் முன்பதிவு', id: 'whatsapp' }
  ];

  constructor() {
    this.initWelcomeMessage();
  }

  initWelcomeMessage() {
    const welcomeMsg: ChatMessage = {
      id: 'welcome-1',
      sender: 'ai',
      text: `👋 Vanakkam & Welcome to Kodaikanal Adventure Tours!\n\nI am **Kodai Guide AI**, your personal mountain travel assistant. How can I help you today?\n\n• 🏞 Tour Packages\n• 🚙 Taxi Booking & Tariffs\n• 🏕 Tent Stays & Campfires\n• 🏨 Curated Hotels\n• 📍 Hidden Gems & Photography Spots\n• 🌦 Live Weather & Best Travel Times`,
      tamilText: `👋 வணக்கம்! கொடைக்கானல் அட்வென்ச்சர் டூர்ஸுக்கு உங்களை அன்புடன் வரவேற்கிறோம்!\n\nநான் உங்கள் **Kodai Guide AI** வழிகாட்டி. உங்களுக்கு எதில் உதவ வேண்டும்?\n\n• 🏞 சுற்றுலா தொகுப்புகள்\n• 🚙 டாக்சி கட்டணங்கள்\n• 🏕 கூடார முகாம்கள் & கேம்ப்பயர்\n• 🏨 சிறந்த ஹோட்டல்கள்\n• 📍 புகைப்பட இடங்கள் & ரகசிய பகுதிகள்\n• 🌦 நேரலை வானிலை நிலவரம்`,
      timestamp: this.getCurrentTime(),
      quickReplies: [
        'Best tour packages?',
        '2 day itinerary?',
        'Taxi tariff details?',
        'Tent stay price?',
        'Honeymoon packages?',
        'Photography spots?'
      ]
    };
    this.messages.set([welcomeMsg]);
  }

  toggleChat() {
    this.isOpen.update(v => !v);
  }

  toggleTheme() {
    this.isDark.update(v => !v);
  }

  sendMessage(input: string, isTamil: boolean = false) {
    if (!input || !input.trim()) return;

    const userMsg: ChatMessage = {
      id: 'user-' + Date.now(),
      sender: 'user',
      text: input.trim(),
      timestamp: this.getCurrentTime()
    };

    this.messages.update(msgs => [...msgs, userMsg]);

    // Generate intelligent AI response based on keywords and intent
    setTimeout(() => {
      const aiReply = this.generateResponse(input.trim().toLowerCase(), isTamil);
      this.messages.update(msgs => [...msgs, aiReply]);
      this.speakIfSupported(aiReply.text);
    }, 450);
  }

  private generateResponse(query: string, isTamil: boolean): ChatMessage {
    const q = query.toLowerCase();

    // 1. 2 Days / Duration Trip Planning
    if (q.includes('2 day') || q.includes('two day') || q.includes('1 day') || q.includes('3 day') || q.includes('itinerary') || q.includes('நாட்கள்') || q.includes('பிளான்')) {
      return {
        id: 'ai-' + Date.now(),
        sender: 'ai',
        text: `Here is our recommended **2-Day Kodaikanal Master Plan**:\n\n🌲 **Day 1**: Full Day Local Tour (Pillar Rocks, Pine Forest, Guna Caves, Upper Lake View, Coaker's Walk & Kodai Lake Boating).\n\n🏕 **Day 2**: Offbeat Village Expedition (Poombarai 3,000-yr Terraces, Kuzhanthai Velappar Temple & Mannavanur Sheep Farm & Eco Lake Coracle ride).\n\nWould you like a private cab for this itinerary?`,
        tamilText: `உங்கள் **2 நாள் கொடைக்கானல் சிறந்த பயண திட்டம்**:\n\n🌲 **நாள் 1**: முழு நாள் உள்ளூர் சுற்றுலா (தூண் பாறைகள், பைன் காடுகள், குணா குகை, கோக்கர்ஸ் வாக் மற்றும் ஏரி படகு சவாரி).\n\n🏕 **நாள் 2**: கிராமப்புற சுற்றுலா (பூம்பாறை படிநிலைப் பண்ணைகள், குழந்தை வேலப்பர் கோவில் மற்றும் மன்னவனூர் சூழல் ஏரி).\n\nஇதற்கான பிரத்யேக டாக்சி முன்பதிவு செய்ய விரும்புகிறீர்களா?`,
        timestamp: this.getCurrentTime(),
        actionLink: {
          label: 'Book 2-Day Package on WhatsApp',
          tamilLabel: 'வாட்ஸ்அப் மூலம் புக் செய்ய',
          isWhatsApp: true,
          url: 'https://wa.me/919488212345?text=Hi%20Kodai%20Guide,%20I%20want%20to%20book%20a%202-day%20Kodaikanal%20tour%20package'
        },
        quickReplies: ['Taxi tariff details?', 'Tent stay price?', 'Talk to human expert']
      };
    }

    // 2. Honeymoon
    if (q.includes('honeymoon') || q.includes('couple') || q.includes('தேனிலவு') || q.includes('ரொமாண்டிக்')) {
      return {
        id: 'ai-' + Date.now(),
        sender: 'ai',
        text: `💖 **Kodaikanal Honeymoon Special (2D/1N)**:\n• Private Sedan with experienced hill chauffeur\n• Romantic Shikara boat cruise on Kodai Lake\n• Valley-view mist walk at Vattakanal & Pine forest\n• Complimentary chocolate box & fresh flower bouquet\n• Starting from just **₹6,999** for couples!\n\nWould you like to customize candle-light dinner?`,
        tamilText: `💖 **கொடைக்கானல் தேனிலவு சிறப்பு தொகுப்பு**:\n• தனிப்பட்ட செடான் கார் மற்றும் மலையக ஓட்டுநர்\n• கொடை ஏரியில் பிரத்யேக ஷிகாரா படகு சவாரி\n• வட்டக்கானல் & பைன் காடுகளில் மூடுபனி நடைபயணம்\n• இலவச சாக்லேட் மற்றும் மலர் கொத்து\n• தம்பதியருக்கு வெறும் **₹6,999** முதல் தொடங்குகிறது!`,
        timestamp: this.getCurrentTime(),
        actionLink: {
          label: 'Reserve Honeymoon Special',
          tamilLabel: 'தேனிலவு தொகுப்பு புக் செய்ய',
          route: '/tours/honeymoon-tour'
        },
        quickReplies: ['View tour inclusions', 'Check hotel upgrades', 'WhatsApp Booking']
      };
    }

    // 3. Photography / Best places
    if (q.includes('photo') || q.includes('photography') || q.includes('places') || q.includes('attraction') || q.includes('பார்க்க வேண்டிய இடங்கள்') || q.includes('படம்')) {
      return {
        id: 'ai-' + Date.now(),
        sender: 'ai',
        text: `📸 **Top Photography Vantage Points in Kodaikanal**:\n\n1. **Pine Forest**: Morning golden sun rays piercing between tall tree trunks (8:30 AM - 10:30 AM).\n2. **Poombarai Village**: Dramatic multi-tiered 3,000-year-old green step-farms.\n3. **Vattakanal Cliff & Dolphin's Nose**: Sheer 6,600ft drop into misty clouds.\n4. **Mannavanur Sheep Farm**: Rolling European-style meadows with lake reflections.\n5. **Berijam Lake**: Mirror water reflections surrounded by acacia woods.`,
        tamilText: `📸 **கொடைக்கானலின் மிகச் சிறந்த புகைப்பட இடங்கள்**:\n\n1. **பைன் காடுகள்**: காலையில் மரங்களுக்கிடையே பாயும் தங்க சூரிய கதிர்கள்.\n2. **பூம்பாறை கிராமம்**: பிரமிக்க வைக்கும் பசுமை படிநிலைப் பண்ணைகள்.\n3. **வட்டக்கானல் & டால்பின்ஸ் நோஸ்**: மேகங்களுக்கு நடுவே நிற்கும் பாறை முகடுகள்.\n4. **மன்னவனூர்**: அமைதியான ஏரியுடன் கூடிய பச்சை புல்வெளிகள்.`,
        timestamp: this.getCurrentTime(),
        quickReplies: ['Book Photography Tour', 'Check Golden Hour Time', 'Weather today?']
      };
    }

    // 4. Taxi / Cab / Tariff
    if (q.includes('taxi') || q.includes('cab') || q.includes('tariff') || q.includes('car') || q.includes('rate') || q.includes('டாக்சி') || q.includes('கட்டணம்')) {
      return {
        id: 'ai-' + Date.now(),
        sender: 'ai',
        text: `🚖 **Verified Sightseeing Taxi Tariffs (No Hidden Costs)**:\n\n• **Local 7 Points**: Sedan ₹1,800 | SUV ₹2,400\n• **Full Day 12 Points**: Sedan ₹2,400 | SUV ₹3,200\n• **Poombarai & Mannavanur**: Sedan ₹3,000 | SUV ₹3,800\n• **Berijam Forest (With E-Permit)**: Sedan ₹3,200 | SUV ₹4,000\n• **Kodai Road Station Pickup**: Sedan ₹2,400 | SUV ₹3,200\n• **Madurai Station/Airport Pickup**: Sedan ₹3,400 | SUV ₹4,500\n\nAll rates include driver allowance, fuel, and parking.`,
        tamilText: `🚖 **நேர்மையான டாக்சி கட்டணங்கள் (மறைமுக கட்டணம் இல்லை)**:\n\n• **உள்ளூர் 7 இடங்கள்**: செடான் ₹1,800 | எஸ்யூவி ₹2,400\n• **முழு நாள் 12 இடங்கள்**: செடான் ₹2,400 | எஸ்யூவி ₹3,200\n• **பூம்பாறை & மன்னவனூர்**: செடான் ₹3,000 | எஸ்யூவி ₹3,800\n• **கொடை ரோடு ரயில் நிலைய பிக்கப்**: செடான் ₹2,400 | எஸ்யூவி ₹3,200\n• **மதுரை பிக்கப்**: செடான் ₹3,400 | எஸ்யூவி ₹4,500`,
        timestamp: this.getCurrentTime(),
        actionLink: {
          label: 'Book Cab Online',
          tamilLabel: 'டாக்சி முன்பதிவு செய்க',
          route: '/car-taxi'
        },
        quickReplies: ['Pickup from Madurai', 'Bus ticket booking?', 'WhatsApp Instant Cab']
      };
    }

    // 5. Tent stay / Camping
    if (q.includes('tent') || q.includes('camp') || q.includes('stargaz') || q.includes('கூடாரம்') || q.includes('கேம்ப்')) {
      return {
        id: 'ai-' + Date.now(),
        sender: 'ai',
        text: `🏕 **Wilderness Ridge Tent Camping (₹1,699 / Person)**:\n\nIncludes:\n✓ High-grade alpine weatherproof tents with warm bedding\n✓ Evening Campfire with acoustic mountain music\n✓ Hot BBQ & South Indian buffet dinner\n✓ Stargazing at 7,200 feet\n✓ Morning sunrise guided trek & hot breakfast\n✓ Clean, sanitized washrooms with hot water\n\nSpots sell out fast on weekends!`,
        tamilText: `🏕 **மலை உச்சி கூடார முகாம் (நபர் ஒருவருக்கு ₹1,699)**:\n\nஅம்சங்கள்:\n✓ பனி புகாத உயர்தர கூடாரங்கள் & கதகதப்பான படுக்கை\n✓ மாலையில் கேம்ப்பயர் & இசை\n✓ சுவையான பார்பிக்யூ & இரவு உணவு\n✓ 7,200 அடி உயரத்தில் நட்சத்திர இரவு\n✓ காலை சூரிய உதய நடைபயணம் & காலை உணவு\n✓ சுத்தமான கழிப்பறை வசதிகள்!`,
        timestamp: this.getCurrentTime(),
        actionLink: {
          label: 'Book Tent Stay Slot',
          tamilLabel: 'கூடாரம் முன்பதிவு செய்க',
          route: '/tent-stay'
        },
        quickReplies: ['Check tent availability', 'Family friendly?', 'WhatsApp Booking']
      };
    }

    // 6. Weather
    if (q.includes('weather') || q.includes('rain') || q.includes('temperature') || q.includes('cold') || q.includes('climate') || q.includes('வானிலை') || q.includes('குளிர்')) {
      return {
        id: 'ai-' + Date.now(),
        sender: 'ai',
        text: `🌦 **Live Mountain Weather Status**:\n\n• Current Temp: **17°C** (Day High: 20°C, Night Low: 11°C)\n• Skies: Misty with gentle breeze\n• Sunrise: 6:04 AM | Sunset: 6:18 PM\n• Best Photography Time: 5:30 PM - 6:15 PM\n• Ghat Road: Clear & smooth traffic\n\n💡 *Tip*: Carry a light jacket or sweater for evenings. Morning hours are best for mountain viewpoints before afternoon mist rolls in!`,
        tamilText: `🌦 **தற்போதைய மலை வானிலை நிலவரம்**:\n\n• தற்போதைய வெப்பநிலை: **17°C** (இரவில்: 11°C)\n• நிலை: மிதமான குளிருடன் கூடிய பனிமூட்டம்\n• சூரிய உதயம்: 6:04 AM | மறைவு: 6:18 PM\n• மலைப்பாதை: சீரான போக்குவரத்து\n\n💡 *குறிப்பு*: மாலையில் குளிர் அதிகமாக இருக்கும் என்பதால் ஸ்வெட்டர் எடுத்து வரவும்!`,
        timestamp: this.getCurrentTime(),
        quickReplies: ['Live crowd meter', 'What to wear?', 'Explore packages']
      };
    }

    // 7. General WhatsApp Escalation & Fallback
    return {
      id: 'ai-' + Date.now(),
      sender: 'ai',
      text: `I'd love to help with that! Would you like me to connect you directly with our senior mountain travel expert on WhatsApp for personalized planning, custom rates, or instant slot confirmations?`,
      tamilText: `உங்கள் கேள்விக்கு எங்கள் உள்ளூர் பயண நிபுணருடன் வாட்ஸ்அப்பில் உடனடியாக பேசி முழு விபரம் மற்றும் முன்பதிவு செய்ய விரும்புகிறீர்களா?`,
      timestamp: this.getCurrentTime(),
      actionLink: {
        label: 'Chat on WhatsApp (+91 94882 12345)',
        tamilLabel: 'வாட்ஸ்அப்பில் பேச (+91 94882 12345)',
        isWhatsApp: true,
        url: `https://wa.me/919488212345?text=Hi%20Kodai%20Adventure%20Tours,%20I%20have%20an%20inquiry:%20${encodeURIComponent(query)}`
      },
      quickReplies: ['Tour Packages', 'Taxi Booking', 'Tent Stay', 'Weather Updates']
    };
  }

  getCurrentTime(): string {
    const d = new Date();
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  // Voice Assistant using Web Speech API
  startVoiceInput(isTamil: boolean = false) {
    if (typeof window === 'undefined') return;

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in this browser. Please type your message.');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = isTamil ? 'ta-IN' : 'en-IN';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      this.isListening.set(true);

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        this.isListening.set(false);
        if (transcript) {
          this.sendMessage(transcript, isTamil);
        }
      };

      recognition.onerror = () => {
        this.isListening.set(false);
      };

      recognition.onend = () => {
        this.isListening.set(false);
      };

      recognition.start();
    } catch (e) {
      this.isListening.set(false);
    }
  }

  private speakIfSupported(text: string) {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        const cleanText = text.replace(/[*_#•✓]/g, '').slice(0, 180);
        const utterance = new SpeechSynthesisUtterance(cleanText);
        utterance.rate = 1.0;
        utterance.pitch = 1.0;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utterance);
      } catch (e) {
        // speech synthesis optional
      }
    }
  }
}
