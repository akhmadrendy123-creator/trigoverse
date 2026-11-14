// src/utils/soundEffects.ts

export type SfxName =
  | 'typewriter'
  | 'dialogue-next'
  | 'ui-click'
  | 'alarm-alert'
  | 'comm-open'
  | 'angle-tick'
  | 'radar-scan'
  | 'target-locked'
  | 'error'
  | 'holo-open'
  | 'symbol-tap'
  | 'quiz-success'
  | 'boss-hit'
  | 'victory';

const SFX_PATHS: Record<SfxName, string> = {
  'typewriter': '/assets/sfx-typewriter.wav',
  'dialogue-next': '/assets/sfx-dialogue-next.wav',
  'ui-click': '/assets/sfx-ui-click.wav',
  'alarm-alert': '/assets/sfx-alarm-alert.wav',
  'comm-open': '/assets/sfx-comm-open.wav',
  'angle-tick': '/assets/sfx-angle-tick.wav',
  'radar-scan': '/assets/sfx-radar-scan.wav',
  'target-locked': '/assets/sfx-target-locked.wav',
  'error': '/assets/sfx-error.wav',
  'holo-open': '/assets/sfx-holo-open.wav',
  'symbol-tap': '/assets/sfx-symbol-tap.wav',
  'quiz-success': '/assets/sfx-quiz-success.wav',
  'boss-hit': '/assets/sfx-boss-hit.wav',
  'victory': '/assets/sfx-victory.wav',
};

const SFX_VOLUMES: Partial<Record<SfxName, number>> = {
  'typewriter': 0.2,
  'angle-tick': 0.25,
  'dialogue-next': 0.45,
  'ui-click': 0.5,
  'alarm-alert': 0.55,
  'radar-scan': 0.6,
  'target-locked': 0.65,
  'quiz-success': 0.65,
  'victory': 0.7,
};

let isMuted = false;
let lastTickTime = 0;
let activeBgm: HTMLAudioElement | null = null;
let currentBgmSrc = '';

export const playSfx = (name: SfxName) => {
  if (isMuted || typeof window === 'undefined') return;

  if (name === 'angle-tick') {
    const now = Date.now();
    if (now - lastTickTime < 55) return;
    lastTickTime = now;
  }

  try {
    const audio = new Audio(SFX_PATHS[name]);
    audio.volume = SFX_VOLUMES[name] ?? 0.55;
    audio.play().catch(() => {});
  } catch {
    // Abaikan error pemutaran audio
  }
};

export const playBgm = (src: string = '/assets/bgm-exploration.mp3', volume: number = 0.28) => {
  if (typeof window === 'undefined') return;

  if (activeBgm && currentBgmSrc === src) {
    if (!isMuted && activeBgm.paused) {
      activeBgm.play().catch(() => {});
    }
    return;
  }

  stopBgm();

  try {
    const bgm = new Audio(src);
    bgm.loop = true;
    bgm.volume = volume;
    bgm.muted = isMuted;
    activeBgm = bgm;
    currentBgmSrc = src;

    if (!isMuted) {
      bgm.play().catch(() => {});
    }
  } catch {
    // Abaikan error BGM
  }
};

export const stopBgm = () => {
  if (activeBgm) {
    activeBgm.pause();
    activeBgm.currentTime = 0;
    activeBgm = null;
    currentBgmSrc = '';
  }
};

export const toggleMute = (): boolean => {
  isMuted = !isMuted;
  if (activeBgm) {
    activeBgm.muted = isMuted;
    if (!isMuted && activeBgm.paused) {
      activeBgm.play().catch(() => {});
    }
  }
  return isMuted;
};

export const getIsMuted = (): boolean => isMuted;
