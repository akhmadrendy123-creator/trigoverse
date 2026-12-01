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
let latestUiClickAudio: HTMLAudioElement | null = null;
let latestUiClickAt = 0;
const recentRouteSfx = new Map<HTMLAudioElement, number>();
let endingAudio: HTMLAudioElement | null = null;

// Kontrol khusus agar efek ketikan tidak bertumpuk
let typewriterAudio: HTMLAudioElement | null = null;

// Kontrol khusus agar comm-open tidak bertumpuk atau berkepanjangan
let commOpenAudio: HTMLAudioElement | null = null;

export const stopTypewriter = () => {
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

const stopActiveSfx = (except: HTMLAudioElement | Set<HTMLAudioElement> | null = null) => {
  activeSfx.forEach((audio) => {
    if (audio === except || (except instanceof Set && except.has(audio))) return;
    audio.pause();
    audio.currentTime = 0;
  });
  activeSfx.clear();
  const keep = except instanceof Set ? except : except ? new Set([except]) : new Set<HTMLAudioElement>();
  keep.forEach((audio) => {
    if (!audio.paused && !audio.ended) activeSfx.add(audio);
  });
};

const getRecentRouteSfx = () => {
  const now = Date.now();
  recentRouteSfx.forEach((playedAt, audio) => {
    if (now - playedAt >= 450 || audio.ended) recentRouteSfx.delete(audio);
  });
  return new Set(recentRouteSfx.keys());
};

const getRecentUiClick = () =>
  latestUiClickAudio && Date.now() - latestUiClickAt < 350 && !latestUiClickAudio.ended
    ? latestUiClickAudio
    : null;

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
        typewriterAudio.loop = false;
        typewriterAudio.volume = SFX_VOLUMES['typewriter'] ?? 0.12;
      }

      if (typewriterAudio.paused) {
        typewriterAudio.currentTime = 0;
        typewriterAudio.play().catch(() => {});
      }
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

  // Hentikan suara dialog lama saat konten dialog berpindah.
  if (name === 'dialogue-next') {
    stopCommOpen();
    stopTypewriter();
    stopActiveSfx(getRecentUiClick());
  } else if (name === 'ui-click') {
    stopCommOpen();
    stopTypewriter();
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
    if (name === 'ui-click') {
      latestUiClickAudio = audio;
      latestUiClickAt = Date.now();
    }
    if (name === 'ui-click' || name === 'holo-open' || name === 'dialogue-next') {
      recentRouteSfx.set(audio, Date.now());
    }
    activeSfx.add(audio);
    const forgetAudio = () => {
      activeSfx.delete(audio);
      recentRouteSfx.delete(audio);
    };
    audio.addEventListener('ended', forgetAudio, { once: true });
    audio.addEventListener('error', forgetAudio, { once: true });
    audio.play().catch(forgetAudio);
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

export const stopAllAudio = () => {
  stopTypewriter();
  stopCommOpen();
  stopActiveSfx(getRecentRouteSfx());
  stopBgm();
  if (endingAudio) {
    endingAudio.pause();
    endingAudio.currentTime = 0;
  }
};

export const playEndingSound = () => {
  if (isMuted || typeof window === 'undefined') return;

  try {
    if (!endingAudio) {
      endingAudio = new Audio('/assets/soundpenutup.mpeg');
      endingAudio.preload = 'auto';
      endingAudio.loop = false;
    }
    if (!endingAudio.paused && !endingAudio.ended) return;
    endingAudio.currentTime = 0;
    endingAudio.volume = 0.8;
    endingAudio.play().catch(() => {});
  } catch {
    // Abaikan jika pemutar audio tidak tersedia di perangkat ini.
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
    endingAudio?.pause();
  } else if (bgmAudio) {
    bgmAudio.volume = bgmVolume;
    bgmAudio.play().catch(() => {});
    if (endingAudio && !endingAudio.ended && endingAudio.currentTime > 0) endingAudio.play().catch(() => {});
  } else if (endingAudio && !endingAudio.ended && endingAudio.currentTime > 0) {
    endingAudio.play().catch(() => {});
  }
  return isMuted;
};

export const getIsMuted = (): boolean => isMuted;
