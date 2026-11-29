import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  Lock,
  Power,
  ShieldAlert,
  Sparkles,
  Swords,
  Zap,
} from 'lucide-react';
import { playBgm, playSfx } from '../utils/soundEffects';
import {
  AudioToggleButton,
  HoloPanelFX,
  HudCorners,
  MathText,
  SpaceBackground,
  SpaceCyberStyles,
  readStorageJson,
  readStorageStep,
  writeStorageValue,
} from './DummyScreens';
import {
  AsalUsulRadianModule,
  BeastModeModule,
  BrankasRadianModule,
  PerisaiHologramModule,
} from './Sector3Modules';

export const SECTOR3_STORAGE_KEYS = ['trigoverse_s3_step', 'trigoverse_s3_completed'] as const;
export const BOSS_STORAGE_KEYS = ['trigoverse_boss_step'] as const;

type S3ModuleKey = 'radian' | 'brankas' | 'perisai' | 'beast';

type S3Step =
  | {
      kind: 'story';
      bg: string;
      speaker?: 'MIKAEL' | 'KAELA' | 'NARASI' | 'SISTEM';
      text?: string;
      pureImage?: boolean;
    }
  | {
      kind: 'module';
      module: S3ModuleKey;
      bg: string;
      instruction: string;
    };

const SECTOR3_STEPS: S3Step[] = [
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman1.jpg',
    speaker: 'KAELA',
    text: 'Mikael, lihat bangunan itu! Di luar terlihat sepi, tapi sensor energiku mendeteksi aktivitas pasukan Kastolan di dalam.',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman2.jpg',
    speaker: 'MIKAEL',
    text: 'Pintu masuknya memakai kunci kuno berbasis satuan Radian! Ayo buka kembali catatan buku kuno untuk memahami arti Radian.',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman3.jpg',
    speaker: 'KAELA',
    text: 'Di sistem kuno ini, sudut tidak hanya diukur dengan derajat, melainkan panjang busur dibagi jari-jari. Mari kita lihat simulasinya!',
  },
  {
    kind: 'module',
    module: 'radian',
    bg: '/assets/bg-s3-bos-halaman3.jpg',
    instruction: 'Selesaikan 6 langkah simulasi Asal-Usul Nilai Radian hingga rumus konversi terbuka.',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman10.jpg',
    speaker: 'MIKAEL',
    text: 'Sekarang jelas! Setengah lingkaran (180°) tepat sama dengan π radian, dan satu putaran penuh (360°) sama dengan 2π radian.',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman11.jpg',
    speaker: 'KAELA',
    text: 'Jadi untuk mengubah derajat ke radian, cukup kalikan dengan π/180°. Misalnya 60° = π/3 rad, dan π/4 rad = 45°.',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman12.jpg',
    speaker: 'MIKAEL',
    text: 'Ayo kita menyelinap masuk ke koridor utama sebelum penjaga menyadari keberadaan kita!',
  },
  { kind: 'story', bg: '/assets/bg-s3-bos-halaman13.jpg', pureImage: true },
  { kind: 'story', bg: '/assets/bg-s3-bos-halaman14.jpg', pureImage: true },
  { kind: 'story', bg: '/assets/bg-s3-bos-halaman15.jpg', pureImage: true },
  { kind: 'story', bg: '/assets/bg-s3-bos-halaman16.jpg', pureImage: true },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman17.jpg',
    speaker: 'KAELA',
    text: 'Ada brankas radian raksasa! Kita harus memasukkan 6 kombinasi derajat ke dalam posisi radian yang tepat.',
  },
  { kind: 'story', bg: '/assets/bg-s3-bos-halaman18.jpg', pureImage: true },
  {
    kind: 'module',
    module: 'brankas',
    bg: '/assets/bg-s3-bos-halaman18.jpg',
    instruction: 'Putar dial Brankas Radian dan cocokkan semua 6 kode kombinasi (180°, 200°, 20°, 80°, 100°, 60°).',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman20.jpg',
    speaker: 'MIKAEL',
    text: 'Brankas terbuka! Kita berhasil masuk ke ruang proyektor arena!',
  },
  { kind: 'story', bg: '/assets/bg-s3-bos-halaman21.jpg', pureImage: true },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman22.jpg',
    speaker: 'SISTEM',
    text: 'PERINGATAN! TERORIS MERETAS GELANG PROYEKTOR ARENA! MODE PENCERMINAN TRIGONOMETRI DIAKTIFKAN!',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman23.jpg',
    speaker: 'KAELA',
    text: 'Hati-hati Mikael! Jika sistem memakai cermin sumbu-y, membidik θ akan memunculkan perisai di 180° − θ!',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman24.jpg',
    speaker: 'MIKAEL',
    text: 'Dan jika memakai cermin sumbu-x, bidikan θ akan memantul ke −θ (atau 360° − θ). Ayo kita tangkis semua serangannya!',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman25.jpg',
    speaker: 'KAELA',
    text: 'Jari-jari arena ini tepat 1 dam—persis Lingkaran Satuan! Aktifkan perisai di sudut yang tepat!',
  },
  {
    kind: 'module',
    module: 'perisai',
    bg: '/assets/bg-s3-bos-halaman25.jpg',
    instruction: 'Selesaikan 10 gelombang Permainan Perisai Hologram pada Mode Misi.',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman28.jpg',
    speaker: 'MIKAEL',
    text: 'Semua serangan tertangkis! Sebelum menghadapi markas inti Kastolan, kita harus mengaktifkan BEAST MODE lewat kalibrasi Lingkaran Satuan!',
  },
  {
    kind: 'module',
    module: 'beast',
    bg: '/assets/bg-s3-bos-halaman28.jpg',
    instruction: 'Kalibrasikan 1 sudut Kuadran I (30°/45°/60°) dan sudut wajib 120° untuk mengaktifkan BEAST MODE.',
  },
];

export const SectorThreeStory: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<number>(() =>
    readStorageStep('trigoverse_s3_step', SECTOR3_STEPS.length)
  );
  const [completedModules, setCompletedModules] = useState<Record<string, boolean>>(() =>
    readStorageJson<Record<string, boolean>>('trigoverse_s3_completed', {})
  );
  const [displayedText, setDisplayedText] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    playBgm('/assets/bgm-exploration.mp3');
  }, []);

  useEffect(() => {
    writeStorageValue('trigoverse_s3_step', String(currentStep));
  }, [currentStep]);

  useEffect(() => {
    writeStorageValue('trigoverse_s3_completed', JSON.stringify(completedModules));
  }, [completedModules]);

  const step = SECTOR3_STEPS[currentStep] ?? SECTOR3_STEPS[0];

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (step.kind !== 'story' || step.pureImage || !step.text) {
      setDisplayedText('');
      setIsTyping(false);
      return;
    }
    const full = step.text;
    let idx = 0;
    setDisplayedText('');
    setIsTyping(true);

    const tick = () => {
      idx += 2;
      if (idx >= full.length) {
        setDisplayedText(full);
        setIsTyping(false);
      } else {
        setDisplayedText(full.slice(0, idx));
        timerRef.current = setTimeout(tick, 18);
      }
    };
    timerRef.current = setTimeout(tick, 18);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [currentStep, step]);

  const finishSector3 = () => {
    playSfx('victory');
    const saved = Number(localStorage.getItem('trigoverse_progress')) || 1;
    if (saved < 4) {
      localStorage.setItem('trigoverse_progress', '4');
    }
    navigate('/boss');
  };

  const handleAdvanceStory = () => {
    if (step.kind === 'story' && !step.pureImage && step.text && isTyping) {
      if (timerRef.current) clearTimeout(timerRef.current);
      setDisplayedText(step.text);
      setIsTyping(false);
      return;
    }
    playSfx('dialogue-next');
    if (currentStep + 1 < SECTOR3_STEPS.length) {
      setCurrentStep((s) => s + 1);
    } else {
      finishSector3();
    }
  };

  const markModuleDone = (key: S3ModuleKey) => {
    setCompletedModules((prev) => ({ ...prev, [key]: true }));
  };

  const isCurrentModuleDone = step.kind === 'module' ? Boolean(completedModules[step.module]) : false;

  return (
    <div className="w-full h-[100dvh] relative overflow-y-auto overflow-x-hidden bg-[#070E1C] text-[#FFFFFF] flex flex-col justify-between p-3 sm:p-5 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] select-none">
      <SpaceCyberStyles />
      {step.kind === 'module' ? (
        <SpaceBackground imageSrc={step.bg} />
      ) : !step.pureImage ? (
        <>
          <img
            src={step.bg}
            alt=""
            className="fixed inset-0 w-full h-full object-cover opacity-85 pointer-events-none transition-all duration-500 z-0"
          />
          <div className="fixed inset-0 bg-gradient-to-t from-[#070E1C] via-[#070E1C]/25 to-[#070E1C]/35 pointer-events-none z-0" />
        </>
      ) : null}

      <header className="relative z-10 shrink-0 flex items-center justify-between gap-2 border-b border-[#48DFFF]/30 pb-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => {
              playSfx('ui-click');
              navigate('/map');
            }}
            className="space-btn cursor-pointer px-3 py-1.5 bg-[#111D32]/95 border border-[#48DFFF]/50 text-[#48DFFF] hover:bg-[#48DFFF] hover:text-[#070E1C] text-xs font-ui font-bold flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">PETA SEKTOR</span>
          </button>
          <div className="truncate font-heading font-bold text-xs sm:text-sm text-[#FFFFFF] tracking-wider">
            SEKTOR 03 // JEBAKAN TRIGONOMETRI
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-tech text-xs text-[#7DD3FC] px-2 py-1 bg-[#091326]/90 border border-[#48DFFF]/35">
            {currentStep + 1}/{SECTOR3_STEPS.length}
          </span>
          {step.kind === 'module' && isCurrentModuleDone && (
            <button
              type="button"
              onClick={handleAdvanceStory}
              className="space-btn cursor-pointer px-3 py-1.5 bg-[#48DFFF] hover:bg-[#FFFFFF] text-[#070E1C] font-ui font-bold text-xs flex items-center gap-1"
            >
              <span>LANJUTKAN</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
          <AudioToggleButton />
        </div>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto w-full my-auto py-3">
        {step.kind === 'module' ? (
          <div className="space-y-3">
            <div className="bg-[#091326]/90 border border-[#48DFFF]/40 px-3.5 py-2 font-tech text-xs text-[#BAE6FD] flex items-center justify-between gap-2">
              <span>[INSTRUKSI]: {step.instruction}</span>
              {isCurrentModuleDone ? (
                <span className="text-[#34D399] font-bold shrink-0">SELESAI ✓</span>
              ) : (
                <span className="text-[#FDE68A] shrink-0 flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5" /> WAJIB DISELESAIKAN
                </span>
              )}
            </div>

            {step.module === 'radian' && (
              <AsalUsulRadianModule
                initialCompleted={Boolean(completedModules.radian)}
                onComplete={() => markModuleDone('radian')}
                onContinue={handleAdvanceStory}
              />
            )}
            {step.module === 'brankas' && (
              <BrankasRadianModule
                initialCompleted={Boolean(completedModules.brankas)}
                onComplete={() => markModuleDone('brankas')}
                onContinue={handleAdvanceStory}
              />
            )}
            {step.module === 'perisai' && (
              <PerisaiHologramModule
                initialCompleted={Boolean(completedModules.perisai)}
                onComplete={() => markModuleDone('perisai')}
                onContinue={handleAdvanceStory}
              />
            )}
            {step.module === 'beast' && (
              <BeastModeModule
                initialCompleted={Boolean(completedModules.beast)}
                onComplete={() => markModuleDone('beast')}
                onContinue={handleAdvanceStory}
              />
            )}
          </div>
        ) : step.pureImage ? (
          <div
            onClick={handleAdvanceStory}
            className="cursor-pointer flex flex-col items-center justify-between h-[78vh] gap-3"
          >
            <div className="flex-1 w-full min-h-0 flex items-center justify-center">
              <img
                src={step.bg}
                alt="Visualisasi Cerita Sektor 3"
                className="max-w-full max-h-full w-auto h-auto object-contain rounded border border-[#48DFFF]/45 shadow-[0_0_40px_rgba(72,223,255,0.25)]"
              />
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleAdvanceStory();
              }}
              className="space-btn shrink-0 cursor-pointer px-6 py-2.5 bg-[#48DFFF]/95 hover:bg-[#FFFFFF] text-[#070E1C] font-ui font-bold text-xs sm:text-sm tracking-wider flex items-center gap-2 shadow-[0_0_24px_rgba(72,223,255,0.45)]"
            >
              <span>LANJUTKAN</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="min-h-[62vh] flex flex-col justify-end">
            <div
              onClick={handleAdvanceStory}
              className="relative cursor-pointer bg-[#091326]/92 border border-[#48DFFF]/50 holo-shell p-4 sm:p-6 backdrop-blur-md shadow-[0_0_35px_rgba(7,14,28,0.9)]"
            >
              <HoloPanelFX accent="cyan" />
              <HudCorners color="cyan" size="sm" />
              <div className="relative z-10 flex items-center justify-between gap-2 mb-2">
                <span className="px-2.5 py-0.5 bg-[#48DFFF]/20 border border-[#48DFFF]/60 font-heading font-bold text-xs text-[#48DFFF] tracking-wider">
                  {step.speaker ?? 'NARASI'}
                </span>
                <span className="font-tech text-[10px] text-[#7DD3FC]">KLIK UNTUK LANJUT</span>
              </div>
              <p className="relative z-10 font-body text-sm sm:text-base lg:text-lg text-[#FFFFFF] leading-relaxed min-h-[3.2rem]">
                {displayedText}
              </p>
              <div className="relative z-10 flex justify-end mt-3">
                <span className="inline-flex items-center gap-1 text-xs font-ui font-bold text-[#48DFFF]">
                  <span>{currentStep + 1 >= SECTOR3_STEPS.length ? 'MENUJU PERTARUNGAN BOSS' : 'LANJUT'}</span>
                  <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

// ============================================================================
// PERTARUNGAN PUNCAK (/boss): SLIDE 145-206 / PDF HALAMAN 30-69
// ============================================================================

interface BossBattleChallenge {
  id: number;
  title: string;
  bg: string;
  prompt: string;
  formulaHint: string;
  actionLabel: string;
  options: {
    id: string;
    label: string;
    correct: boolean;
    feedback: string;
  }[];
  victoryText: string;
}

type BossStep =
  | {
      kind: 'scene';
      bg: string;
      speaker?: string;
      text?: string;
      pureImage?: boolean;
    }
  | {
      kind: 'battle';
      challenge: BossBattleChallenge;
    }
  | {
      kind: 'prison_button';
      bg: string;
    };

const BOSS_STEPS: BossStep[] = [
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman30.jpg',
    speaker: 'MIKAEL',
    text: 'Kita sudah tiba di ruang inti kilang Kastolan! Tidak ada jalan mundur lagi—saatnya mengambil alih kilang!',
  },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman31.jpg', pureImage: true },
  {
    kind: 'battle',
    challenge: {
      id: 1,
      title: 'PERTARUNGAN 1 // LOMPATAN PLATFORM MIKAEL',
      bg: '/assets/bg-s3-bos-halaman32sd33.jpg',
      prompt:
        'Mikael harus meluncur ke platform setinggi 8 m dengan jarak mendatar 8 m. Karena tan θ = 8/8 = 1 di Kuadran I, tentukan sudut peluncuran θ!',
      formulaHint: 'Gunakan tan θ = depan / samping = 8 / 8 = 1.',
      actionLabel: 'MELUNCUR',
      options: [
        { id: '30', label: '30°', correct: false, feedback: 'tan 30° = 1/3 √3 ≠ 1. Coba cek sudut saat tinggi dan jarak mendatar sama!' },
        { id: '45', label: '45°', correct: true, feedback: 'Tepat! tan 45° = 1 sehingga Mikael mendarat sempurna di platform!' },
        { id: '60', label: '60°', correct: false, feedback: 'tan 60° = √3 ≠ 1. Mikael akan melampaui target.' },
        { id: '90', label: '90°', correct: false, feedback: 'tan 90° tidak terdefinisi!' },
      ],
      victoryText: 'Mikael meluncur tepat 45° dan mendarat di platform!',
    },
  },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman34.jpg',
    speaker: 'MIKAEL',
    text: 'Berhasil mendarat! Awas—penembak Kastolan berada di bawah platform pada kuadran sudut negatif!',
  },
  {
    kind: 'battle',
    challenge: {
      id: 2,
      title: 'PERTARUNGAN 2 // TEMBAKAN SUDUT NEGATIF',
      bg: '/assets/bg-s3-bos-halaman35sd36.jpg',
      prompt:
        'Teroris berada di kedalaman y = −5 m dengan jarak miring r = 10 m (−90° < θ < 0°). Diketahui sin θ = −5/10 = −1/2. Tentukan sudut tembakan θ!',
      formulaHint: 'Perhatikan tanda negatif! Sudut berada di bawah garis mendatar (−90° < θ < 0°).',
      actionLabel: 'TEMBAK!',
      options: [
        {
          id: '30',
          label: '30°',
          correct: false,
          feedback: 'Oh tidak! Mikael menembak ke atas. Teroris itu tetap dapat menyerangnya. Awas!',
        },
        {
          id: '-30',
          label: '−30°',
          correct: true,
          feedback: 'Tepat sasaran! sin(−30°) = −1/2 mengarah tepat ke teroris di bawah!',
        },
        {
          id: '-45',
          label: '−45°',
          correct: false,
          feedback: 'sin(−45°) = −1/2 √2, bukan −1/2.',
        },
        {
          id: '-60',
          label: '−60°',
          correct: false,
          feedback: 'sin(−60°) = −1/2 √3, terlalu curam ke bawah.',
        },
      ],
      victoryText: 'Tembakan −30° melumpuhkan penjaga bawah!',
    },
  },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman37.jpg',
    speaker: 'KAELA',
    text: 'Awas, Mikael! Golem baja Kastolan muncul menghadang jalur utama!',
  },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman38.jpg', pureImage: true },
  {
    kind: 'battle',
    challenge: {
      id: 3,
      title: 'PERTARUNGAN 3 // TINJU ROKET GANDA',
      bg: '/assets/bg-s3-bos-halaman39sd41.jpg',
      prompt:
        'Untuk menghancurkan pelindung Golem pada 0° ≤ θ ≤ 180°, selesaikan persamaan: 1 − cos²θ = 3/4 (sehingga sin²θ = 3/4, sin θ = 1/2 √3). Pilih dua sudut peluncuran roket!',
      formulaHint: 'Identitas Pythagoras: 1 − cos²θ = sin²θ. Cari θ₁ dan θ₂ di Kuadran I & II.',
      actionLabel: 'LUNCURKAN TINJU ROKET GANDA',
      options: [
        { id: '30-150', label: 'θ₁ = 30° (π/6) & θ₂ = 150° (5π/6)', correct: false, feedback: 'Untuk 30° dan 150°, nilai sin θ = 1/2, bukan 1/2 √3.' },
        { id: '60-120', label: 'θ₁ = 60° (π/3) & θ₂ = 120° (2π/3)', correct: true, feedback: 'TELAK! sin 60° = sin 120° = 1/2 √3. Tinju roket ganda menghantam Golem!' },
        { id: '45-135', label: 'θ₁ = 45° (π/4) & θ₂ = 135° (3π/4)', correct: false, feedback: 'Untuk 45° dan 135°, nilai sin θ = 1/2 √2.' },
        { id: '60-300', label: 'θ₁ = 60° (π/3) & θ₂ = 300° (5π/3)', correct: false, feedback: '300° berada di luar rentang 0° ≤ θ ≤ 180° dan sin 300° bernilai negatif.' },
      ],
      victoryText: 'Tinju roket ganda di π/3 dan 2π/3 mengguncang pertahanan Golem!',
    },
  },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman42.jpg', pureImage: true },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman43.jpg', pureImage: true },
  {
    kind: 'battle',
    challenge: {
      id: 4,
      title: 'PERTARUNGAN 4 // LUNCURAN KABEL KAELA',
      bg: '/assets/bg-s3-bos-halaman44sd46.jpg',
      prompt:
        'Kaela bersiap meluncur menuruni kabel sepanjang 24 m dari menara setinggi 12 m. Hitung sudut kemiringan θ jika sin θ = 12/24 = 1/2!',
      formulaHint: 'sin θ = tinggi / panjang kabel = 12 / 24 = 1/2.',
      actionLabel: 'MELUNCUR',
      options: [
        { id: '30', label: '30°', correct: true, feedback: 'Tepat! sin 30° = 1/2. Kaela meluncur mulus melewati kabel!' },
        { id: '45', label: '45°', correct: false, feedback: 'sin 45° = 1/2 √2 ≠ 1/2.' },
        { id: '60', label: '60°', correct: false, feedback: 'sin 60° = 1/2 √3 ≠ 1/2.' },
        { id: '15', label: '15°', correct: false, feedback: 'sin 15° lebih kecil dari 1/2.' },
      ],
      victoryText: 'Kaela meluncur pada sudut 30° dengan presisi sempurna!',
    },
  },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman47.jpg', pureImage: true },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman48.jpg', pureImage: true },
  {
    kind: 'battle',
    challenge: {
      id: 5,
      title: 'PERTARUNGAN 5 // PANAH ENERGI KEMBAR KAELA',
      bg: '/assets/bg-s3-bos-halaman49sd51.jpg',
      prompt:
        'Pada rentang −90° < θ < 90°, selesaikan: sin θ / tan θ = 1/2 √2. Karena sin θ / tan θ = cos θ, tentukan dua sudut tembakan panah energi Kaela!',
      formulaHint: 'cos θ bernilai positif di Kuadran I (+θ) dan Kuadran IV (−θ).',
      actionLabel: 'LEPASKAN PANAH ENERGI',
      options: [
        { id: '30', label: 'θ₁ = +30° (+π/6) & θ₂ = −30° (−π/6)', correct: false, feedback: 'cos(±30°) = 1/2 √3, bukan 1/2 √2.' },
        { id: '45', label: 'θ₁ = +45° (+π/4) & θ₂ = −45° (−π/4)', correct: true, feedback: 'SEMPURNA! cos(+45°) = cos(−45°) = 1/2 √2. Panah kembar menembus barisan drone!' },
        { id: '60', label: 'θ₁ = +60° (+π/3) & θ₂ = −60° (−π/3)', correct: false, feedback: 'cos(±60°) = 1/2, bukan 1/2 √2.' },
        { id: '45-135', label: 'θ₁ = 45° (π/4) & θ₂ = 135° (3π/4)', correct: false, feedback: '135° berada di luar rentang −90° < θ < 90° dan cos 135° bernilai negatif.' },
      ],
      victoryText: 'Panah energi kembar +π/4 dan −π/4 menghancurkan pertahanan atas!',
    },
  },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman52.jpg',
    speaker: 'KAELA',
    text: 'Tinggal satu langkah lagi menuju inti pertahanan Golem dan Kastolan!',
  },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman53.jpg', pureImage: true },
  {
    kind: 'battle',
    challenge: {
      id: 6,
      title: 'PERTARUNGAN 6 // BIDIKAN DEPRESI KE GOLEM',
      bg: '/assets/bg-s3-bos-halaman54sd55.jpg',
      prompt:
        'Kaela membidik Golem dari ketinggian 3√3 m dengan sudut depresi 60°. Diketahui sin 60° = 1/2 √3 = (3√3) / r. Berapakah jarak lintasan panah (r)?',
      formulaHint: '1/2 √3 = (3√3) / r  ⇒  r = (3√3) / (1/2 √3).',
      actionLabel: 'LEPASKAN PANAH',
      options: [
        { id: '3', label: 'r = 3 m', correct: false, feedback: 'Coba hitung ulang: (3√3) dibagi (1/2 √3) bukan 3.' },
        { id: '6', label: 'r = 6 m', correct: true, feedback: 'TEPAT! r = 6 m. Panah Kaela meluncur tepat ke inti energi Golem!' },
        { id: '9', label: 'r = 9 m', correct: false, feedback: 'Terlalu jauh! √3 saling meniadakan saat dibagi.' },
        { id: '12', label: 'r = 12 m', correct: false, feedback: 'r = 12 m terlalu besar untuk sin 60° = (3√3)/r.' },
      ],
      victoryText: 'Panah menempuh jarak 6 m dan menghancurkan perisai Golem!',
    },
  },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman56.jpg', pureImage: true },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman57.jpg',
    speaker: 'KAELA',
    text: 'Saatnya serangan penutup! Pedang energiku siap menebas inti sistem Kastolan!',
  },
  {
    kind: 'battle',
    challenge: {
      id: 7,
      title: 'PERTARUNGAN 7 // TEBASAN PAMUNGKAS KAELA',
      bg: '/assets/bg-s3-bos-halaman58sd59.jpg',
      prompt:
        'Pada 0° ≤ θ ≤ 180°, selesaikan 2 sin θ − 1 = 0 (sin θ = 1/2). Tentukan sudut awal θ₁, sudut akhir θ₂, dan lebar sapuan tebasan Δθ = θ₂ − θ₁!',
      formulaHint: 'sin θ = 1/2 memberi θ₁ = 30° (π/6) dan θ₂ = 180° − 30° = 150° (5π/6).',
      actionLabel: 'TEBAS SEKARANG',
      options: [
        {
          id: 'ok',
          label: 'θ₁ = π/6 (30°), θ₂ = 5π/6 (150°), Δθ = 2π/3 (120°)',
          correct: true,
          feedback: 'TEBASAN SEMPURNA! Selisih 5π/6 − π/6 = 4π/6 = 2π/3 meruntuhkan sistem utama Kastolan!',
        },
        {
          id: 'w1',
          label: 'θ₁ = π/3 (60°), θ₂ = 2π/3 (120°), Δθ = π/3 (60°)',
          correct: false,
          feedback: 'Untuk 60° dan 120°, sin θ = 1/2 √3, sehingga 2 sin θ − 1 ≠ 0.',
        },
        {
          id: 'w2',
          label: 'θ₁ = π/6 (30°), θ₂ = 7π/6 (210°), Δθ = π (180°)',
          correct: false,
          feedback: '210° berada di luar rentang 0° ≤ θ ≤ 180° dan sin 210° = −1/2.',
        },
        {
          id: 'w3',
          label: 'θ₁ = π/4 (45°), θ₂ = 3π/4 (135°), Δθ = π/2 (90°)',
          correct: false,
          feedback: 'sin 45° = 1/2 √2, bukan 1/2.',
        },
      ],
      victoryText: 'Sistem tempur Kastolan hancur berkeping-keping!',
    },
  },
  // EPILOG (Halaman 60-69)
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman60.jpg',
    speaker: 'MIKAEL',
    text: 'Kastolan sudah terpojok! Tinggal satu langkah untuk mengunci mereka selamanya!',
  },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman61.jpg', pureImage: true },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman62.jpg', pureImage: true },
  { kind: 'prison_button', bg: '/assets/bg-s3-bos-halaman63.jpg' },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman64.jpg', pureImage: true },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman65.jpg',
    speaker: 'KAELA',
    text: 'Sangkar energi aktif! Kastolan dan pasukannya kini terkunci sepenuhnya!',
  },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman66.jpg', pureImage: true },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman67.jpg',
    speaker: 'MIKAEL',
    text: 'Pasokan energi kilang Trigoverse kembali stabil. Dunia terselamatkan berkat trigonometri!',
  },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman68.jpg', pureImage: true },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman69.jpg',
    speaker: 'KAELA & MIKAEL',
    text: 'MISI SELESAI! Terima kasih telah berjuang bersama kami menaklukkan Trigoverse!',
  },
];

export const BossStage: React.FC = () => {
  const navigate = useNavigate();
  const [stepIdx, setStepIdx] = useState<number>(() =>
    readStorageStep('trigoverse_boss_step', BOSS_STEPS.length)
  );
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [battleSolved, setBattleSolved] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [prisonActivated, setPrisonActivated] = useState<boolean>(false);

  useEffect(() => {
    playBgm('/assets/bgm-exploration.mp3');
  }, []);

  useEffect(() => {
    writeStorageValue('trigoverse_boss_step', String(stepIdx));
  }, [stepIdx]);

  const current = BOSS_STEPS[stepIdx] ?? BOSS_STEPS[0];
  const currentBg = current.kind === 'battle' ? current.challenge.bg : current.bg;

  const completedBattles = BOSS_STEPS.slice(0, stepIdx + (battleSolved ? 1 : 0)).filter(
    (s) => s.kind === 'battle'
  ).length;
  const totalBattles = 7;
  const bossHp = Math.max(0, Math.round(((totalBattles - completedBattles) / totalBattles) * 100));

  const goNext = () => {
    playSfx('dialogue-next');
    setSelectedOpt(null);
    setBattleSolved(false);
    setFeedback(null);
    if (stepIdx + 1 < BOSS_STEPS.length) {
      setStepIdx((i) => i + 1);
    } else {
      playSfx('victory');
      localStorage.setItem('trigoverse_progress', '5');
      localStorage.removeItem('trigoverse_boss_step');
      navigate('/quotes');
    }
  };

  const handleBattleAttack = () => {
    if (current.kind !== 'battle' || !selectedOpt) return;
    const opt = current.challenge.options.find((o) => o.id === selectedOpt);
    if (!opt) return;
    if (opt.correct) {
      playSfx('boss-hit');
      setBattleSolved(true);
      setFeedback({ ok: true, msg: opt.feedback });
    } else {
      playSfx('error');
      setFeedback({ ok: false, msg: opt.feedback });
    }
  };

  return (
    <div className="w-full h-[100dvh] relative overflow-y-auto overflow-x-hidden bg-[#070E1C] text-[#FFFFFF] flex flex-col justify-between p-3 sm:p-5 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] select-none">
      <SpaceCyberStyles />
      {!(current.kind === 'scene' && current.pureImage) && (
        <>
          <img
            src={currentBg}
            alt=""
            className="fixed inset-0 w-full h-full object-cover opacity-80 pointer-events-none transition-all duration-500 z-0"
          />
          <div className="fixed inset-0 bg-gradient-to-t from-[#070E1C]/95 via-[#070E1C]/35 to-[#070E1C]/40 pointer-events-none z-0" />
        </>
      )}

      <header className="relative z-10 shrink-0 flex items-center justify-between gap-2 border-b border-[#D946EF]/40 pb-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => {
              playSfx('ui-click');
              navigate('/map');
            }}
            className="space-btn shrink-0 cursor-pointer px-3 py-1.5 bg-[#111D32] border border-[#D946EF]/55 hover:border-[#48DFFF] text-[#FFFFFF] flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-xs font-ui font-semibold hidden sm:inline">PETA SEKTOR</span>
          </button>
          <ShieldAlert className="w-5 h-5 text-[#D946EF] animate-pulse shrink-0" />
          <h1 className="font-heading font-bold text-xs sm:text-base text-[#FFFFFF] truncate">
            AMBIL ALIH KILANG! // PERTARUNGAN FINAL
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 bg-[#091326]/90 border border-[#D946EF]/45">
            <span className="font-tech text-[10px] text-[#F5D0FE]">KASTOLAN HP</span>
            <div className="w-20 h-2 bg-[#070E1C] rounded-full overflow-hidden border border-[#D946EF]/40">
              <div
                style={{ width: `${bossHp}%` }}
                className="h-full bg-gradient-to-r from-[#D946EF] to-[#48DFFF] transition-all duration-500"
              />
            </div>
            <span className="font-tech text-[10px] text-[#FFFFFF]">{bossHp}%</span>
          </div>
          <AudioToggleButton />
        </div>
      </header>

      <main className="relative z-10 max-w-4xl mx-auto w-full my-auto py-3">
        {current.kind === 'battle' ? (
          <div className="relative bg-[#091326]/94 border border-[#D946EF]/55 holo-shell p-4 sm:p-6 backdrop-blur-md shadow-[0_0_40px_rgba(7,14,28,0.9)] overflow-hidden">
            <HoloPanelFX accent="magenta" />
            <HudCorners color="magenta" size="md" />

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#D946EF]/30 pb-2.5 mb-4">
              <div className="flex items-center gap-2">
                <Swords className="w-5 h-5 text-[#D946EF]" />
                <h2 className="font-heading font-bold text-sm sm:text-lg text-[#F5D0FE]">
                  {current.challenge.title}
                </h2>
              </div>
              <span className="font-tech text-xs text-[#48DFFF]">
                TAHAP {current.challenge.id} / {totalBattles}
              </span>
            </div>

            <p className="relative z-10 font-body text-sm sm:text-base text-[#FFFFFF] leading-relaxed mb-3">
              <MathText text={current.challenge.prompt} />
            </p>

            <div className="relative z-10 mb-4 px-3 py-2 bg-[#070E1C]/90 border border-[#48DFFF]/35 font-tech text-xs text-[#7DD3FC]">
              PETUNJUK: {current.challenge.formulaHint}
            </div>

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
              {current.challenge.options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  disabled={battleSolved}
                  onClick={() => {
                    playSfx('ui-click');
                    setSelectedOpt(opt.id);
                    setFeedback(null);
                  }}
                  className={`space-btn cursor-pointer p-3 border text-left text-xs sm:text-sm font-body font-medium ${
                    selectedOpt === opt.id
                      ? 'border-[#48DFFF] bg-[#3978F6]/35 text-[#FFFFFF]'
                      : 'border-[#48DFFF]/30 bg-[#070F1F] text-[#E2E8F0] hover:text-[#FFFFFF]'
                  }`}
                >
                  <MathText text={opt.label} />
                </button>
              ))}
            </div>

            {feedback && (
              <div
                className={`relative z-10 p-3 holo-card text-xs sm:text-sm font-body mb-4 border flex items-start gap-2 ${
                  feedback.ok
                    ? 'bg-[#10B981]/20 border-[#10B981]/60 text-[#A7F3D0]'
                    : 'bg-[#2D0D1A] border-[#FF2D55] text-[#FFFFFF]'
                }`}
              >
                <HelpCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#FDE68A]" />
                <span>{feedback.msg}</span>
              </div>
            )}

            <div className="relative z-10">
              {!battleSolved ? (
                <button
                  type="button"
                  disabled={!selectedOpt}
                  onClick={handleBattleAttack}
                  className="space-btn cursor-pointer disabled:opacity-45 w-full py-3 bg-[#D946EF] hover:bg-[#48DFFF] text-[#FFFFFF] hover:text-[#070E1C] font-ui font-bold text-xs sm:text-sm tracking-wider flex items-center justify-center gap-2"
                >
                  <Zap className="w-4 h-4" />
                  <span>{current.challenge.actionLabel}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={goNext}
                  className="space-btn cursor-pointer w-full py-3 bg-[#10B981] hover:bg-[#34D399] text-[#070E1C] font-ui font-bold text-xs sm:text-sm tracking-wider flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{current.challenge.victoryText} — LANJUTKAN</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ) : current.kind === 'prison_button' ? (
          <div className="min-h-[60vh] flex flex-col items-center justify-end gap-4 pb-6">
            <div className="bg-[#091326]/92 border border-[#48DFFF]/60 holo-shell p-5 text-center max-w-md w-full shadow-[0_0_40px_rgba(72,223,255,0.35)]">
              <div className="font-tech text-xs text-[#7DD3FC] mb-2">
                [SISTEM PENJARA ENERGI KASTOLAN]
              </div>
              <p className="font-body text-sm text-[#E2E8F0] mb-4">
                {prisonActivated
                  ? 'Penjara energi biru aktif! Kastolan berhasil dikunci!'
                  : 'Tekan tombol biru di bawah untuk mengaktifkan sangkar energi!'}
              </p>
              {!prisonActivated ? (
                <button
                  type="button"
                  onClick={() => {
                    playSfx('target-locked');
                    setPrisonActivated(true);
                  }}
                  className="space-btn cursor-pointer w-full py-4 bg-[#3978F6] hover:bg-[#48DFFF] text-[#FFFFFF] hover:text-[#070E1C] font-heading font-extrabold text-sm sm:text-base tracking-widest flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(57,120,246,0.75)]"
                >
                  <Power className="w-5 h-5" />
                  <span>ACTIVATE</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={goNext}
                  className="space-btn cursor-pointer w-full py-3.5 bg-[#10B981] hover:bg-[#34D399] text-[#070E1C] font-ui font-bold text-sm tracking-wider flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>LANJUTKAN EPILOG</span>
                </button>
              )}
            </div>
          </div>
        ) : current.pureImage ? (
          <div
            onClick={goNext}
            className="cursor-pointer h-[78vh] flex flex-col items-center justify-between gap-3"
          >
            <div className="flex-1 w-full min-h-0 flex items-center justify-center">
              <img
                src={current.bg}
                alt="Visualisasi Pertarungan Boss"
                className="max-w-full max-h-full w-auto h-auto object-contain rounded border border-[#D946EF]/45 shadow-[0_0_40px_rgba(217,70,239,0.25)]"
              />
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              className="space-btn shrink-0 cursor-pointer px-6 py-2.5 bg-[#48DFFF]/95 hover:bg-[#FFFFFF] text-[#070E1C] font-ui font-bold text-xs sm:text-sm tracking-wider flex items-center gap-2 shadow-[0_0_24px_rgba(72,223,255,0.45)]"
            >
              <span>{stepIdx + 1 >= BOSS_STEPS.length ? 'LIHAT KESIMPULAN' : 'LANJUTKAN'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="min-h-[62vh] flex flex-col justify-end">
            <div
              onClick={goNext}
              className="relative cursor-pointer bg-[#091326]/92 border border-[#D946EF]/50 holo-shell p-4 sm:p-6 backdrop-blur-md shadow-[0_0_35px_rgba(7,14,28,0.9)]"
            >
              <HoloPanelFX accent="magenta" />
              <HudCorners color="magenta" size="sm" />
              <div className="relative z-10 flex items-center justify-between mb-2">
                <span className="px-2.5 py-0.5 bg-[#D946EF]/20 border border-[#D946EF]/60 font-heading font-bold text-xs text-[#F5D0FE]">
                  {current.speaker ?? 'NARASI'}
                </span>
                <span className="font-tech text-[10px] text-[#7DD3FC]">KLIK UNTUK LANJUT</span>
              </div>
              <p className="relative z-10 font-body text-sm sm:text-base lg:text-lg text-[#FFFFFF] leading-relaxed">
                {current.text}
              </p>
              <div className="relative z-10 flex justify-end mt-3">
                <span className="inline-flex items-center gap-1 text-xs font-ui font-bold text-[#48DFFF]">
                  <span>{stepIdx + 1 >= BOSS_STEPS.length ? 'LIHAT KESIMPULAN' : 'LANJUT'}</span>
                  <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
