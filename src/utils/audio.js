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
        this.playPhrase(this.lastPlayedPhrase);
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
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
        this.currentAudio.src = '';
      } catch (e) {}
      this.currentAudio = null;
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
    } else {
      audioUrl = `/assets/audio/${phraseIdOrText}.mp3`;
    }

    try {
      const audio = new Audio(audioUrl);
      this.currentAudio = audio;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.warn("Audio playback interrupted or blocked by browser:", err.message);
        });
      }
      audio.onended = () => {
        if (this.currentAudio === audio) {
          this.currentAudio = null;
        }
      };
      return audio;
    } catch (e) {
      console.warn("Audio creation failed:", e);
      return null;
    }
  }
}

export const audioManager = new AudioManager();
