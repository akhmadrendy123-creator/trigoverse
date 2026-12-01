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
let bgmAudio: HTMLAudioElement | null = null;
let bgmSource: string | null = null;
let bgmVolume = 0.24;
const activeSfx = new Set<HTMLAudioElement>();
let endingSoundLastPlayed = 0;
let endingAudioContext: AudioContext | null = null;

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
  if (bgmAudio?.paused && bgmSource) {
    bgmAudio.volume = bgmVolume;
    bgmAudio.play().catch(() => {});
  }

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
    activeSfx.add(audio);
    audio.addEventListener('ended', () => activeSfx.delete(audio), { once: true });
    audio.addEventListener('error', () => activeSfx.delete(audio), { once: true });
    audio.play().catch(() => activeSfx.delete(audio));
  } catch {
    // Abaikan error pemutaran audio
  }
};

export const playBgm = (src?: string, volume = 0.24) => {
  if (!src || typeof window === 'undefined') return;
  // Berkas eksplorasi belum tersedia; jangan mengganti musik aktif dengan URL yang 404.
  if (src.endsWith('/bgm-exploration.mp3')) return;
  bgmVolume = Math.max(0, Math.min(1, volume));

  if (bgmAudio && bgmSource === src) {
    bgmAudio.volume = bgmVolume;
    if (!isMuted && bgmAudio.paused) bgmAudio.play().catch(() => {});
    return;
  }

  const nextAudio = new Audio(src);
  nextAudio.loop = true;
  nextAudio.volume = bgmVolume;
  nextAudio.preload = 'auto';
  const previousAudio = bgmAudio;
  bgmAudio = nextAudio;
  bgmSource = src;
  if (previousAudio) {
    previousAudio.pause();
    previousAudio.currentTime = 0;
  }
  if (!isMuted) nextAudio.play().catch(() => {});
};

export const stopBgm = () => {
  if (bgmAudio) {
    bgmAudio.pause();
    bgmAudio.currentTime = 0;
  }
  bgmAudio = null;
  bgmSource = null;
};

export const playEndingSound = () => {
  if (isMuted || typeof window === 'undefined' || !window.AudioContext) return;
  const now = Date.now();
  if (now - endingSoundLastPlayed < 1800) return;
  endingSoundLastPlayed = now;

  try {
    const context = new window.AudioContext();
    endingAudioContext = context;
    if (context.state === 'suspended') context.resume().catch(() => {});
    const master = context.createGain();
    const startAt = context.currentTime;
    master.gain.setValueAtTime(0.0001, startAt);
    master.gain.exponentialRampToValueAtTime(0.12, startAt + 0.12);
    master.gain.exponentialRampToValueAtTime(0.0001, startAt + 2.6);
    master.connect(context.destination);

    [523.25, 659.25, 783.99, 1046.5].forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      const voice = context.createGain();
      const noteStart = startAt + index * 0.16;
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(frequency, noteStart);
      voice.gain.setValueAtTime(0.0001, noteStart);
      voice.gain.exponentialRampToValueAtTime(0.42, noteStart + 0.07);
      voice.gain.exponentialRampToValueAtTime(0.0001, noteStart + 1.45);
      oscillator.connect(voice);
      voice.connect(master);
      oscillator.start(noteStart);
      oscillator.stop(noteStart + 1.5);
    });

    window.setTimeout(() => {
      context.close().catch(() => {});
      if (endingAudioContext === context) endingAudioContext = null;
    }, 3000);
  } catch {
    // Abaikan jika Web Audio tidak tersedia di perangkat ini.
  }
};

export const toggleMute = (): boolean => {
  isMuted = !isMuted;
  if (isMuted) {
    stopTypewriter();
    stopCommOpen();
    activeSfx.forEach((audio) => {
      audio.pause();
      audio.currentTime = 0;
    });
    activeSfx.clear();
    bgmAudio?.pause();
    endingAudioContext?.suspend().catch(() => {});
  } else if (bgmAudio) {
    bgmAudio.volume = bgmVolume;
    bgmAudio.play().catch(() => {});
    endingAudioContext?.resume().catch(() => {});
  } else {
    endingAudioContext?.resume().catch(() => {});
  }
  return isMuted;
};

export const getIsMuted = (): boolean => isMuted;
