import { useEffect, useCallback } from 'react';
import { useExperience } from '../context/ExperienceContext';
import { audioConfig } from '../data/audioConfig';

/**
 * Module-level singleton state so that multiple callers of `useAmbientAudio()`
 * (e.g., App.tsx and SoundToggle.tsx) never instantiate duplicate HTMLAudioElements,
 * AudioContexts, or animation loops.
 */
interface AudioEngineSingleton {
  ctx: AudioContext | null;
  audio: HTMLAudioElement | null;
  trackSource: MediaElementAudioSourceNode | null;
  trackGain: GainNode | null;
  masterGain: GainNode | null;
  pauseTimerId: number | null;
  isSoundActiveCurrent: boolean;
}

const engine: AudioEngineSingleton = {
  ctx: null,
  audio: null,
  trackSource: null,
  trackGain: null,
  masterGain: null,
  pauseTimerId: null,
  isSoundActiveCurrent: false,
};

declare global {
  interface Window {
    __portfolioAudioElement?: HTMLAudioElement | null;
    __portfolioAudioInstanceCount?: number;
  }
}

function ensureAudioEngine(): void {
  if (!audioConfig.isSoundtrackUploaded) return;

  if (engine.ctx && engine.audio) {
    if (engine.ctx.state === 'suspended') {
      engine.ctx.resume().catch((err) => console.warn('Audio resume error:', err));
    }
    return;
  }

  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();
    engine.ctx = ctx;

    // Master output gain
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.connect(ctx.destination);
    engine.masterGain = masterGain;

    // Single HTML5 Audio Element for the 15-minute soundtrack with native loop
    const audio = new Audio(audioConfig.soundtrackPath);
    audio.loop = true;
    audio.preload = 'auto';
    audio.crossOrigin = 'anonymous';
    engine.audio = audio;

    if (typeof window !== 'undefined') {
      window.__portfolioAudioElement = audio;
      window.__portfolioAudioInstanceCount = (window.__portfolioAudioInstanceCount || 0) + 1;
    }

    const trackSource = ctx.createMediaElementSource(audio);
    engine.trackSource = trackSource;

    const trackGain = ctx.createGain();
    trackGain.gain.setValueAtTime(1.0, ctx.currentTime);
    engine.trackGain = trackGain;

    trackSource.connect(trackGain);
    trackGain.connect(masterGain);
  } catch (err) {
    console.warn('Web Audio initialization error:', err);
  }
}

export function playInteractionChime(frequency = 1046.5): void {
  if (!engine.ctx || !engine.masterGain) return;
  try {
    const ctx = engine.ctx;
    const chimeOsc = ctx.createOscillator();
    const chimeGain = ctx.createGain();

    chimeOsc.type = 'sine';
    chimeOsc.frequency.setValueAtTime(frequency, ctx.currentTime);

    chimeGain.gain.setValueAtTime(0.04, ctx.currentTime);
    chimeGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);

    chimeOsc.connect(chimeGain);
    chimeGain.connect(engine.masterGain);

    chimeOsc.start();
    chimeOsc.stop(ctx.currentTime + 0.38);
  } catch {
    // Ignore audio chime errors
  }
}

/**
 * Ambient Audio Hook — Synchronizes ExperienceContext sound state with the
 * singleton Web Audio & HTMLAudioElement engine.
 */
export const useAmbientAudio = () => {
  const { isSoundActive, soundVolume } = useExperience();

  // Synchronize active/inactive transitions and volume ramps
  useEffect(() => {
    if (!audioConfig.isSoundtrackUploaded) return;

    engine.isSoundActiveCurrent = isSoundActive;

    if (engine.pauseTimerId !== null) {
      window.clearTimeout(engine.pauseTimerId);
      engine.pauseTimerId = null;
    }

    if (isSoundActive) {
      ensureAudioEngine();
      if (engine.ctx && engine.ctx.state === 'suspended') {
        engine.ctx.resume().catch(() => {});
      }
      if (engine.audio) {
        engine.audio.loop = true;
        if (engine.audio.paused) {
          engine.audio.play().catch((err) => console.warn('Audio play error:', err));
        }
      }
      if (engine.masterGain && engine.ctx) {
        const ctx = engine.ctx;
        const targetVol = Math.max(0.001, soundVolume * 0.45);
        engine.masterGain.gain.cancelScheduledValues(ctx.currentTime);
        engine.masterGain.gain.setValueAtTime(
          Math.max(0.0001, engine.masterGain.gain.value),
          ctx.currentTime
        );
        engine.masterGain.gain.exponentialRampToValueAtTime(
          targetVol,
          ctx.currentTime + audioConfig.fadeInDurationSec
        );
      }
    } else {
      if (engine.masterGain && engine.ctx) {
        const ctx = engine.ctx;
        engine.masterGain.gain.cancelScheduledValues(ctx.currentTime);
        engine.masterGain.gain.setValueAtTime(
          Math.max(0.0001, engine.masterGain.gain.value),
          ctx.currentTime
        );
        engine.masterGain.gain.exponentialRampToValueAtTime(
          0.0001,
          ctx.currentTime + audioConfig.fadeOutDurationSec
        );
        engine.pauseTimerId = window.setTimeout(() => {
          if (!engine.isSoundActiveCurrent && engine.audio && !engine.audio.paused) {
            engine.audio.pause();
          }
          engine.pauseTimerId = null;
        }, audioConfig.fadeOutDurationSec * 1000 + 80);
      } else if (engine.audio && !engine.audio.paused) {
        engine.audio.pause();
      }
    }
  }, [isSoundActive, soundVolume]);

  // Tab visibility management: pause when tab hidden, resume smoothly when visible
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!engine.isSoundActiveCurrent || !engine.audio) return;
      if (document.hidden) {
        engine.audio.pause();
      } else {
        if (engine.ctx && engine.ctx.state === 'suspended') {
          engine.ctx.resume().catch(() => {});
        }
        engine.audio.play().catch(() => {});
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  const triggerChime = useCallback((frequency = 1046.5) => {
    playInteractionChime(frequency);
  }, []);

  return { playInteractionChime: triggerChime };
};
