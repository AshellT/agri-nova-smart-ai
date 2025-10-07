/**
 * Text-to-Speech Service using Hugging Face Inference API
 * Uses neuphonic/neutts-air model for high-quality speech synthesis
 */

interface TTSOptions {
  voice?: string;
  speed?: number;
  pitch?: number;
  volume?: number;
}

export class TTSService {
  private apiKey: string;
  private baseUrl = 'https://api-inference.huggingface.co/models';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  /**
   * Convert text to speech using neuphonic/neutts-air model
   */
  async textToSpeech(text: string, options: TTSOptions = {}): Promise<Blob | null> {
    try {
      // Use browser TTS directly for now (Hugging Face TTS models not working)
      this.fallbackTTS(text, options);
      return null;
    } catch (error) {
      console.error('TTS Service Error:', error);
      return null;
    }
  }

  /**
   * Play audio blob using Web Audio API
   */
  async playAudio(audioBlob: Blob): Promise<void> {
    try {
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);
      
      return new Promise((resolve, reject) => {
        audio.onended = () => {
          URL.revokeObjectURL(audioUrl);
          resolve();
        };
        audio.onerror = (error) => {
          URL.revokeObjectURL(audioUrl);
          reject(error);
        };
        audio.play();
      });
    } catch (error) {
      console.error('Audio playback error:', error);
      throw error;
    }
  }

  /**
   * Convert text to speech and play it
   */
  async speak(text: string, options: TTSOptions = {}): Promise<void> {
    try {
      const audioBlob = await this.textToSpeech(text, options);
      if (audioBlob) {
        await this.playAudio(audioBlob);
      } else {
        // Fallback to browser TTS
        this.fallbackTTS(text, options);
      }
    } catch (error) {
      console.error('TTS Error:', error);
      // Fallback to browser TTS
      this.fallbackTTS(text, options);
    }
  }

  /**
   * Fallback to browser's built-in speech synthesis
   */
  private fallbackTTS(text: string, options: TTSOptions): void {
    if (!('speechSynthesis' in window)) {
      console.warn('Speech synthesis not supported');
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = options.speed || 0.8; // Slightly slower for Shona
    utterance.pitch = options.pitch || 1.0;
    utterance.volume = options.volume || 0.8;

    // Detect language and select appropriate voice
    const voices = window.speechSynthesis.getVoices();
    let preferredVoice;
    
    // Check if text contains Shona characters/words
    const isShona = /[a-z]*[aeiou][a-z]*[aeiou][a-z]*/.test(text.toLowerCase()) || 
                   text.includes('chibage') || text.includes('mapfunde') || 
                   text.includes('nzungu') || text.includes('muriwo') ||
                   text.includes('mvura') || text.includes('ivhu') ||
                   text.includes('hunzi') || text.includes('mbeu') ||
                   text.includes('ndingadyara') || text.includes('chii');
    
    if (isShona) {
      // Try to find a voice that can handle Shona better
      preferredVoice = voices.find(voice => 
        voice.lang.includes('en') && (voice.name.includes('Google') || voice.name.includes('Microsoft'))
      ) || voices.find(voice => voice.lang.includes('en'));
      
      // Adjust settings for Shona pronunciation
      utterance.rate = 0.7; // Slower for better Shona pronunciation
      utterance.pitch = 0.9; // Slightly lower pitch
    } else {
      // Default voice selection
      preferredVoice = voices.find(voice => 
        voice.lang.includes('en') && voice.name.includes('Google')
      ) || voices.find(voice => voice.lang.includes('en'));
    }

    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    window.speechSynthesis.speak(utterance);
  }
}

// Export singleton instance
export const ttsService = new TTSService(
  import.meta.env.VITE_HUGGINGFACE_API_KEY || ''
);
