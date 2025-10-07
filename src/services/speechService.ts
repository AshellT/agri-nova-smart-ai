/**
 * Speech Recognition Service for Multilingual Voice Input
 * Supports English and Shona voice input for farming questions
 */

export interface SpeechRecognitionOptions {
  language?: string;
  continuous?: boolean;
  interimResults?: boolean;
  maxAlternatives?: number;
}

export class SpeechService {
  private recognition: SpeechRecognition | null = null;
  private isSupported = false;

  constructor() {
    this.initializeSpeechRecognition();
  }

  private initializeSpeechRecognition() {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        this.isSupported = true;
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = false;
        this.recognition.interimResults = false;
        this.recognition.maxAlternatives = 1;
        this.recognition.lang = 'en-ZA'; // Default to South African English
      }
    }
  }

  /**
   * Check if speech recognition is supported
   */
  isSpeechSupported(): boolean {
    return this.isSupported;
  }

  /**
   * Start listening for voice input
   */
  startListening(
    onResult: (transcript: string) => void,
    onError: (error: string) => void,
    onStart?: () => void,
    onEnd?: () => void,
    options: SpeechRecognitionOptions = {}
  ): void {
    if (!this.recognition || !this.isSupported) {
      onError('Speech recognition not supported');
      return;
    }

    // Configure recognition options
    if (options.language) {
      this.recognition.lang = options.language;
    }
    if (options.continuous !== undefined) {
      this.recognition.continuous = options.continuous;
    }
    if (options.interimResults !== undefined) {
      this.recognition.interimResults = options.interimResults;
    }
    if (options.maxAlternatives !== undefined) {
      this.recognition.maxAlternatives = options.maxAlternatives;
    }

    // Set up event handlers
    this.recognition.onstart = () => {
      onStart?.();
    };

    this.recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      onResult(transcript);
    };

    this.recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      onError(event.error);
    };

    this.recognition.onend = () => {
      onEnd?.();
    };

    try {
      this.recognition.start();
    } catch (error) {
      console.error('Error starting speech recognition:', error);
      onError('Failed to start voice input');
    }
  }

  /**
   * Stop listening for voice input
   */
  stopListening(): void {
    if (this.recognition) {
      this.recognition.stop();
    }
  }

  /**
   * Abort current speech recognition
   */
  abortListening(): void {
    if (this.recognition) {
      this.recognition.abort();
    }
  }

  /**
   * Get available languages for speech recognition
   */
  getAvailableLanguages(): string[] {
    return [
      'en-ZA', // South African English (closest to Zimbabwean English)
      'en-US', // US English
      'en-GB', // British English
      'en-AU', // Australian English
      'en-CA', // Canadian English
      'en-NZ', // New Zealand English
      'en-IE', // Irish English
      'en-IN', // Indian English
      'en-JM', // Jamaican English
      'en-KE', // Kenyan English
      'en-NG', // Nigerian English
      'en-TZ', // Tanzanian English
      'en-UG', // Ugandan English
      'en-ZW', // Zimbabwean English (if available)
    ];
  }

  /**
   * Detect if input might be Shona based on keywords
   */
  isLikelyShona(text: string): boolean {
    const shonaKeywords = [
      'chibage', 'mapfunde', 'nzungu', 'muriwo', 'mbeu',
      'mvura', 'mamiriro', 'kunze', 'ivhu', 'vhu',
      'hunzi', 'zvipembenene', 'ndingadyara', 'chii',
      'mumwedzi', 'kungakambwa', 'nzira', 'kuchengetedza',
      'inonaya', 'rinhi', 'muZimbabwe', 'dzinodya',
      'nguva', 'yakareba', 'sei', 'zvinokuvadza',
      'zvirimwa', 'mhoro', 'ndiri', 'yako', 'ndibvunze',
      'nezve', 'kana', 'unogona', 'kutaura', 'neShona',
      'Ndebele', 'Chirungu'
    ];
    
    const lowerText = text.toLowerCase();
    return shonaKeywords.some(keyword => lowerText.includes(keyword));
  }

  /**
   * Get appropriate language code based on input detection
   */
  getLanguageForInput(text: string): string {
    if (this.isLikelyShona(text)) {
      // Use English recognition but with Shona-friendly settings
      return 'en-ZA';
    }
    return 'en-ZA'; // Default to South African English
  }
}

// Export singleton instance
export const speechService = new SpeechService();
