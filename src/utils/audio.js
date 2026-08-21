import { AUDIO_MAP } from './audioMap.js';

class AudioManager {
  constructor() {
    this.currentAudio = null;
    this.isMuted = localStorage.getItem('algebraquest:muted') === 'true';
    this.lastPlayedPhrase = null;
    this.subscribers = new Set();
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    localStorage.setItem('algebraquest:muted', String(this.isMuted));
    if (this.isMuted) {
      this.stop();
    } else {
      if (this.lastPlayedPhrase) {
        if (this.lastPlayedPhrase.includes(' ') || !AUDIO_MAP[this.lastPlayedPhrase]) {
          this.speakText(this.lastPlayedPhrase);
        } else {
          this.playPhrase(this.lastPlayedPhrase);
        }
      }
    }
    this.notifySubscribers();
    return this.isMuted;
  }

  subscribe(callback) {
    this.subscribers.add(callback);
    return () => this.subscribers.delete(callback);
  }

  notifySubscribers() {
    this.subscribers.forEach((cb) => cb(this.isMuted));
  }

  stop() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
        this.currentAudio.src = '';
      } catch (e) {}
      this.currentAudio = null;
    }
  }

  speakText(text) {
    if (!text) return;
    this.lastPlayedPhrase = text;
    this.stop();

    if (this.isMuted) return;

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        // Clean math symbols for natural speech output
        const readableText = text
          .replace(/−/g, ' minus ')
          .replace(/\+/g, ' plus ')
          .replace(/×/g, ' times ')
          .replace(/\//g, ' divided by ')
          .replace(/=/g, ' equals ');

        const utterance = new SpeechSynthesisUtterance(readableText);
        utterance.rate = 0.92;
        utterance.pitch = 1.0;

        const voices = window.speechSynthesis.getVoices();
        const engVoice = voices.find((v) => v.lang && v.lang.startsWith('en'));
        if (engVoice) utterance.voice = engVoice;

        window.speechSynthesis.speak(utterance);
      } catch (e) {
        console.warn('Speech synthesis failed:', e);
      }
    }
  }

  playPhrase(phraseIdOrText) {
    if (!phraseIdOrText) return null;
    this.lastPlayedPhrase = phraseIdOrText;

    // Guaranteed ZERO overlap: stop & reset any existing playing audio immediately
    this.stop();

    if (this.isMuted) return null;

    let audioUrl = null;
    if (typeof AUDIO_MAP !== 'undefined' && AUDIO_MAP[phraseIdOrText]) {
      audioUrl = AUDIO_MAP[phraseIdOrText];
    } else if (!phraseIdOrText.includes(' ') && phraseIdOrText.includes('_')) {
      audioUrl = `/assets/audio/${phraseIdOrText}.mp3`;
    }

    if (audioUrl) {
      try {
        const audio = new Audio(audioUrl);
        this.currentAudio = audio;
        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise.catch((err) => {
            console.warn('Audio playback interrupted, falling back to speech:', err.message);
            if (phraseIdOrText.includes(' ')) {
              this.speakText(phraseIdOrText);
            }
          });
        }
        audio.onended = () => {
          if (this.currentAudio === audio) {
            this.currentAudio = null;
          }
        };
        return audio;
      } catch (e) {
        console.warn('Audio creation failed:', e);
        if (phraseIdOrText.includes(' ')) {
          this.speakText(phraseIdOrText);
        }
        return null;
      }
    } else {
      // Direct text fallback
      this.speakText(phraseIdOrText);
      return null;
    }
  }
}

export const audioManager = new AudioManager();

