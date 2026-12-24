import { Language } from '../types/app';

let audioCtx: AudioContext | null = null;
let speechId = 0;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;

  try {
    if (!audioCtx) {
      const Ctx = window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;

      if (Ctx) audioCtx = new Ctx();
    }

    if (audioCtx?.state === 'suspended') {
      void audioCtx.resume();
    }

    return audioCtx;
  } catch {
    return null;
  }
}

export function playTone(
  type: 'pop' | 'fill' | 'success' | 'oops',
  enabled: boolean
) {
  if (!enabled || typeof window === 'undefined') return;

  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    const playNote = (
      frequency: number,
      start: number,
      duration: number,
      volume = 0.08,
      wave: OscillatorType = 'sine'
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = wave;
      osc.frequency.setValueAtTime(frequency, start);
      gain.gain.setValueAtTime(volume, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(start);
      osc.stop(start + duration + 0.01);
    };

    if (type === 'pop') {
      playNote(520, now, 0.09);
    } else if (type === 'fill') {
      playNote(380, now, 0.14, 0.09, 'triangle');
    } else if (type === 'success') {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        playNote(f, now + i * 0.09, 0.22);
      });
    } else {
      playNote(310, now, 0.18, 0.06);
    }
  } catch {
    // Audio unavailable
  }
}

export function speakWord(
  text: string,
  lang: Language,
  enabled: boolean
) {
  if (!enabled || !text?.trim() || typeof window === 'undefined') return;

  if (!('speechSynthesis' in window) ||
      typeof SpeechSynthesisUtterance === 'undefined') {
    console.error('Speech synthesis is not supported on this device.');
    return;
  }

  try {
    const synth = window.speechSynthesis;
    const currentId = ++speechId;

    synth.cancel();

    const utter = new SpeechSynthesisUtterance(text.trim());

    const language = {
      ar: 'ar-SA',
      fr: 'fr-FR',
      en: 'en-US',
    }[lang];

    utter.lang = language;
    utter.rate = 0.85;
    utter.pitch = 1;
    utter.volume = 1;

    const voices = synth.getVoices();

    const matchingVoice =
      voices.find(v => v.lang.toLowerCase() === language.toLowerCase()) ||
      voices.find(v => v.lang.toLowerCase().startsWith(lang + '-')) ||
      voices.find(v => v.lang.toLowerCase().startsWith(lang));

    if (matchingVoice) {
      utter.voice = matchingVoice;
    }

    utter.onerror = (event) => {
      console.error('Speech error:', event.error, 'Language:', language);
    };

    utter.onend = () => {
      if (currentId === speechId) {
        synth.resume();
      }
    };

    if (synth.paused) synth.resume();

    synth.speak(utter);

  } catch (error) {
    console.error('Speech playback failed:', error);
  }
}
