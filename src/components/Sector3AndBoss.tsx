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
  SpaceBackground,
  SpaceCyberStyles,
  clearStorageKeys,
  readStorageJson,
  readStorageStep,
  writeStorageValue,
} from './DummyScreens';
import {
  AsalUsulRadianModule,
  BeastModeModule,
  BrankasRadianModule,
  EquationText,
  PerisaiHologramModule,
} from './Sector3Modules';

export const SECTOR3_STORAGE_KEYS = ['trigoverse_s3_step', 'trigoverse_s3_completed'] as const;
export const BOSS_STORAGE_KEYS = ['trigoverse_boss_step'] as const;

// Helper agar efek mesin tik melompati blok persamaan \frac{...}{...} atau \sqrt{...} secara utuh
function findBraceEnd(str: string, openIdx: number): number {
  let depth = 0;
  for (let i = openIdx; i < str.length; i++) {
    if (str[i] === '{') depth += 1;
    else if (str[i] === '}') {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return str.length - 1;
}

function advanceTypingIndex(text: string, idx: number): number {
  if (text.startsWith('\\frac{', idx)) {
    const firstClose = findBraceEnd(text, idx + 5);
    if (text[firstClose + 1] === '{') {
      return findBraceEnd(text, firstClose + 1) + 1;
    }
  }
  if (text.startsWith('\\sqrt{', idx)) {
    return findBraceEnd(text, idx + 5) + 1;
  }
  if (text.startsWith('^{', idx) || text.startsWith('_{', idx)) {
    return findBraceEnd(text, idx + 1) + 1;
  }
  return Math.min(text.length, idx + 2);
}

type SpeakerName =
  | 'MIKAEL'
  | 'KAELA'
  | 'NARASI'
  | 'SISTEM'
  | 'PROF. SEAN'
  | 'JENDERAL'
  | 'KAELA & MIKAEL';

function getSpeakerBadge(speaker: SpeakerName = 'NARASI') {
  if (speaker === 'MIKAEL') {
    return {
      pill: 'bg-[#082F49] border-[#22D3EE] text-[#67E8F9]',
      border: 'border-[#22D3EE]/70',
      avatar: '/assets/mikael-terbang.png',
      side: 'left' as const,
      corner: 'cyan' as const,
      fx: 'cyan' as const,
    };
  }
  if (speaker === 'KAELA') {
    return {
      pill: 'bg-[#3B0764] border-[#E879F9] text-[#F5D0FE]',
      border: 'border-[#E879F9]/70',
      avatar: '/assets/kaela-terbang.png',
      side: 'right' as const,
      corner: 'magenta' as const,
      fx: 'magenta' as const,
    };
  }
  if (speaker === 'SISTEM') {
    return {
      pill: 'bg-[#7F1D1D] border-[#FB7185] text-[#FECACA]',
      border: 'border-[#FB7185]/75',
      avatar: null,
      side: 'none' as const,
      corner: 'red' as const,
      fx: 'red' as const,
    };
  }
  if (speaker === 'PROF. SEAN' || speaker === 'JENDERAL') {
    return {
      pill: 'bg-[#064E3B] border-[#34D399] text-[#A7F3D0]',
      border: 'border-[#34D399]/75',
      avatar: null,
      side: 'none' as const,
      corner: 'emerald' as const,
      fx: 'emerald' as const,
    };
  }
  return {
    pill: 'bg-[#1E293B] border-[#38BDF8] text-[#E0F2FE]',
    border: 'border-[#38BDF8]/65',
    avatar: null,
    side: 'none' as const,
    corner: 'cyan' as const,
    fx: 'cyan' as const,
  };
}

// ============================================================================
// SEKTOR 3 (/story/3) — SLIDE 91-144 / PDF HALAMAN 1-29
// ============================================================================

type S3ModuleKey = 'radian' | 'brankas' | 'perisai' | 'beast';

type S3Step =
  | {
      kind: 'story';
      bg: string;
      speaker?: SpeakerName;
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
    text: 'Kel, menurut buku kuno itu, di mana letak ruang kontrol utamanya?',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman1.jpg',
    speaker: 'MIKAEL',
    text: 'Ruang kontrol utama ada di ujung lorong ini, El. Ada pintu dengan kunci khusus yang dibuat untuk melindunginya. Kita harus bergegas sebelum para teroris menyadari kehadiran kita.',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman2.jpg',
    speaker: 'NARASI',
    text: 'Udara dingin menusuk dan suasana lorong terasa sangat tegang. Tanpa mereka sadari, para teroris telah mengetahui penyusupan mereka dan menyiapkan jebakan khusus di depan sana.',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman3.jpg',
    speaker: 'MIKAEL',
    text: 'Ini pintu menuju ruang kontrol, El! Kombinasi kuncinya adalah 180°, 200°, 20°, 80°, 100°, dan 60°. Tapi di roda pintu ini tertulis π rad, 2π rad, \\frac{1}{2}π rad, dan \\frac{2}{3}π rad. Apa hubungannya dengan derajat?',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman3.jpg',
    speaker: 'KAELA',
    text: 'Biar kamu paham hubungan antara nilai π radian dan sudut derajat, perhatikan simulasi holografik di layarku ini, Kel.',
  },
  {
    kind: 'module',
    module: 'radian',
    bg: '/assets/bg-s3-bos-halaman3.jpg',
    instruction: 'Selesaikan 6 langkah simulasi Asal-Usul Nilai Radian untuk memahami rumus konversi sudut.',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman10.jpg',
    speaker: 'MIKAEL',
    text: 'Aha! Berarti setengah putaran (180°) tepat sama dengan π radian, dan kita tinggal mengalikan pecahannya dengan 180°. Mudah ternyata!',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman11.jpg',
    speaker: 'KAELA',
    text: 'Sekarang bagaimana cara mengubah sudut derajat menjadi radian? Gunakan rumus: sudut × \\frac{\\pi}{180^{\\circ}}. Contohnya: 30^{\\circ} × \\frac{\\pi}{180^{\\circ}} = \\frac{1}{6}π radian!',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman12.jpg',
    speaker: 'SISTEM',
    text: 'PERINGATAN! ALARM LORONG MENYALA MERAH! ROBOT PENJAGA CINDAKU MENDETEKSI PENYUSUP DI SEKTOR B!',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman13.jpg',
    speaker: 'KAELA',
    text: 'Ayo Kel, cepat buka pintunya! Robot Cindaku bermata merah itu mulai berjalan mendekati kita!',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman14.jpg',
    speaker: 'MIKAEL',
    text: 'Aku tidak bisa berpikir kalau terdesak begini, El! Kamu pecahkan kombinasi pintunya—biar aku yang menghadang Robot Cindaku dengan tongkat energiku!',
  },
  { kind: 'story', bg: '/assets/bg-s3-bos-halaman15.jpg', pureImage: true },
  { kind: 'story', bg: '/assets/bg-s3-bos-halaman16.jpg', pureImage: true },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman17.jpg',
    speaker: 'MIKAEL',
    text: 'Kena pukulanku! Kaela, cepat buka pintunya sebelum Robot Cindaku bangkit lagi!',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman18.jpg',
    speaker: 'KAELA',
    text: 'Baik, Mikael! Aku akan menyamakan seluruh 6 kombinasi derajat pada roda Brankas Radian ini sekarang juga!',
  },
  {
    kind: 'module',
    module: 'brankas',
    bg: '/assets/bg-s3-bos-halaman18.jpg',
    instruction: 'Putar dial Brankas Radian dan cocokkan semua 6 kode kombinasi: 180°, 200°, 20°, 80°, 100°, 60°.',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman20.jpg',
    speaker: 'KAELA',
    text: 'Kel, pintunya sudah terbuka! Ayo segera masuk ke dalam sebelum terlambat!',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman21.jpg',
    speaker: 'NARASI',
    text: 'Mikael melesat dengan pendorong kakinya melewati pintu baja! Kaela menutup panel tepat waktu—BRAK! Robot Cindaku tertahan di luar lorong.',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman22.jpg',
    speaker: 'KAELA',
    text: 'Mikael, kamu baik-baik saja? Robot tadi benar-benar kuat.',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman22.jpg',
    speaker: 'MIKAEL',
    text: 'Untung kamu berhasil membuka pintu dengan cepat, El. Ayo bersiap menuju Ruang Kontrol Utama—para teroris pasti sudah menunggu.',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman23.jpg',
    speaker: 'MIKAEL',
    text: 'Itu dinding kaca Ruang Kontrol Utama! Kita hampir sampai, El!',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman24.jpg',
    speaker: 'SISTEM',
    text: 'JEBAKAN AKTIF! LANTAI ARENA TERANGKAT SECARA HIDROLIK! KELILING PLATFORM TERKUNCI!',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman25.jpg',
    speaker: 'KAELA',
    text: 'Menara senjata membidik dari segala arah! Radar memetakan platform lingkaran ini memiliki jari-jari tepat r = 1 dam—persis Lingkaran Satuan! Arahkan perisai pada koordinat (cos θ, sin θ) dari sudut 60°!',
  },
  {
    kind: 'module',
    module: 'perisai',
    bg: '/assets/bg-s3-bos-halaman25.jpg',
    instruction: 'Selesaikan semua 10 gelombang Permainan Perisai Hologram pada Mode Misi.',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman28.jpg',
    speaker: 'KAELA',
    text: 'Gawat, Kel! Menara senjata berganti menjadi peluncur roket! Perisaiku tak cukup menahan semuanya!',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman28.jpg',
    speaker: 'MIKAEL',
    text: 'Kamu bawa tongkat energiku, El! Tongkat itu bisa berubah menjadi senjata apa pun. Aku akan mengaktifkan mode rahasia BEAST MODE lewat kalibrasi Lingkaran Satuan untuk menembus kaca kontrol!',
  },
  {
    kind: 'module',
    module: 'beast',
    bg: '/assets/bg-s3-bos-halaman28.jpg',
    instruction: 'Kalibrasikan 1 sudut Kuadran I (30°, 45°, atau 60°) dan sudut wajib 120° untuk menyalakan BEAST MODE.',
  },
  {
    kind: 'story',
    bg: '/assets/bg-s3-bos-halaman28.jpg',
    speaker: 'MIKAEL',
    text: 'BEAST MODE aktif penuh! Sektor 03 tuntas! Ayo kembali ke Peta Sektor untuk menyerbu Ruang Kontrol Utama di tahap Ambil Alih Kilang!',
  },
];

export const SectorThreeStory: React.FC = () => {
  const navigate = useNavigate();
  // Mulai dari awal (step 0); jika ada progres sebelumnya, sediakan tombol LANJUTKAN
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [resumeStep, setResumeStep] = useState<number>(() =>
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
    if (currentStep > 0) {
      const nextBest = Math.max(currentStep, resumeStep);
      writeStorageValue('trigoverse_s3_step', String(nextBest));
      if (nextBest > resumeStep) setResumeStep(nextBest);
    }
  }, [currentStep, resumeStep]);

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
      idx = advanceTypingIndex(full, idx);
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
    playSfx('ui-click');
    const saved = Number(localStorage.getItem('trigoverse_progress')) || 1;
    if (saved < 4) {
      localStorage.setItem('trigoverse_progress', '4');
    }
    clearStorageKeys(SECTOR3_STORAGE_KEYS);
    navigate('/map');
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
  const badge = step.kind === 'story' ? getSpeakerBadge(step.speaker) : null;

  return (
    <div className="w-full h-[100dvh] relative overflow-y-auto overflow-x-hidden bg-[#040914] text-[#FFFFFF] flex flex-col justify-between p-3 sm:p-5 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] select-none">
      <SpaceCyberStyles />
      {step.kind === 'module' ? (
        <SpaceBackground imageSrc={step.bg} />
      ) : !step.pureImage ? (
        <>
          <img
            src={step.bg}
            alt=""
            className="fixed inset-0 w-full h-full object-cover opacity-90 pointer-events-none transition-all duration-500 z-0"
          />
          <div className="fixed inset-0 bg-gradient-to-t from-[#040914]/95 via-[#040914]/20 to-[#040914]/45 pointer-events-none z-0" />
        </>
      ) : null}

      <header className="relative z-20 shrink-0 flex flex-wrap items-center justify-between gap-2 border-b border-[#22D3EE]/35 pb-2.5 bg-[#040914]/75 backdrop-blur-md px-3 py-2 rounded-sm">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => {
              playSfx('ui-click');
              navigate('/map');
            }}
            className="space-btn cursor-pointer px-3 py-1.5 bg-[#0B1730] border border-[#22D3EE]/60 text-[#67E8F9] hover:bg-[#22D3EE] hover:text-[#040914] text-xs font-ui font-bold flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">PETA SEKTOR</span>
          </button>
          <div className="truncate font-heading font-bold text-xs sm:text-sm text-[#FFFFFF] tracking-wider">
            SEKTOR 03 // JEBAKAN TRIGONOMETRI
          </div>
        </div>

        <div className="flex items-center gap-2">
          {resumeStep > currentStep && (
            <button
              type="button"
              onClick={() => {
                playSfx('ui-click');
                setCurrentStep(resumeStep);
              }}
              className="space-btn cursor-pointer px-3 py-1.5 bg-[#D946EF] hover:bg-[#E879F9] text-[#FFFFFF] border border-[#FFFFFF]/60 font-ui font-bold text-xs flex items-center gap-1 shadow-[0_0_16px_rgba(217,70,239,0.5)]"
            >
              <span>LANJUTKAN ({resumeStep + 1}/{SECTOR3_STEPS.length})</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
          <span className="font-tech text-xs text-[#E0F2FE] px-2.5 py-1 bg-[#081224] border border-[#22D3EE]/45">
            {currentStep + 1}/{SECTOR3_STEPS.length}
          </span>
          {step.kind === 'module' && isCurrentModuleDone && (
            <button
              type="button"
              onClick={handleAdvanceStory}
              className="space-btn cursor-pointer px-3 py-1.5 bg-[#10B981] hover:bg-[#34D399] text-[#040914] font-ui font-bold text-xs flex items-center gap-1"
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
            <div className="bg-[#050B17]/96 border border-[#22D3EE]/55 px-4 py-2.5 font-tech text-xs text-[#FFFFFF] flex flex-wrap items-center justify-between gap-2 shadow-lg">
              <span>
                <strong className="text-[#67E8F9]">[INSTRUKSI]:</strong> {step.instruction}
              </span>
              {isCurrentModuleDone ? (
                <span className="text-[#34D399] font-bold shrink-0">SELESAI ✓</span>
              ) : (
                <span className="text-[#FDE68A] font-bold shrink-0 flex items-center gap-1">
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
                alt="Adegan Cerita Sektor 3"
                className="max-w-full max-h-full w-auto h-auto object-contain rounded border-2 border-[#22D3EE]/60 shadow-[0_0_40px_rgba(34,211,238,0.28)]"
              />
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleAdvanceStory();
              }}
              className="space-btn shrink-0 cursor-pointer px-6 py-2.5 bg-[#22D3EE] hover:bg-[#FFFFFF] text-[#040914] font-ui font-bold text-xs sm:text-sm tracking-wider flex items-center gap-2 shadow-[0_0_24px_rgba(34,211,238,0.5)]"
            >
              <span>LANJUTKAN</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="min-h-[64vh] flex flex-col justify-end">
            <div className="flex items-end gap-3 lg:gap-4 w-full">
              {badge?.side === 'left' && badge.avatar && (
                <img
                  src={badge.avatar}
                  alt={step.speaker}
                  className="hidden sm:block w-24 h-24 lg:w-28 lg:h-28 holo-card border-2 border-[#22D3EE] bg-[#040914] object-cover object-top shadow-[0_0_24px_rgba(34,211,238,0.4)] shrink-0"
                />
              )}

              <div
                onClick={handleAdvanceStory}
                className={`relative flex-1 cursor-pointer bg-[#050B17]/95 border ${badge?.border ?? 'border-[#22D3EE]/65'} holo-shell p-4 sm:p-6 backdrop-blur-md shadow-[0_12px_40px_rgba(4,9,20,0.95)]`}
              >
                <HoloPanelFX accent={badge?.fx ?? 'cyan'} />
                <HudCorners color={badge?.corner ?? 'cyan'} size="sm" />
                <div className="relative z-10 flex items-center justify-between gap-2 mb-2.5 border-b border-white/15 pb-2">
                  <span className={`px-3 py-0.5 border font-heading font-bold text-xs tracking-wider ${badge?.pill}`}>
                    {step.speaker ?? 'NARASI'}
                  </span>
                  <span className="font-tech text-[11px] text-[#E0F2FE]">
                    {isTyping ? 'KLIK UNTUK PERCEPAT' : 'KLIK UNTUK LANJUT'}
                  </span>
                </div>
                <div className="relative z-10 font-body text-sm sm:text-base lg:text-lg text-[#FFFFFF] leading-relaxed min-h-[3.4rem]">
                  <EquationText text={displayedText} />
                </div>
                <div className="relative z-10 flex justify-end mt-3">
                  <span className="inline-flex items-center gap-1 text-xs font-ui font-bold text-[#67E8F9]">
                    <span>{currentStep + 1 >= SECTOR3_STEPS.length ? 'SELESAIKAN SEKTOR & KEMBALI KE PETA' : 'LANJUT'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>

              {badge?.side === 'right' && badge.avatar && (
                <img
                  src={badge.avatar}
                  alt={step.speaker}
                  className="hidden sm:block w-24 h-24 lg:w-28 lg:h-28 holo-card border-2 border-[#E879F9] bg-[#040914] object-cover object-top shadow-[0_0_24px_rgba(232,121,249,0.4)] shrink-0"
                />
              )}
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
  dataSummary: string[];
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
      speaker?: SpeakerName;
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
    text: 'Kaela, kamu turun ke bawah. Halangi robot-robot yang mendekati Ruang Kontrol Utama—aku akan mendobrak masuk dari depan!',
  },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman30.jpg',
    speaker: 'KAELA',
    text: 'Baik, Kel. Hati-hati—para teroris di dalam pasti tidak akan meremehkan kita!',
  },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman31.jpg', pureImage: true },
  {
    kind: 'battle',
    challenge: {
      id: 1,
      title: 'PERTARUNGAN 1 // LOMPATAN PLATFORM MIKAEL',
      bg: '/assets/bg-s3-bos-halaman32sd33.jpg',
      prompt:
        'Mikael bersiap melesat menuju dinding kaca Ruang Kontrol Utama pada jarak mendatar 8 m dan beda ketinggian 8 m. Tentukan rasio yang tepat serta sudut elevasi (θ) peluncuran Mikael!',
      dataSummary: [
        'Beda ketinggian (Depan) = 8 m',
        'Jarak mendatar (Samping) = 8 m',
        '\\tan\\theta = \\frac{\\text{Depan}}{\\text{Samping}} = \\frac{8}{8} = 1',
      ],
      formulaHint: 'Gunakan \\tan\\theta = \\frac{8}{8} = 1 di Kuadran I.',
      actionLabel: 'MELUNCUR',
      options: [
        { id: '30', label: '\\tan\\theta = 1 \\Rightarrow \\theta = 30^{\\circ}', correct: false, feedback: 'Belum tepat! Nilai \\tan 30^{\\circ} = \\frac{1}{3}\\sqrt{3} ≠ 1.' },
        { id: '45', label: '\\tan\\theta = \\frac{8}{8} = 1 \\Rightarrow \\theta = 45^{\\circ}', correct: true, feedback: 'TEPAT! \\tan 45^{\\circ} = 1 sehingga Mikael melesat tepat mengenai pusat kaca!' },
        { id: '60', label: '\\tan\\theta = 1 \\Rightarrow \\theta = 60^{\\circ}', correct: false, feedback: 'Belum tepat! Nilai \\tan 60^{\\circ} = \\sqrt{3} ≠ 1.' },
        { id: '90', label: '\\tan\\theta = 1 \\Rightarrow \\theta = 90^{\\circ}', correct: false, feedback: '\\tan 90^{\\circ} tidak terdefinisi!' },
      ],
      victoryText: 'PYAR! Mikael menembus kaca tepat sasaran pada 45°!',
    },
  },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman34.jpg',
    speaker: 'NARASI',
    text: 'PYAR! Mikael berhasil menghancurkan kaca Ruang Kontrol Utama! Di hadapannya, para teroris bersenjata langsung menghadang!',
  },
  {
    kind: 'battle',
    challenge: {
      id: 2,
      title: 'PERTARUNGAN 2 // TEMBAKAN SUDUT NEGATIF',
      bg: '/assets/bg-s3-bos-halaman35sd36.jpg',
      prompt:
        'Awas! Seorang teroris membidik dari kedalaman y = −5 m pada jarak miring r = 10 m di Kuadran IV (−90° < θ < 0°). Gunakan \\sin\\theta = \\frac{y}{r} dan sifat sudut negatif \\sin(−θ) = −\\sin\\theta untuk menentukan sudut tembak θ!',
      dataSummary: [
        'Posisi vertikal (y) = −5 m',
        'Jarak tembak (r) = 10 m',
        '\\sin\\theta = \\frac{-5}{10} = -\\frac{1}{2}',
      ],
      formulaHint: 'Karena \\sin 30^{\\circ} = \\frac{1}{2} dan teroris ada di bawah (−90° < θ < 0°), gunakan sudut negatif!',
      actionLabel: 'TEMBAK!',
      options: [
        {
          id: '30',
          label: '\\sin\\theta = -\\frac{1}{2} \\Rightarrow \\theta = 30^{\\circ}',
          correct: false,
          feedback: 'Oh tidak! Mikael menembak ke atas. Teroris itu tetap dapat menyerangnya. Awas!',
        },
        {
          id: '-30',
          label: '\\sin\\theta = -\\frac{1}{2} \\Rightarrow \\theta = -30^{\\circ}',
          correct: true,
          feedback: 'TEPAT SASARAN! \\sin(−30°) = −\\frac{1}{2} langsung melumpuhkan teroris di bawah!',
        },
        {
          id: '-45',
          label: '\\sin\\theta = -\\frac{1}{2} \\Rightarrow \\theta = -45^{\\circ}',
          correct: false,
          feedback: 'Belum tepat! \\sin(−45°) = −\\frac{1}{2}\\sqrt{2}, bukan −\\frac{1}{2}.',
        },
        {
          id: '-60',
          label: '\\sin\\theta = -\\frac{1}{2} \\Rightarrow \\theta = -60^{\\circ}',
          correct: false,
          feedback: 'Belum tepat! \\sin(−60°) = −\\frac{1}{2}\\sqrt{3}, tembakan terlalu ke bawah.',
        },
      ],
      victoryText: 'Tembakan sudut −30° melumpuhkan teroris di bawah!',
    },
  },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman37.jpg', pureImage: true },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman38.jpg',
    speaker: 'NARASI',
    text: 'Mikael meluncur menghindari berondongan peluru! Dua teroris bersenjata berat mendadak muncul serentak di balkon kanan dan kiri atas!',
  },
  {
    kind: 'battle',
    challenge: {
      id: 3,
      title: 'PERTARUNGAN 3 // TINJU ROKET GANDA',
      bg: '/assets/bg-s3-bos-halaman39sd41.jpg',
      prompt:
        'Pengacak sinyal hanya menampilkan 1 − \\cos^{2}θ = \\frac{3}{4} pada sektor 0° ≤ θ ≤ 180°. Dengan identitas Pythagoras (\\sin^{2}θ = \\frac{3}{4} ⇒ \\sin θ = \\frac{1}{2}\\sqrt{3}) dan cermin sumbu-Y, tentukan θ₁ dan θ₂ dalam radian!',
      dataSummary: [
        '1 - \\cos^{2}\\theta = \\frac{3}{4} \\Rightarrow \\sin^{2}\\theta = \\frac{3}{4}',
        '\\sin\\theta = +\\frac{1}{2}\\sqrt{3} \\text{ (Kuadran I dan II)}',
        '\\theta_{2} = 180^{\\circ} - \\theta_{1}',
      ],
      formulaHint: 'Sudut di Kuadran I & II dengan sin θ = \\frac{1}{2}\\sqrt{3} lalu ubah ke radian (× \\frac{\\pi}{180^{\\circ}}).',
      actionLabel: 'LUNCURKAN TINJU ROKET GANDA',
      options: [
        {
          id: '30-150',
          label: 'θ_{1} = \\frac{1}{6}π rad (30°)  &  θ_{2} = \\frac{5}{6}π rad (150°)',
          correct: false,
          feedback: 'Pada 30° dan 150°, nilai \\sin\\theta = \\frac{1}{2}, bukan \\frac{1}{2}\\sqrt{3}.',
        },
        {
          id: '60-120',
          label: 'θ_{1} = \\frac{1}{3}π rad (60°)  &  θ_{2} = \\frac{2}{3}π rad (120°)',
          correct: true,
          feedback: 'TELAK! \\sin 60° = \\sin 120° = \\frac{1}{2}\\sqrt{3}. Tinju Roket Ganda menghantam kedua teroris!',
        },
        {
          id: '45-135',
          label: 'θ_{1} = \\frac{1}{4}π rad (45°)  &  θ_{2} = \\frac{3}{4}π rad (135°)',
          correct: false,
          feedback: 'Pada 45° dan 135°, nilai \\sin\\theta = \\frac{1}{2}\\sqrt{2}.',
        },
        {
          id: '60-300',
          label: 'θ_{1} = \\frac{1}{3}π rad (60°)  &  θ_{2} = \\frac{5}{3}π rad (300°)',
          correct: false,
          feedback: '300° di luar sektor 0° ≤ θ ≤ 180° dan nilai \\sin 300° bernilai negatif!',
        },
      ],
      victoryText: 'BUMM! Tinju Roket Ganda pada \\frac{1}{3}π dan \\frac{2}{3}π merontokkan balkon!',
    },
  },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman42.jpg', pureImage: true },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman43.jpg',
    speaker: 'NARASI',
    text: 'Mikael meluncur menuju panel kendali atas, sementara di arena bawah Kaela bersiap turun menggunakan kabel baja pengaman!',
  },
  {
    kind: 'battle',
    challenge: {
      id: 4,
      title: 'PERTARUNGAN 4 // LUNCURAN KABEL BAJA KAELA',
      bg: '/assets/bg-s3-bos-halaman44sd46.jpg',
      prompt:
        'Kaela bersiap meluncur dari platform setinggi 12 m melewati kabel baja sepanjang 24 m menuju lantai bawah. Tentukan besar sudut depresi (θ) menggunakan \\sin\\theta = \\frac{\\text{Depan}}{\\text{Miring}}!',
      dataSummary: [
        'Tinggi platform (Depan) = 12 m',
        'Panjang kabel baja (Miring) = 24 m',
        '\\sin\\theta = \\frac{12}{24} = \\frac{1}{2}',
      ],
      formulaHint: 'Sudut depresi sama dengan sudut elevasi dalam berseberangan: cari θ dengan \\sin\\theta = \\frac{1}{2}.',
      actionLabel: 'MELUNCUR',
      options: [
        { id: '30', label: '\\sin\\theta = \\frac{12}{24} = \\frac{1}{2} \\Rightarrow \\theta = 30^{\\circ}', correct: true, feedback: 'SEMPURNA! \\sin 30^{\\circ} = \\frac{1}{2}. Kaela meluncur mulus!' },
        { id: '45', label: '\\sin\\theta = \\frac{12}{24} = \\frac{1}{2} \\Rightarrow \\theta = 45^{\\circ}', correct: false, feedback: '\\sin 45^{\\circ} = \\frac{1}{2}\\sqrt{2} ≠ \\frac{1}{2}.' },
        { id: '60', label: '\\sin\\theta = \\frac{12}{24} = \\frac{1}{2} \\Rightarrow \\theta = 60^{\\circ}', correct: false, feedback: '\\sin 60^{\\circ} = \\frac{1}{2}\\sqrt{3} ≠ \\frac{1}{2}.' },
        { id: '15', label: '\\sin\\theta = \\frac{12}{24} = \\frac{1}{2} \\Rightarrow \\theta = 15^{\\circ}', correct: false, feedback: '\\sin 15^{\\circ} lebih kecil daripada \\frac{1}{2}.' },
      ],
      victoryText: 'Kaela meluncur mulus menuruni kabel pada sudut 30°!',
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
        'Robot Golem raksasa menembakkan dua roket sekaligus dari sektor depan (−90° < θ < 90°, θ ≠ 0°). Sensor busur menangkap \\frac{\\sin\\theta}{\\tan\\theta} = \\frac{1}{2}\\sqrt{2}. Sederhanakan dengan \\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} dan ubah ke radian!',
      dataSummary: [
        '\\frac{\\sin\\theta}{\\frac{\\sin\\theta}{\\cos\\theta}} = \\cos\\theta = \\frac{1}{2}\\sqrt{2}',
        'Cermin Sumbu-X: \\cos(−\\theta) = \\cos\\theta',
        'Sektor ancaman: −90° < θ < 90°',
      ],
      formulaHint: 'Nilai \\cos\\theta positif berada di Kuadran I (+θ) dan Kuadran IV (−θ).',
      actionLabel: 'LEPASKAN PANAH ENERGI',
      options: [
        {
          id: '30',
          label: 'θ_{1} = +\\frac{1}{6}π rad (+30°)  &  θ_{2} = −\\frac{1}{6}π rad (−30°)',
          correct: false,
          feedback: '\\cos(±30°) = \\frac{1}{2}\\sqrt{3}, bukan \\frac{1}{2}\\sqrt{2}.',
        },
        {
          id: '45',
          label: 'θ_{1} = +\\frac{1}{4}π rad (+45°)  &  θ_{2} = −\\frac{1}{4}π rad (−45°)',
          correct: true,
          feedback: 'BLARR! \\cos(+45°) = \\cos(−45°) = \\frac{1}{2}\\sqrt{2}. Panah energi meledakkan kedua roket!',
        },
        {
          id: '60',
          label: 'θ_{1} = +\\frac{1}{3}π rad (+60°)  &  θ_{2} = −\\frac{1}{3}π rad (−60°)',
          correct: false,
          feedback: '\\cos(±60°) = \\frac{1}{2}, bukan \\frac{1}{2}\\sqrt{2}.',
        },
        {
          id: '45-135',
          label: 'θ_{1} = +\\frac{1}{4}π rad (45°)  &  θ_{2} = +\\frac{3}{4}π rad (135°)',
          correct: false,
          feedback: '135° berada di luar sektor −90° < θ < 90° dan nilai \\cos 135° bernilai negatif!',
        },
      ],
      victoryText: 'BLARR! Panah kembar +\\frac{1}{4}π dan −\\frac{1}{4}π menghancurkan roket Golem!',
    },
  },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman52.jpg',
    speaker: 'NARASI',
    text: 'Kedua roket meledak di udara! Golem raksasa menggerung marah dan bersiap menghantam lantai!',
  },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman53.jpg',
    speaker: 'KAELA',
    text: 'Golem melepaskan gelombang kejut di lantai! Saatnya melompat tinggi dan mengincar inti kepalanya!',
  },
  {
    kind: 'battle',
    challenge: {
      id: 6,
      title: 'PERTARUNGAN 6 // BIDIKAN DEPRESI KE INTI GOLEM',
      bg: '/assets/bg-s3-bos-halaman54sd55.jpg',
      prompt:
        'Kaela melayang tepat 3\\sqrt{3} m di atas kepala Golem dengan sudut depresi bidikan θ = 60°. Hitung jarak lintasan lurus anak panah (r) dari busur Kaela ke inti kepala Golem!',
      dataSummary: [
        'Beda ketinggian (Depan) = 3\\sqrt{3} m',
        'Sudut depresi (θ) = 60°',
        '\\sin 60^{\\circ} = \\frac{1}{2}\\sqrt{3} = \\frac{3\\sqrt{3}}{r}',
      ],
      formulaHint: 'Susun ulang: r = \\frac{3\\sqrt{3}}{\\frac{1}{2}\\sqrt{3}}.',
      actionLabel: 'LEPASKAN PANAH',
      options: [
        { id: '3', label: 'r = 3 m', correct: false, feedback: 'Belum tepat! Pembagian \\frac{3\\sqrt{3}}{\\frac{1}{2}\\sqrt{3}} bukan 3.' },
        { id: '6', label: 'r = 6 m', correct: true, feedback: 'TEPAT! \\sqrt{3} saling habis dibagi sehingga r = 6 m. Panah menembus inti kepala Golem!' },
        { id: '9', label: 'r = 9 m', correct: false, feedback: 'Terlalu jauh—hasil pembagiannya bukan 9 m.' },
        { id: '12', label: 'r = 12 m', correct: false, feedback: 'Jarak r = 12 m membuat sin 60° menjadi \\frac{\\sqrt{3}}{4}.' },
      ],
      victoryText: 'BLARR! Panah sejauh 6 m meledakkan inti Golem raksasa!',
    },
  },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman56.jpg', pureImage: true },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman57.jpg',
    speaker: 'NARASI',
    text: 'Golem utama berhasil ditumbangkan! Namun mendadak muncul dua robot pedang lincah di belakang Kaela—tongkat energi pun berubah menjadi Pedang Energi!',
  },
  {
    kind: 'battle',
    challenge: {
      id: 7,
      title: 'PERTARUNGAN 7 // TEBASAN PEDANG ENERGI KAELA',
      bg: '/assets/bg-s3-bos-halaman58sd59.jpg',
      prompt:
        'Dua robot pedang menyerbu dari sektor 0° ≤ θ ≤ 180° sesuai persamaan 2\\sin θ − 1 = 0 (\\sin θ = \\frac{1}{2}). Tentukan posisi sudut θ₁, θ₂, dan lebar busur sapuan tebasan Δθ = θ₂ − θ₁ dalam radian!',
      dataSummary: [
        '2\\sin\\theta - 1 = 0 \\Rightarrow \\sin\\theta = \\frac{1}{2}',
        '\\theta_{1} = 30^{\\circ} = \\frac{1}{6}\\pi,\\quad \\theta_{2} = 180^{\\circ} - 30^{\\circ} = 150^{\\circ} = \\frac{5}{6}\\pi',
        '\\Delta\\theta = \\theta_{2} - \\theta_{1}',
      ],
      formulaHint: 'Hitung \\Delta\\theta = \\frac{5}{6}\\pi - \\frac{1}{6}\\pi = \\frac{4}{6}\\pi lalu sederhanakan pecahannya!',
      actionLabel: 'TEBAS SEKARANG',
      options: [
        {
          id: 'ok',
          label: 'θ_{1} = \\frac{1}{6}π rad,  θ_{2} = \\frac{5}{6}π rad,  Δθ = \\frac{2}{3}π rad (120°)',
          correct: true,
          feedback: 'SEMPURNA! Tebasan selebar \\frac{2}{3}π rad menyapu kedua robot sekaligus dalam satu ayunan!',
        },
        {
          id: 'w1',
          label: 'θ_{1} = \\frac{1}{3}π rad,  θ_{2} = \\frac{2}{3}π rad,  Δθ = \\frac{1}{3}π rad (60°)',
          correct: false,
          feedback: 'Pada \\frac{1}{3}π (60°), nilai \\sin\\theta = \\frac{1}{2}\\sqrt{3}, sehingga 2\\sin\\theta − 1 ≠ 0.',
        },
        {
          id: 'w2',
          label: 'θ_{1} = \\frac{1}{6}π rad,  θ_{2} = \\frac{7}{6}π rad,  Δθ = π rad (180°)',
          correct: false,
          feedback: '\\frac{7}{6}π (210°) berada di luar sektor 0° ≤ θ ≤ 180° dan \\sin 210° bernilai negatif!',
        },
        {
          id: 'w3',
          label: 'θ_{1} = \\frac{1}{4}π rad,  θ_{2} = \\frac{3}{4}π rad,  Δθ = \\frac{1}{2}π rad (90°)',
          correct: false,
          feedback: 'Nilai \\sin 45° = \\frac{1}{2}\\sqrt{2}, bukan \\frac{1}{2}.',
        },
      ],
      victoryText: 'Ayunan pedang energi menghancurkan kedua robot sekaligus!',
    },
  },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman60.jpg', pureImage: true },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman61.jpg',
    speaker: 'KAELA',
    text: 'Semua robot penjaga berhasil dikalahkan! Saatnya menuju Ruang Kontrol Utama—Mikael sudah menunggu di sana!',
  },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman62.jpg',
    speaker: 'MIKAEL',
    text: 'El, sistem utama kilang sudah kembali kendali kita! Apakah kamu tahu tombol untuk membuka ruang tahanan para staf?',
  },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman62.jpg',
    speaker: 'KAELA',
    text: 'Itu tombolnya, Kel—yang menyala biru di tengah panel! Ayo kita tekan bersama-sama!',
  },
  { kind: 'prison_button', bg: '/assets/bg-s3-bos-halaman63.jpg' },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman64.jpg', pureImage: true },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman65.jpg',
    speaker: 'PROF. SEAN',
    text: 'Kaela, Mikael, terima kasih banyak! Kalian sungguh luar biasa berhasil mengatasi seluruh rintangan dan melumpuhkan para teroris. Penjaga, tolong amankan semua pelaku!',
  },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman66.jpg',
    speaker: 'MIKAEL',
    text: 'Terima kasih kembali, Prof. Catatan dan buku kuno yang Profesor simpan di gudang juga sangat membantu misi kami.',
  },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman67.jpg',
    speaker: 'JENDERAL',
    text: 'Mikael, Kaela, kalian berhasil! Sebagai penghargaan, kalian menerima gelar kehormatan atas keberhasilan mempertahankan pusat energi terbesar negara ini. Selamat!',
  },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman68.jpg',
    speaker: 'MIKAEL',
    text: 'Ternyata pelajaran matematika dan trigonometri di sekolah sangat berguna ya, El! Andai aku tidak bersungguh-sungguh belajar, kita tidak mungkin selamat di kilang ini. Terima kasih, El.',
  },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman68.jpg',
    speaker: 'KAELA',
    text: 'Tuh kan, apa kataku! Setelah petualangan ini, jangan malas belajar lagi ya!',
  },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman69.jpg',
    speaker: 'KAELA & MIKAEL',
    text: 'Kalian luar biasa telah mendampingi petualangan Mikael dan Kaela menaklukkan Trigoverse. Sampai jumpa di petualangan berikutnya — TAMAT!',
  },
];

export const BossStage: React.FC = () => {
  const navigate = useNavigate();
  // Selalu mulai dari awal (step 0) ketika masuk / kembali; tombol LANJUTKAN tampil bila ada progres tersimpan
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [resumeStep, setResumeStep] = useState<number>(() =>
    readStorageStep('trigoverse_boss_step', BOSS_STEPS.length)
  );
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [battleSolved, setBattleSolved] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [prisonActivated, setPrisonActivated] = useState<boolean>(false);
  const [displayedText, setDisplayedText] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    playBgm('/assets/bgm-exploration.mp3');
  }, []);

  useEffect(() => {
    if (stepIdx > 0) {
      const nextBest = Math.max(stepIdx, resumeStep);
      writeStorageValue('trigoverse_boss_step', String(nextBest));
      if (nextBest > resumeStep) setResumeStep(nextBest);
    }
  }, [stepIdx, resumeStep]);

  const current = BOSS_STEPS[stepIdx] ?? BOSS_STEPS[0];
  const currentBg = current.kind === 'battle' ? current.challenge.bg : current.bg;

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (current.kind !== 'scene' || current.pureImage || !current.text) {
      setDisplayedText('');
      setIsTyping(false);
      return;
    }
    const full = current.text;
    let idx = 0;
    setDisplayedText('');
    setIsTyping(true);

    const tick = () => {
      idx = advanceTypingIndex(full, idx);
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
  }, [stepIdx, current]);

  const completedBattles = BOSS_STEPS.slice(0, stepIdx + (battleSolved ? 1 : 0)).filter(
    (s) => s.kind === 'battle'
  ).length;
  const totalBattles = 7;
  const bossHp = Math.max(0, Math.round(((totalBattles - completedBattles) / totalBattles) * 100));

  const goNext = () => {
    if (current.kind === 'scene' && !current.pureImage && current.text && isTyping) {
      if (timerRef.current) clearTimeout(timerRef.current);
      setDisplayedText(current.text);
      setIsTyping(false);
      return;
    }
    playSfx('dialogue-next');
    setSelectedOpt(null);
    setBattleSolved(false);
    setFeedback(null);
    if (stepIdx + 1 < BOSS_STEPS.length) {
      setStepIdx((i) => i + 1);
    } else {
      // Sound kemenangan hanya muncul setelah sektor bos / Ambil Alih Kilang diselesaikan!
      playSfx('victory');
      localStorage.setItem('trigoverse_progress', '5');
      clearStorageKeys(BOSS_STORAGE_KEYS);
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

  const badge = current.kind === 'scene' ? getSpeakerBadge(current.speaker) : null;

  return (
    <div className="w-full h-[100dvh] relative overflow-y-auto overflow-x-hidden bg-[#040914] text-[#FFFFFF] flex flex-col justify-between p-3 sm:p-5 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] select-none">
      <SpaceCyberStyles />
      {!(current.kind === 'scene' && current.pureImage) && (
        <>
          <img
            src={currentBg}
            alt=""
            className="fixed inset-0 w-full h-full object-cover opacity-85 pointer-events-none transition-all duration-500 z-0"
          />
          <div className="fixed inset-0 bg-gradient-to-t from-[#040914]/95 via-[#040914]/30 to-[#040914]/45 pointer-events-none z-0" />
        </>
      )}

      <header className="relative z-20 shrink-0 flex flex-wrap items-center justify-between gap-2 border-b border-[#E879F9]/45 pb-2.5 bg-[#040914]/80 backdrop-blur-md px-3 py-2 rounded-sm">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => {
              playSfx('ui-click');
              navigate('/map');
            }}
            className="space-btn shrink-0 cursor-pointer px-3 py-1.5 bg-[#0B1730] border border-[#E879F9]/60 hover:bg-[#22D3EE] hover:text-[#040914] text-[#FFFFFF] flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-xs font-ui font-bold hidden sm:inline">PETA SEKTOR</span>
          </button>
          <ShieldAlert className="w-5 h-5 text-[#E879F9] animate-pulse shrink-0" />
          <h1 className="font-heading font-bold text-xs sm:text-base text-[#FFFFFF] truncate">
            AMBIL ALIH KILANG! // SEKTOR FINAL
          </h1>
        </div>

        <div className="flex items-center gap-2">
          {resumeStep > stepIdx && (
            <button
              type="button"
              onClick={() => {
                playSfx('ui-click');
                setStepIdx(resumeStep);
                setSelectedOpt(null);
                setBattleSolved(false);
                setFeedback(null);
              }}
              className="space-btn cursor-pointer px-3 py-1.5 bg-[#22D3EE] hover:bg-[#FFFFFF] text-[#040914] border border-[#FFFFFF]/60 font-ui font-bold text-xs flex items-center gap-1 shadow-[0_0_16px_rgba(34,211,238,0.5)]"
            >
              <span>LANJUTKAN ({resumeStep + 1}/{BOSS_STEPS.length})</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
          <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 bg-[#081224] border border-[#E879F9]/55">
            <span className="font-tech text-[10px] text-[#F5D0FE] font-bold">PERTAHANAN MUSUH</span>
            <div className="w-20 h-2 bg-[#040914] rounded-full overflow-hidden border border-[#E879F9]/50">
              <div
                style={{ width: `${bossHp}%` }}
                className="h-full bg-gradient-to-r from-[#E879F9] to-[#22D3EE] transition-all duration-500"
              />
            </div>
            <span className="font-tech text-[10px] text-[#FFFFFF] font-bold">{bossHp}%</span>
          </div>
          <AudioToggleButton />
        </div>
      </header>

      <main className="relative z-10 max-w-4xl mx-auto w-full my-auto py-3">
        {current.kind === 'battle' ? (
          <div className="relative bg-[#050B17]/95 border border-[#E879F9]/65 holo-shell p-4 sm:p-6 backdrop-blur-md shadow-[0_0_45px_rgba(4,9,20,0.95)] overflow-hidden">
            <HoloPanelFX accent="magenta" />
            <HudCorners color="magenta" size="md" />

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#E879F9]/35 pb-2.5 mb-3.5">
              <div className="flex items-center gap-2">
                <Swords className="w-5 h-5 text-[#E879F9]" />
                <h2 className="font-heading font-bold text-sm sm:text-lg text-[#FFFFFF]">
                  {current.challenge.title}
                </h2>
              </div>
              <span className="px-2.5 py-0.5 bg-[#3B0764] border border-[#E879F9] font-tech text-xs text-[#F5D0FE] font-bold">
                PERTARUNGAN {current.challenge.id} / {totalBattles}
              </span>
            </div>

            <div className="relative z-10 font-body text-sm sm:text-base text-[#FFFFFF] leading-relaxed mb-3.5">
              <EquationText text={current.challenge.prompt} />
            </div>

            {/* Rangkuman Diketahui & Persamaan */}
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-2 mb-3.5">
              {current.challenge.dataSummary.map((line, idx) => (
                <div
                  key={idx}
                  className="bg-[#081224] border border-[#22D3EE]/45 px-3 py-2 text-xs sm:text-sm font-body text-[#E0F2FE] flex items-center justify-center text-center"
                >
                  <EquationText text={line} />
                </div>
              ))}
            </div>

            <div className="relative z-10 mb-4 px-3.5 py-2 bg-[#082F49]/85 border border-[#22D3EE]/60 font-tech text-xs text-[#FFFFFF]">
              <strong className="text-[#67E8F9]">PETUNJUK ANALISIS: </strong>
              <EquationText text={current.challenge.formulaHint} />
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
                  className={`space-btn cursor-pointer p-3.5 border text-left text-xs sm:text-sm font-body font-semibold flex items-center ${
                    selectedOpt === opt.id
                      ? 'border-[#22D3EE] bg-[#1E3A8A] text-[#FFFFFF] shadow-[0_0_16px_rgba(34,211,238,0.4)]'
                      : 'border-[#22D3EE]/35 bg-[#081224] text-[#FFFFFF] hover:border-[#22D3EE]'
                  }`}
                >
                  <EquationText text={opt.label} />
                </button>
              ))}
            </div>

            {feedback && (
              <div
                className={`relative z-10 p-3.5 holo-card text-xs sm:text-sm font-body mb-4 border flex items-start gap-2.5 ${
                  feedback.ok
                    ? 'bg-[#064E3B] border-[#34D399] text-[#FFFFFF]'
                    : 'bg-[#4C0519] border-[#FB7185] text-[#FFFFFF]'
                }`}
              >
                <HelpCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#FDE68A]" />
                <EquationText text={feedback.msg} />
              </div>
            )}

            <div className="relative z-10">
              {!battleSolved ? (
                <button
                  type="button"
                  disabled={!selectedOpt}
                  onClick={handleBattleAttack}
                  className="space-btn cursor-pointer disabled:opacity-45 w-full py-3 bg-[#D946EF] hover:bg-[#22D3EE] text-[#FFFFFF] hover:text-[#040914] font-ui font-bold text-xs sm:text-sm tracking-wider flex items-center justify-center gap-2"
                >
                  <Zap className="w-4 h-4" />
                  <span>{current.challenge.actionLabel}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={goNext}
                  className="space-btn cursor-pointer w-full py-3 bg-[#10B981] hover:bg-[#34D399] text-[#040914] font-ui font-bold text-xs sm:text-sm tracking-wider flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="flex items-center gap-1">
                    <EquationText text={current.challenge.victoryText} /> — LANJUTKAN
                  </span>
                  <ChevronRight className="w-4 h-4 shrink-0" />
                </button>
              )}
            </div>
          </div>
        ) : current.kind === 'prison_button' ? (
          <div className="min-h-[64vh] flex flex-col items-center justify-end gap-4 pb-6">
            <div className="bg-[#050B17]/95 border border-[#22D3EE]/70 holo-shell p-5 text-center max-w-md w-full shadow-[0_0_40px_rgba(34,211,238,0.4)]">
              <div className="font-tech text-xs text-[#67E8F9] font-bold mb-2">
                [PANEL KENDALI PINTU PENJARA]
              </div>
              <p className="font-body text-sm text-[#FFFFFF] mb-4">
                {prisonActivated
                  ? 'Pintu ruang tahanan terbuka! Profesor Sean, staf kilang, dan penjaga keamanan kini bebas!'
                  : 'Tekan tombol biru ACTIVATE untuk membuka pintu penjara dan membebaskan Profesor Sean beserta seluruh staf!'}
              </p>
              {!prisonActivated ? (
                <button
                  type="button"
                  onClick={() => {
                    playSfx('target-locked');
                    setPrisonActivated(true);
                  }}
                  className="space-btn cursor-pointer w-full py-4 bg-[#2563EB] hover:bg-[#22D3EE] text-[#FFFFFF] hover:text-[#040914] font-heading font-extrabold text-sm sm:text-base tracking-widest flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(37,99,235,0.85)]"
                >
                  <Power className="w-5 h-5" />
                  <span>ACTIVATE</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={goNext}
                  className="space-btn cursor-pointer w-full py-3.5 bg-[#10B981] hover:bg-[#34D399] text-[#040914] font-ui font-bold text-sm tracking-wider flex items-center justify-center gap-2"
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
                alt="Adegan Pertarungan Akhir"
                className="max-w-full max-h-full w-auto h-auto object-contain rounded border-2 border-[#E879F9]/60 shadow-[0_0_40px_rgba(232,121,249,0.28)]"
              />
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              className="space-btn shrink-0 cursor-pointer px-6 py-2.5 bg-[#22D3EE] hover:bg-[#FFFFFF] text-[#040914] font-ui font-bold text-xs sm:text-sm tracking-wider flex items-center gap-2 shadow-[0_0_24px_rgba(34,211,238,0.5)]"
            >
              <span>{stepIdx + 1 >= BOSS_STEPS.length ? 'LIHAT KESIMPULAN' : 'LANJUTKAN'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="min-h-[64vh] flex flex-col justify-end">
            <div className="flex items-end gap-3 lg:gap-4 w-full">
              {badge?.side === 'left' && badge.avatar && (
                <img
                  src={badge.avatar}
                  alt={current.speaker}
                  className="hidden sm:block w-24 h-24 lg:w-28 lg:h-28 holo-card border-2 border-[#22D3EE] bg-[#040914] object-cover object-top shadow-[0_0_24px_rgba(34,211,238,0.4)] shrink-0"
                />
              )}

              <div
                onClick={goNext}
                className={`relative flex-1 cursor-pointer bg-[#050B17]/95 border ${badge?.border ?? 'border-[#E879F9]/65'} holo-shell p-4 sm:p-6 backdrop-blur-md shadow-[0_12px_40px_rgba(4,9,20,0.95)]`}
              >
                <HoloPanelFX accent={badge?.fx ?? 'magenta'} />
                <HudCorners color={badge?.corner ?? 'magenta'} size="sm" />
                <div className="relative z-10 flex items-center justify-between mb-2.5 border-b border-white/15 pb-2">
                  <span className={`px-3 py-0.5 border font-heading font-bold text-xs tracking-wider ${badge?.pill}`}>
                    {current.speaker ?? 'NARASI'}
                  </span>
                  <span className="font-tech text-[11px] text-[#E0F2FE]">
                    {isTyping ? 'KLIK UNTUK PERCEPAT' : 'KLIK UNTUK LANJUT'}
                  </span>
                </div>
                <div className="relative z-10 font-body text-sm sm:text-base lg:text-lg text-[#FFFFFF] leading-relaxed min-h-[3.4rem]">
                  <EquationText text={displayedText} />
                </div>
                <div className="relative z-10 flex justify-end mt-3">
                  <span className="inline-flex items-center gap-1 text-xs font-ui font-bold text-[#67E8F9]">
                    <span>{stepIdx + 1 >= BOSS_STEPS.length ? 'SELESAI & LIHAT KESIMPULAN' : 'LANJUT'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>

              {badge?.side === 'right' && badge.avatar && (
                <img
                  src={badge.avatar}
                  alt={current.speaker}
                  className="hidden sm:block w-24 h-24 lg:w-28 lg:h-28 holo-card border-2 border-[#E879F9] bg-[#040914] object-cover object-top shadow-[0_0_24px_rgba(232,121,249,0.4)] shrink-0"
                />
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
