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
  'typewriter': 0.12,
  'comm-open': 0.15,
  'angle-tick': 0.25,
  'dialogue-next': 0.45,
  'ui-click': 0.5,
  'alarm-alert': 0.5,
  'target-locked': 0.65,
  'quiz-success': 0.65,
  'victory': 0.7,
};

let isMuted = false;
let lastTickTime = 0;

// Kontrol khusus agar efek ketikan tidak bertumpuk
let typewriterAudio: HTMLAudioElement | null = null;
let typewriterStopTimer: ReturnType<typeof setTimeout> | null = null;

// Kontrol khusus agar comm-open tidak bertumpuk atau berkepanjangan
let commOpenAudio: HTMLAudioElement | null = null;

const stopTypewriter = () => {
  if (typewriterStopTimer) {
    clearTimeout(typewriterStopTimer);
    typewriterStopTimer = null;
  }
  if (typewriterAudio) {
    typewriterAudio.pause();
    typewriterAudio.currentTime = 0;
  }
};

const stopCommOpen = () => {
  if (commOpenAudio) {
    commOpenAudio.pause();
    commOpenAudio.currentTime = 0;
  }
};

export const playSfx = (name: SfxName) => {
  if (isMuted || typeof window === 'undefined') return;

  // sfx-radar-scan dinonaktifkan
  if (name === 'radar-scan') return;

  // Penanganan khusus suara ketikan
  if (name === 'typewriter') {
    try {
      if (!typewriterAudio) {
        typewriterAudio = new Audio(SFX_PATHS['typewriter']);
        typewriterAudio.loop = true;
        typewriterAudio.volume = SFX_VOLUMES['typewriter'] ?? 0.12;
      }

      if (typewriterAudio.paused) {
        typewriterAudio.play().catch(() => {});
      }

      if (typewriterStopTimer) clearTimeout(typewriterStopTimer);
      typewriterStopTimer = setTimeout(() => {
        stopTypewriter();
      }, 180);
    } catch {
      // Abaikan error audio
    }
    return;
  }

  // Penanganan khusus comm-open (volume lembut & tunggal)
  if (name === 'comm-open') {
    try {
      stopCommOpen();
      if (!commOpenAudio) {
        commOpenAudio = new Audio(SFX_PATHS['comm-open']);
      }
      commOpenAudio.volume = SFX_VOLUMES['comm-open'] ?? 0.15;
      commOpenAudio.play().catch(() => {});
    } catch {
      // Abaikan error audio
    }
    return;
  }

  // Hentikan comm-open jika pemain langsung melangkah ke dialog/menu berikutnya
  if (name === 'dialogue-next' || name === 'ui-click') {
    stopCommOpen();
  }

  // Batasi frekuensi suara geser slider sudut agar tidak bertumpuk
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

// Musik latar dinonaktifkan sementara hingga file musik buatan sendiri ditambahkan
export const playBgm = (_src?: string, _volume?: number) => {
  return;
};

export const stopBgm = () => {
  return;
};

export const toggleMute = (): boolean => {
  isMuted = !isMuted;
  if (isMuted) {
    stopTypewriter();
    stopCommOpen();
  }
  return isMuted;
};

export const getIsMuted = (): boolean => isMuted;
