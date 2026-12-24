import { Capacitor } from '@capacitor/core';
import { SpeechSynthesis } from '@capgo/capacitor-speech-synthesis';
import { Language } from '../types/app';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;

  try {
    if (!audioCtx) {
      const Ctx = window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;

      if (Ctx) audioCtx = new Ctx();
    }

    return audioCtx;
  } catch {
    return null;
  }
}

// Android WebView keeps the AudioContext suspended until a real user
// gesture. Resume it on every touch so the first tone is not swallowed.
if (typeof window !== 'undefined') {
  window.addEventListener(
    'pointerdown',
    () => {
      const ctx = getAudioContext();
      if (ctx && ctx.state === 'suspended') {
        void ctx.resume().catch(() => undefined);
      }
    },
    { passive: true }
  );
}

export function playTone(
  type: 'pop' | 'fill' | 'success' | 'oops',
  enabled: boolean
) {
  if (!enabled || typeof window === 'undefined') return;

  void (async () => {
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      // Wait until the context is really running before scheduling,
      // otherwise the tone is scheduled in the past and never heard.
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      if (ctx.state !== 'running') return;

      const now = ctx.currentTime + 0.01;

      const playNote = (
        frequency: number,
        endFrequency: number,
        start: number,
        duration: number,
        volume: number,
        wave: OscillatorType = 'triangle'
      ) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = wave;
        osc.frequency.setValueAtTime(frequency, start);
        osc.frequency.exponentialRampToValueAtTime(endFrequency, start + duration);

        // Short attack + smooth release, loud enough for a phone speaker.
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(start);
        osc.stop(start + duration + 0.02);
      };

      if (type === 'pop') {
        playNote(620, 880, now, 0.16, 0.22);
      } else if (type === 'fill') {
        playNote(440, 660, now, 0.24, 0.25);
      } else if (type === 'success') {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          playNote(f, f, now + i * 0.11, 0.3, 0.26, 'sine');
        });
      } else {
        playNote(300, 210, now, 0.3, 0.2, 'sine');
      }
    } catch (error) {
      console.error('Tone playback failed:', error);
    }
  })();
}

const LANGUAGE_TAGS: Record<Language, string> = {
  ar: 'ar-SA',
  fr: 'fr-FR',
  en: 'en-US',
};

async function speakNative(text: string, lang: Language): Promise<void> {
  // Inside the Android app, window.speechSynthesis does not exist in the
  // WebView, so use the native Android text-to-speech engine instead.
  try {
    await SpeechSynthesis.speak({
      text,
      language: LANGUAGE_TAGS[lang],
      rate: 0.85,
      pitch: 1.05,
      volume: 1,
      queueStrategy: 'Flush',
    });
  } catch {
    // Some devices only register the base language (e.g. "ar", not "ar-SA").
    await SpeechSynthesis.speak({
      text,
      language: lang,
      rate: 0.85,
      pitch: 1.05,
      volume: 1,
      queueStrategy: 'Flush',
    });
  }
}

function speakWeb(text: string, lang: Language): void {
  if (!('speechSynthesis' in window) ||
      typeof SpeechSynthesisUtterance === 'undefined') {
    console.error('Speech synthesis is not supported on this device.');
    return;
  }

  const synth = window.speechSynthesis;
  const language = LANGUAGE_TAGS[lang];

  const speakNow = () => {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = language;
    utter.rate = 0.85;
    utter.pitch = 1.05;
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

    if (synth.paused) synth.resume();
    synth.speak(utter);
  };

  synth.cancel();

  // Chrome can drop an utterance spoken immediately after cancel(), and
  // getVoices() is often empty on the first call. Wait a moment for both.
  if (synth.getVoices().length === 0) {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      speakNow();
    };
    synth.addEventListener('voiceschanged', finish, { once: true });
    window.setTimeout(finish, 350);
  } else {
    window.setTimeout(speakNow, 60);
  }
}

export function speakWord(
  text: string,
  lang: Language,
  enabled: boolean
) {
  if (!enabled || !text?.trim() || typeof window === 'undefined') return;

  const cleanText = text.trim();

  if (Capacitor.isNativePlatform()) {
    speakNative(cleanText, lang).catch((error) => {
      console.error('Native speech failed:', error);
      speakWeb(cleanText, lang);
    });
  } else {
    speakWeb(cleanText, lang);
  }
}
