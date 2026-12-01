import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ChevronRight,
  HelpCircle,
  Lock,
  Power,
  ShieldAlert,
  Sparkles,
  Swords,
  Zap,
} from 'lucide-react';
import { playSfx, stopBgm, stopTypewriter } from '../utils/soundEffects';
import {
  AudioToggleButton,
  HoloPanelFX,
  HudCorners,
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
  EquationText,
  PerisaiHologramModule,
} from './Sector3Modules';

export const SECTOR3_STORAGE_KEYS = ['trigoverse_s3_step', 'trigoverse_s3_completed'] as const;
export const BOSS_STORAGE_KEYS = ['trigoverse_boss_step', 'trigoverse_boss_step_v2'] as const;

function advanceTypingIndex(text: string, idx: number): number {
  if (text.startsWith('\\frac{', idx)) {
    let depth = 0;
    let firstClose = -1;
    for (let i = idx + 5; i < text.length; i++) {
      if (text[i] === '{') depth++;
      else if (text[i] === '}') {
        depth--;
        if (depth === 0) {
          firstClose = i;
          break;
        }
      }
    }
    if (firstClose !== -1 && text[firstClose + 1] === '{') {
      depth = 0;
      for (let i = firstClose + 1; i < text.length; i++) {
        if (text[i] === '{') depth++;
        else if (text[i] === '}') {
          depth--;
          if (depth === 0) return i + 1;
        }
      }
    }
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
    instruction: 'Selesaikan 6 langkah simulasi Asal-Usul Nilai Radian hingga memahami rumus konversi.',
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
    text: 'Sekarang bagaimana cara mengubah sudut derajat menjadi radian? Gunakan rumus: sudut × \\frac{\\pi}{180^{\\circ}}. Contohnya: 30° × \\frac{\\pi}{180^{\\circ}} = \\frac{1}{6}π radian!',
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
    text: 'BEAST MODE aktif penuh! Sektor 03 tuntas! Ayo kembali ke Peta Sektor untuk menyerbu Ruang Kontrol Utama pada tahap Ambil Alih Kilang!',
  },
];

export const SectorThreeStory: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [resumeStep, setResumeStep] = useState<number>(() =>
    readStorageStep('trigoverse_s3_step', SECTOR3_STEPS.length)
  );
  const [completedModules, setCompletedModules] = useState<Record<string, boolean>>(() =>
    (() => {
      let campaignProgress = 1;
      try {
        campaignProgress = Number(localStorage.getItem('trigoverse_progress')) || 1;
      } catch {
        // Gunakan progres tersimpan per modul jika localStorage tidak tersedia.
      }
      return campaignProgress >= 4
        ? { radian: true, brankas: true, perisai: true, beast: true }
        : readStorageJson<Record<string, boolean>>('trigoverse_s3_completed', {});
    })()
  );
  const [displayedText, setDisplayedText] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    stopBgm();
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
  const safeResumeStep = useMemo(() => {
    const firstIncompleteModule = SECTOR3_STEPS.findIndex(
      (candidate) => candidate.kind === 'module' && !completedModules[candidate.module]
    );
    return firstIncompleteModule === -1 ? resumeStep : Math.min(resumeStep, firstIncompleteModule);
  }, [completedModules, resumeStep]);

  useEffect(() => {
    if (step.kind === 'module' || step.pureImage) {
      playSfx('holo-open');
    } else if (step.speaker === 'SISTEM' && /ALARM|JEBAKAN AKTIF/i.test(step.text ?? '')) {
      playSfx('alarm-alert');
    }
  }, [currentStep, step]);

  useEffect(() => {
    stopTypewriter();
    if (timerRef.current) clearTimeout(timerRef.current);
    if (step.kind !== 'story' || step.pureImage || !step.text) {
      setDisplayedText('');
      setIsTyping(false);
      return;
    }
    const full = step.text;
    let idx = 0;
    let typewriterTick = 0;
    setDisplayedText('');
    setIsTyping(true);

    const tick = () => {
      idx = advanceTypingIndex(full, idx);
      typewriterTick += 1;
      if (typewriterTick % 3 === 1) playSfx('typewriter');
      if (idx >= full.length) {
        stopTypewriter();
        setDisplayedText(full);
        setIsTyping(false);
      } else {
        setDisplayedText(full.slice(0, idx));
        timerRef.current = setTimeout(tick, 20);
      }
    };
    timerRef.current = setTimeout(tick, 20);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      stopTypewriter();
    };
  }, [currentStep, step]);

  const finishSector3 = () => {
    const saved = Number(localStorage.getItem('trigoverse_progress')) || 1;
    if (saved < 4) {
      localStorage.setItem('trigoverse_progress', '4');
    }
    writeStorageValue('trigoverse_s3_step', '0');
    navigate('/map');
  };

  const handleAdvanceStory = () => {
    playSfx('dialogue-next');
    if (step.kind === 'story' && !step.pureImage && step.text && isTyping) {
      if (timerRef.current) clearTimeout(timerRef.current);
      setDisplayedText(step.text);
      setIsTyping(false);
      return;
    }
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
    <div
      onClick={step.kind === 'story' ? handleAdvanceStory : undefined}
      className={`w-full h-[100dvh] relative overflow-y-auto overflow-x-hidden bg-[#040914] text-[#FFFFFF] flex flex-col justify-between select-none ${step.kind === 'story' ? 'cursor-pointer' : 'p-3 sm:p-5 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))]'}`}
    >
      <SpaceCyberStyles />
      {step.kind === 'story' && step.pureImage && (
        <>
          <img src={step.bg} alt="" className="fixed inset-0 z-0 h-full w-full object-cover pointer-events-none" />
          <div className="fixed inset-0 z-0 bg-[#040914]/10 pointer-events-none" />
        </>
      )}
      {step.kind === 'module' ? (
        <SpaceBackground imageSrc={step.bg} />
      ) : !step.pureImage ? (
        <>
          <img
            src={step.bg}
            alt=""
            className="fixed inset-0 w-full h-full object-cover opacity-100 pointer-events-none transition-all duration-500 z-0"
          />
          <div className="fixed inset-0 bg-gradient-to-t from-[#040914]/55 via-[#040914]/10 to-[#040914]/10 pointer-events-none z-0" />
        </>
      ) : null}

      <header onClick={(event) => event.stopPropagation()} className={`relative z-20 shrink-0 flex flex-wrap items-center justify-between gap-2 border-b border-[#22D3EE]/35 bg-[#040914]/80 backdrop-blur-md rounded-sm ${step.kind === 'story' ? 'w-full px-3 pb-2.5 pt-[max(0.65rem,env(safe-area-inset-top))] lg:px-5 lg:pt-5' : 'px-3 pt-2 pb-2.5'}`}>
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
          {safeResumeStep > currentStep && (
            <button
              type="button"
              onClick={() => {
                playSfx('ui-click');
                setCurrentStep(safeResumeStep);
              }}
              className="space-btn cursor-pointer px-3 py-1.5 bg-[#D946EF] hover:bg-[#E879F9] text-[#FFFFFF] border border-[#FFFFFF]/60 font-ui font-bold text-xs flex items-center gap-1 shadow-[0_0_16px_rgba(217,70,239,0.5)]"
            >
              <span>LANJUTKAN ({safeResumeStep + 1}/{SECTOR3_STEPS.length})</span>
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

      <main className={step.kind === 'story' && step.pureImage
        ? 'relative z-10 flex-1 w-full min-h-0 py-2'
        : step.kind === 'story'
          ? 'relative z-30 mt-auto w-[95%] max-w-4xl mx-auto flex items-end gap-3 lg:gap-4 pb-1.5'
          : 'relative z-10 max-w-5xl mx-auto w-full my-auto py-3'}>
        {step.kind === 'module' ? (
          <div className="space-y-3">
            <div className="bg-[#050B17]/88 border border-[#22D3EE]/55 px-4 py-2.5 font-tech text-xs text-[#FFFFFF] flex flex-wrap items-center justify-between gap-2 shadow-lg">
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
          <div className="h-full w-full" aria-hidden="true" />
        ) : (
          <>
            {badge?.side === 'left' && badge.avatar && (
              <img
                src={badge.avatar}
                alt={step.speaker}
                className="hidden lg:block w-28 h-28 holo-card border-2 border-[#22D3EE] bg-[#0B1426] object-cover object-top shadow-[0_0_24px_rgba(34,211,238,0.3)] shrink-0"
              />
            )}

            <div className={`relative flex-1 bg-[#091326]/85 backdrop-blur-md text-[#FFFFFF] p-3.5 sm:p-5 lg:p-6 holo-card border shadow-[0_12px_36px_rgba(7,14,28,0.65)] max-h-[45dvh] overflow-y-auto ${badge?.border ?? 'border-[#48DFFF]/55'}`}>
              <HudCorners color={badge?.corner ?? 'cyan'} />
              <div className="relative z-10 flex items-center justify-between gap-2 border-b border-[#FFFFFF]/15 pb-1.5 mb-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  {badge?.avatar && (
                    <img
                      src={badge.avatar}
                      alt={step.speaker}
                      className={`lg:hidden w-9 h-9 sm:w-11 sm:h-11 holo-card border bg-[#070E1C] object-cover object-top shrink-0 ${badge.side === 'left' ? 'border-[#48DFFF]' : 'border-[#D946EF]'}`}
                    />
                  )}
                  <span className={`font-heading font-bold text-xs sm:text-sm lg:text-base tracking-wider uppercase ${badge?.side === 'right' ? 'text-[#F5D0FE]' : 'text-[#48DFFF]'}`}>
                    {step.speaker ?? 'NARASI'}
                  </span>
                </div>
                <span className="font-tech text-[10px] sm:text-xs text-[#CBD5E1] shrink-0 tracking-widest">
                  COMM-LINK // {badge?.side === 'right' ? 'CH-02' : 'CH-01'}
                </span>
              </div>
              <div className="relative z-10 font-body text-[13px] sm:text-sm lg:text-base leading-relaxed text-[#FFFFFF] min-h-[44px]">
                <EquationText text={displayedText} />
                {isTyping && <span className="inline-block w-1.5 sm:w-2 h-3.5 sm:h-4 ml-1 bg-[#48DFFF] animate-pulse align-middle" />}
              </div>
            </div>

            {badge?.side === 'right' && badge.avatar && (
              <img
                src={badge.avatar}
                alt={step.speaker}
                className="hidden lg:block w-28 h-28 holo-card border-2 border-[#D946EF] bg-[#0B1426] object-cover object-top shadow-[0_0_24px_rgba(217,70,239,0.3)] shrink-0"
              />
            )}
          </>
        )}
      </main>
      {step.kind === 'story' && (
        <div className="relative z-40 shrink-0 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:pb-4 pt-1 flex justify-center pointer-events-none">
          <span className="text-white/85 bg-[#070E1C]/80 border border-[#48DFFF]/30 px-3.5 py-0.5 holo-card text-[10px] lg:text-xs font-tech tracking-widest animate-pulse">
            {step.pureImage
              ? 'KLIK LAYAR UNTUK MELANJUTKAN'
              : isTyping
                ? 'KLIK LAYAR UNTUK PERCEPAT TEKS'
                : 'KLIK LAYAR UNTUK MELANJUTKAN'}
          </span>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// LEMBAR KERJA INTERAKTIF PERTARUNGAN BOSS (SESUAI SLIDE WORD 149-194)
// Bukan sekadar pilihan ganda: mengikuti Step 1 -> Step 2 -> Step 3 -> Tombol Aksi
// ============================================================================

interface WorksheetSlot {
  key: string;
  label: string;
  options: string[];
  correct: string;
  specialAlerts?: Record<string, string>;
}

interface WorksheetStep {
  title: string;
  prompt: string;
  slots: WorksheetSlot[];
  hint: string;
  successMsg: string;
}

interface BossBattleChallenge {
  id: number;
  title: string;
  bg: string;
  narrative: string;
  question: string;
  actionLabel: string;
  steps: WorksheetStep[];
  victoryText: string;
}

const BOSS_BATTLES: BossBattleChallenge[] = [
  {
    id: 1,
    title: 'PERTARUNGAN 1 // LOMPATAN PLATFORM MIKAEL',
    bg: '/assets/bg-s3-bos-halaman32sd33.jpg',
    narrative:
      'Mikael bersiap melesat dari platform menuju dinding kaca Ruang Kontrol Utama menggunakan pendorong kakinya. Pemindai mencatat jarak mendatar 8 m dan beda ketinggian 8 m.',
    question: 'Tentukan besar sudut elevasi (θ) luncuran Mikael agar menghantam tepat pusat dinding kaca!',
    actionLabel: 'MELUNCUR',
    victoryText: 'PYAR! Mikael melesat tepat 45° menuju pusat kaca Ruang Kontrol Utama!',
    steps: [
      {
        title: 'Langkah 1 dari 3 // Identifikasi Data (Diketahui)',
        prompt: 'Lengkapi nilai jarak mendatar dan beda ketinggian dari cerita di atas:',
        slots: [
          { key: 'h', label: 'Beda ketinggian (Depan) = [ ? ] m', options: ['4', '6', '8', '10'], correct: '8' },
          { key: 'd', label: 'Jarak mendatar (Samping) = [ ? ] m', options: ['4', '6', '8', '12'], correct: '8' },
        ],
        hint: 'Baca ulang pengantar misi: jarak mendatar 8 m dan beda ketinggian 8 m.',
        successMsg: 'Data tercatat! Tinggi (Depan) = 8 m dan Jarak Mendatar (Samping) = 8 m.',
      },
      {
        title: 'Langkah 2 dari 3 // Pilih Perbandingan Trigonometri',
        prompt: 'Karena sisi Depan (8 m) dan Samping (8 m) diketahui, pilih rumus perbandingan yang sesuai:',
        slots: [
          {
            key: 'ratio',
            label: 'Rumus Perbandingan = [ ? ]',
            options: [
              'sin θ = \\frac{\\text{Depan}}{\\text{Miring}}',
              'cos θ = \\frac{\\text{Samping}}{\\text{Miring}}',
              'tan θ = \\frac{\\text{Depan}}{\\text{Samping}}',
            ],
            correct: 'tan θ = \\frac{\\text{Depan}}{\\text{Samping}}',
          },
        ],
        hint: 'Yang menghubungkan sisi Depan dan sisi Samping adalah Tangen (tan θ).',
        successMsg: 'Benar! Rumus yang digunakan adalah tan θ = Depan per Samping.',
      },
      {
        title: 'Langkah 3 dari 3 // Hitung Rasio & Tentukan Sudut θ',
        prompt: 'Masukkan nilai 8 dan 8 ke rumus tan θ, lalu tentukan sudut luncur θ:',
        slots: [
          { key: 'val', label: 'tan θ = \\frac{8}{8} = [ ? ]', options: ['\\frac{1}{2}', '1', '\\sqrt{3}'], correct: '1' },
          { key: 'deg', label: 'Maka sudut elevasi θ = [ ? ]', options: ['30°', '45°', '60°', '90°'], correct: '45°' },
        ],
        hint: '8 dibagi 8 = 1. Sudut istimewa di Kuadran I yang memiliki tan θ = 1 adalah 45°.',
        successMsg: 'Perhitungan tepat! Sudut luncur 45° terkunci. Tekan tombol MELUNCUR!',
      },
    ],
  },
  {
    id: 2,
    title: 'PERTARUNGAN 2 // TEMBAKAN SUDUT NEGATIF MIKAEL',
    bg: '/assets/bg-s3-bos-halaman35sd36.jpg',
    narrative:
      'Sensor mendeteksi teroris bersenjata di kedalaman 5 m di bawah garis pandang mendatar (y = −5 m) pada jarak tembak lurus 10 m (r = 10 m) di sektor Kuadran IV (−90° < θ < 0°).',
    question: 'Gunakan perbandingan sinus dan sifat sudut negatif sin(−θ) = −sin θ untuk mengunci sudut tembak Mikael!',
    actionLabel: 'TEMBAK!',
    victoryText: 'DUAR! Tembakan tepat −30° melumpuhkan teroris di sektor bawah!',
    steps: [
      {
        title: 'Langkah 1 dari 3 // Identifikasi Data & Sektor Ancaman',
        prompt: 'Tentukan jenis sisi segitiga tembakan dan sektor kuadran ancaman:',
        slots: [
          { key: 'y', label: 'Posisi vertikal y (sisi Depan) = [ ? ] m', options: ['5', '−5', '10'], correct: '−5' },
          { key: 'r', label: 'Jarak tembak r (sisi Miring) = [ ? ] m', options: ['5', '10', '15'], correct: '10' },
          { key: 'sec', label: 'Sektor ancaman berada pada: [ ? ]', options: ['0°–90°', '−90°–0°', '90°–180°'], correct: '−90°–0°' },
        ],
        hint: 'Karena posisi musuh 5 m di bawah garis pandang, y = −5 m pada Kuadran IV (−90°–0°).',
        successMsg: 'Identifikasi benar! y = −5 m, r = 10 m, pada sektor −90°–0°.',
      },
      {
        title: 'Langkah 2 dari 3 // Perbandingan & Nilai Sinus',
        prompt: 'Pilih perbandingan sisi Depan (y) dan Miring (r), lalu tentukan nilainya:',
        slots: [
          { key: 'fn', label: 'Perbandingan = [ ? ]', options: ['sin θ', 'cos θ', 'tan θ'], correct: 'sin θ' },
          { key: 'val', label: 'Nilai \\frac{-5}{10} = [ ? ]', options: ['\\frac{1}{2}', '-\\frac{1}{2}', '-\\frac{1}{2}\\sqrt{3}'], correct: '-\\frac{1}{2}' },
        ],
        hint: 'Depan per Miring adalah sin θ, dan −5 dibagi 10 sama dengan −\\frac{1}{2}.',
        successMsg: 'Benar! Didapat sin θ = −\\frac{1}{2}.',
      },
      {
        title: 'Langkah 3 dari 3 // Sifat Sudut Negatif sin(−θ) = −sin θ',
        prompt: 'Tentukan sudut lancip patokannya lalu pilih sudut tembak final θ di Kuadran IV:',
        slots: [
          { key: 'base', label: 'Karena sin [ ? ] = \\frac{1}{2}', options: ['30°', '45°', '60°'], correct: '30°' },
          {
            key: 'ans',
            label: 'Maka sin θ = −\\frac{1}{2} ⇒ θ = [ ? ]',
            options: ['30°', '−30°', '−45°', '−60°'],
            correct: '−30°',
            specialAlerts: {
              '30°': 'Oh tidak! Mikael menembak ke atas. Teroris itu tetap dapat menyerangnya. Awas!',
            },
          },
        ],
        hint: 'Hati-hati! Teroris berada di bawah (Kuadran IV), jadi gunakan sudut negatif (−30°), bukan +30°!',
        successMsg: 'Sudut −30° terkunci tepat ke bawah! Tekan tombol TEMBAK!',
      },
    ],
  },
  {
    id: 3,
    title: 'PERTARUNGAN 3 // TINJU ROKET GANDA MIKAEL',
    bg: '/assets/bg-s3-bos-halaman39sd41.jpg',
    narrative:
      'Dua teroris bersenjata berat muncul serentak di balkon kanan dan kiri atas pada sektor 0° ≤ θ ≤ 180°. Alat pengacak sinyal menampilkan persamaan radar: 1 − cos^{2}θ = \\frac{3}{4}.',
    question: 'Temukan θ₁ dan θ₂ dalam satuan radian untuk meluncurkan Tinju Roket Ganda!',
    actionLabel: 'LUNCURKAN TINJU ROKET GANDA',
    victoryText: 'BUMM! Tinju Roket Ganda pada \\frac{1}{3}π dan \\frac{2}{3}π menghantam kedua teroris!',
    steps: [
      {
        title: 'Langkah 1 dari 4 // Identifikasi Masalah & Modul Pemecah',
        prompt: 'Tentukan sektor, jumlah target, serta 2 modul rumus yang diperlukan:',
        slots: [
          { key: 'sec', label: 'Sektor & Target = [ ? ]', options: ['0°–90° (1 Target)', '0°–180° (2 Target)', '−90°–0° (1 Target)'], correct: '0°–180° (2 Target)' },
          { key: 'id', label: 'Modul Identitas = [ ? ]', options: ['sin^{2}θ + cos^{2}θ = 1', 'tan θ = \\frac{sin θ}{cos θ}'], correct: 'sin^{2}θ + cos^{2}θ = 1' },
          { key: 'mir', label: 'Modul Cermin = [ ? ]', options: ['Cermin Sumbu-X: cos(−θ) = cos θ', 'Cermin Sumbu-Y: sin(180° − θ) = sin θ'], correct: 'Cermin Sumbu-Y: sin(180° − θ) = sin θ' },
        ],
        hint: 'Sektor atas mencakup Kuadran I & II (0°–180°). Gunakan identitas sin²θ + cos²θ = 1 dan Cermin Sumbu-Y.',
        successMsg: 'Modul pengurai pengacak terpasang!',
      },
      {
        title: 'Langkah 2 dari 4 // Sederhanakan 1 − cos^{2}θ = \\frac{3}{4}',
        prompt: 'Gunakan identitas Pythagoras untuk mengubah persamaan ke bentuk sin θ:',
        slots: [
          { key: 'sq', label: '1 − cos^{2}θ = [ ? ] = \\frac{3}{4}', options: ['sin^{2}θ', 'cos^{2}θ'], correct: 'sin^{2}θ' },
          { key: 'sval', label: 'Di Kuadran I & II ⇒ sin θ = [ ? ]', options: ['\\frac{1}{2}', '\\frac{1}{2}\\sqrt{2}', '\\frac{1}{2}\\sqrt{3}'], correct: '\\frac{1}{2}\\sqrt{3}' },
        ],
        hint: 'Akar positif dari \\frac{3}{4} adalah \\frac{1}{2}\\sqrt{3}.',
        successMsg: 'Benar! Didapat sin θ = \\frac{1}{2}\\sqrt{3}.',
      },
      {
        title: 'Langkah 3 dari 4 // Tentukan Sudut Kanan (θ₁) dan Kiri (θ₂)',
        prompt: 'Cari sudut di Kuadran I lalu cerminkan ke Kuadran II (180° − θ₁):',
        slots: [
          { key: 't1', label: 'Teroris kanan (Kuadran I): θ_{1} = [ ? ]', options: ['30°', '45°', '60°'], correct: '60°' },
          { key: 't2', label: 'Teroris kiri (180° − θ_{1}): θ_{2} = [ ? ]', options: ['120°', '135°', '150°'], correct: '120°' },
        ],
        hint: 'sin 60° = \\frac{1}{2}\\sqrt{3}, sehingga cermin Sumbu-Y nya adalah 180° − 60° = 120°.',
        successMsg: 'Tepat! θ₁ = 60° dan θ₂ = 120°.',
      },
      {
        title: 'Langkah 4 dari 4 // Konversi ke Radian (× \\frac{π}{180°})',
        prompt: 'Ubah 60° dan 120° menjadi radian untuk menembak:',
        slots: [
          { key: 'r1', label: 'Lengan Kanan (60°): θ_{1} = [ ? ]', options: ['\\frac{1}{6}π rad', '\\frac{1}{4}π rad', '\\frac{1}{3}π rad'], correct: '\\frac{1}{3}π rad' },
          { key: 'r2', label: 'Lengan Kiri (120°): θ_{2} = [ ? ]', options: ['\\frac{2}{3}π rad', '\\frac{3}{4}π rad', '\\frac{5}{6}π rad'], correct: '\\frac{2}{3}π rad' },
        ],
        hint: '60° × \\frac{π}{180°} = \\frac{1}{3}π rad dan 120° × \\frac{π}{180°} = \\frac{2}{3}π rad.',
        successMsg: 'Koordinat roket \\frac{1}{3}π dan \\frac{2}{3}π terkunci! Tekan LUNCURKAN TINJU ROKET GANDA!',
      },
    ],
  },
  {
    id: 4,
    title: 'PERTARUNGAN 4 // LUNCURAN KABEL BAJA KAELA',
    bg: '/assets/bg-s3-bos-halaman44sd46.jpg',
    narrative:
      'Kaela bersiap turun dari platform setinggi 12 m di atas lantai arena bawah dengan meluncur menggunakan tongkat menuruni kabel baja pengaman sepanjang 24 m.',
    question: 'Tentukan besar sudut depresi (θ) lintasan luncur Kaela agar mendarat dengan selamat!',
    actionLabel: 'MELUNCUR',
    victoryText: 'Kaela meluncur mulus melewati kabel baja pada sudut 30°!',
    steps: [
      {
        title: 'Langkah 1 dari 3 // Identifikasi Data & Acuan Sudut Depresi',
        prompt: 'Lengkapi data tinggi, panjang kabel, dan acuan sudut depresi:',
        slots: [
          { key: 'depan', label: 'Tinggi platform (sisi Depan) = [ ? ] m', options: ['12', '18', '24'], correct: '12' },
          { key: 'miring', label: 'Panjang kabel baja (sisi Miring) = [ ? ] m', options: ['12', '24', '36'], correct: '24' },
          { key: 'ref', label: 'Acuan sudut depresi diukur dari: [ ? ]', options: ['Garis Mendatar', 'Dinding Vertikal'], correct: 'Garis Mendatar' },
        ],
        hint: 'Sudut depresi selalu diukur ke bawah dari garis pandang mendatar.',
        successMsg: 'Data tercatat! Tinggi 12 m, kabel 24 m, acuan garis mendatar.',
      },
      {
        title: 'Langkah 2 dari 3 // Pilih Perbandingan Trigonometri',
        prompt: 'Karena sudut depresi sama dengan sudut elevasi dalam berseberangan, pilih rumus penghubung Depan dan Miring:',
        slots: [
          {
            key: 'fn',
            label: 'Rasio = [ ? ]',
            options: [
              'sin θ = \\frac{\\text{Depan}}{\\text{Miring}}',
              'cos θ = \\frac{\\text{Samping}}{\\text{Miring}}',
              'tan θ = \\frac{\\text{Depan}}{\\text{Samping}}',
            ],
            correct: 'sin θ = \\frac{\\text{Depan}}{\\text{Miring}}',
          },
        ],
        hint: 'Sisi Depan (12 m) dan Miring (24 m) dihubungkan oleh sinus (sin θ).',
        successMsg: 'Benar! Gunakan sin θ = Depan per Miring.',
      },
      {
        title: 'Langkah 3 dari 3 // Substitusi & Cari Sudut Depresi θ',
        prompt: 'Hitung nilai sin θ dan tentukan sudut luncur θ:',
        slots: [
          { key: 'val', label: 'sin θ = \\frac{12}{24} = [ ? ]', options: ['\\frac{1}{2}', '\\frac{1}{2}\\sqrt{2}', '\\frac{1}{2}\\sqrt{3}'], correct: '\\frac{1}{2}' },
          { key: 'deg', label: 'Sudut depresi θ = [ ? ]', options: ['15°', '30°', '45°', '60°'], correct: '30°' },
        ],
        hint: '12 dibagi 24 sama dengan \\frac{1}{2}. Sudut lancip yang nilai sin-nya \\frac{1}{2} adalah 30°.',
        successMsg: 'Kemiringan tongkat 30° siap! Tekan tombol MELUNCUR!',
      },
    ],
  },
  {
    id: 5,
    title: 'PERTARUNGAN 5 // PANAH ENERGI KEMBAR KAELA',
    bg: '/assets/bg-s3-bos-halaman49sd51.jpg',
    narrative:
      'Robot golem raksasa menembakkan dua roket sekaligus dari sektor depan (−90° < θ < 90°, θ ≠ 0°), satu dari atas dan satu dari bawah. Sensor menangkap persamaan: \\frac{sin θ}{tan θ} = \\frac{1}{2}\\sqrt{2}.',
    question: 'Sederhanakan persamaan sensor lalu tentukan kedua sudut tembak panah energi dalam radian!',
    actionLabel: 'LEPASKAN PANAH ENERGI',
    victoryText: 'BLARR! Panah kembar +\\frac{1}{4}π dan −\\frac{1}{4}π meledakkan kedua roket!',
    steps: [
      {
        title: 'Langkah 1 dari 3 // Pilih Sektor & 2 Modul Rumus',
        prompt: 'Identifikasi sektor ancaman dan 2 modul pengurai persamaan roket kembar:',
        slots: [
          { key: 'sec', label: 'Sektor datang roket: [ ? ]', options: ['0°–180°', '−90° sampai 90°', '90°–270°'], correct: '−90° sampai 90°' },
          { key: 'id', label: 'Modul Identitas: [ ? ]', options: ['sin^{2}θ + cos^{2}θ = 1', 'tan θ = \\frac{sin θ}{cos θ}'], correct: 'tan θ = \\frac{sin θ}{cos θ}' },
          { key: 'mir', label: 'Modul Cermin Kembar: [ ? ]', options: ['Cermin Sumbu-X: cos(−θ) = cos θ', 'Cermin Sumbu-Y: sin(180° − θ) = sin θ'], correct: 'Cermin Sumbu-X: cos(−θ) = cos θ' },
        ],
        hint: 'Untuk menyederhanakan tan θ gunakan identitas perbandingan \\frac{sin θ}{cos θ}, dan sektor atas-bawah (−90° sampai 90°) menggunakan Cermin Sumbu-X.',
        successMsg: 'Modul pengurai sensor roket terkunci!',
      },
      {
        title: 'Langkah 2 dari 3 // Substitusi Identitas Perbandingan',
        prompt: 'Sederhanakan \\frac{sin θ}{tan θ} = sin θ × [ kebalikan tan θ ]:',
        slots: [
          {
            key: 'flip',
            label: 'sin θ × [ ? ]',
            options: ['\\frac{cos θ}{sin θ}', '\\frac{sin θ}{cos θ}', '\\frac{1}{sin θ}'],
            correct: '\\frac{cos θ}{sin θ}',
          },
          { key: 'res', label: 'Hasil sederhana = [ ? ] = \\frac{1}{2}\\sqrt{2}', options: ['cos θ', 'sin θ', '\\frac{1}{cos θ}'], correct: 'cos θ' },
        ],
        hint: 'Membagi dengan \\frac{sin θ}{cos θ} sama dengan mengalikan dengan \\frac{cos θ}{sin θ}, sehingga sin θ saling meniadakan.',
        successMsg: 'Sederhana! Didapat cos θ = \\frac{1}{2}\\sqrt{2}.',
      },
      {
        title: 'Langkah 3 dari 3 // Sudut Atas (θ₁) & Bawah (θ₂) dalam Radian',
        prompt: 'Cari nilai derajat serta bentuk radian untuk bidikan atas (+) dan bawah (−):',
        slots: [
          { key: 'd1', label: 'Roket Atas (Kuadran I) = [ ? ]', options: ['30°', '45°', '60°'], correct: '45°' },
          { key: 'r1', label: 'Bidikan Atas (θ_{1}) = [ ? ]', options: ['+\\frac{1}{6}π rad', '+\\frac{1}{4}π rad', '+\\frac{1}{3}π rad'], correct: '+\\frac{1}{4}π rad' },
          { key: 'r2', label: 'Bidikan Bawah (θ_{2}) = [ ? ]', options: ['−\\frac{1}{6}π rad', '−\\frac{1}{4}π rad', '−\\frac{1}{3}π rad'], correct: '−\\frac{1}{4}π rad' },
        ],
        hint: 'cos 45° = \\frac{1}{2}\\sqrt{2}. Karena fungsi cos bernilai sama pada sudut negatif, bidikan kedua adalah −45° = −\\frac{1}{4}π rad.',
        successMsg: 'Kedua sudut roket terkunci! Tekan LEPASKAN PANAH ENERGI!',
      },
    ],
  },
  {
    id: 6,
    title: 'PERTARUNGAN 6 // BIDIKAN DEPRESI KE INTI GOLEM',
    bg: '/assets/bg-s3-bos-halaman54sd55.jpg',
    narrative:
      'Kaela melompat tinggi menghindari gelombang kejut lantai hingga berada tepat 3\\sqrt{3} m di atas kepala robot golem. Sambil melayang, panah energinya mengunci inti robot pada sudut depresi 60°.',
    question: 'Hitung jarak lintasan lurus anak panah (r) dari posisi Kaela menuju inti kepala robot golem!',
    actionLabel: 'LEPASKAN PANAH',
    victoryText: 'BLARR! Panah menempuh jarak tepat 6 m dan menghancurkan inti robot golem!',
    steps: [
      {
        title: 'Langkah 1 dari 3 // Data & Pemilihan Perbandingan',
        prompt: 'Lengkapi data segitiga bidikan dan pilih rumus perbandingan untuk mencari jarak miring r:',
        slots: [
          { key: 'deg', label: 'Sudut depresi θ = [ ? ]', options: ['30°', '45°', '60°'], correct: '60°' },
          { key: 'h', label: 'Beda ketinggian (Depan) = [ ? ] m', options: ['3', '3\\sqrt{3}', '6'], correct: '3\\sqrt{3}' },
          {
            key: 'fn',
            label: 'Rumus mencari Miring (r) = [ ? ]',
            options: [
              'sin θ = \\frac{\\text{Depan}}{\\text{Miring}}',
              'cos θ = \\frac{\\text{Samping}}{\\text{Miring}}',
              'tan θ = \\frac{\\text{Depan}}{\\text{Samping}}',
            ],
            correct: 'sin θ = \\frac{\\text{Depan}}{\\text{Miring}}',
          },
        ],
        hint: 'Diketahui sisi Depan (3\\sqrt{3} m) dan ditanya sisi Miring (r), maka gunakan sin θ.',
        successMsg: 'Rumus sinus terpilih dengan data Depan = 3\\sqrt{3} m dan θ = 60°.',
      },
      {
        title: 'Langkah 2 dari 3 // Substitusi Nilai sin 60°',
        prompt: 'Ganti sin 60° dengan nilai sudut istimewanya dan lengkapi pembilangnya:',
        slots: [
          { key: 'sval', label: 'sin 60° = [ ? ]', options: ['\\frac{1}{2}', '\\frac{1}{2}\\sqrt{2}', '\\frac{1}{2}\\sqrt{3}'], correct: '\\frac{1}{2}\\sqrt{3}' },
          { key: 'num', label: 'Sama dengan \\frac{[ ? ]}{r}', options: ['3', '3\\sqrt{3}', '6\\sqrt{3}'], correct: '3\\sqrt{3}' },
        ],
        hint: 'Nilai sin 60° adalah \\frac{1}{2}\\sqrt{3}, dan sisi depan bidikan adalah 3\\sqrt{3}.',
        successMsg: 'Persamaan terbentuk: \\frac{1}{2}\\sqrt{3} = \\frac{3\\sqrt{3}}{r}.',
      },
      {
        title: 'Langkah 3 dari 3 // Hitung Panjang Lintasan r',
        prompt: 'Susun ulang persamaan r = \\frac{3\\sqrt{3}}{[ ? ]} untuk menemukan nilai r:',
        slots: [
          { key: 'den', label: 'Penyebut pembagi = [ ? ]', options: ['\\frac{1}{2}', '\\frac{1}{2}\\sqrt{3}', '\\sqrt{3}'], correct: '\\frac{1}{2}\\sqrt{3}' },
          { key: 'ans', label: 'Jarak lintasan lurus panah r = [ ? ]', options: ['3 m', '6 m', '9 m', '12 m'], correct: '6 m' },
        ],
        hint: 'Pada \\frac{3\\sqrt{3}}{\\frac{1}{2}\\sqrt{3}}, nilai \\sqrt{3} saling mencoret sehingga tersisa 3 dibagi \\frac{1}{2} = 6 m.',
        successMsg: 'Jarak 6 m terkunci di inti golem! Tekan LEPASKAN PANAH!',
      },
    ],
  },
  {
    id: 7,
    title: 'PERTARUNGAN 7 // TEBASAN PEDANG ENERGI KAELA',
    bg: '/assets/bg-s3-bos-halaman58sd59.jpg',
    narrative:
      'Dua robot pedang menyerbu Kaela bersamaan dari sektor depan 0° ≤ θ ≤ 180°. Radar tongkat mendeteksi posisi keduanya memenuhi persamaan: 2 sin θ − 1 = 0.',
    question: 'Selesaikan persamaan dalam radian lalu hitung lebar busur sapuan (Δθ = θ₂ − θ₁) untuk menebas kedua robot sekaligus!',
    actionLabel: 'TEBAS SEKARANG',
    victoryText: 'Ayunan pedang energi selebar \\frac{2}{3}π rad menyapu bersih kedua robot!',
    steps: [
      {
        title: 'Langkah 1 dari 4 // Identifikasi & Pilih 2 Modul Tebasan',
        prompt: 'Tentukan sektor sergapan dan 2 modul untuk mengaktifkan Pedang Energi:',
        slots: [
          { key: 'sec', label: 'Sektor sergapan: [ ? ]', options: ['0°–90°', '0°–180°', '−90° sampai 90°'], correct: '0°–180°' },
          { key: 'mir', label: 'Modul Cermin: [ ? ]', options: ['Cermin Sumbu-X: cos(−θ) = cos θ', 'Cermin Sumbu-Y: sin(180° − θ) = sin θ'], correct: 'Cermin Sumbu-Y: sin(180° − θ) = sin θ' },
          { key: 'arc', label: 'Rumus Lebar Sapuan Busur: [ ? ]', options: ['Δθ = θ_{2} − θ_{1}', 'Δθ = θ_{2} + θ_{1}'], correct: 'Δθ = θ_{2} − θ_{1}' },
        ],
        hint: 'Karena robot datang di sektor 0°–180° dan persamaan memuat sin θ, pakai Cermin Sumbu-Y serta selisih Δθ = θ₂ − θ₁.',
        successMsg: 'Modul sapuan pedang energi terpasang!',
      },
      {
        title: 'Langkah 2 dari 4 // Pindah Ruas 2 sin θ − 1 = 0',
        prompt: 'Tentukan nilai sin θ lalu temukan sudut kedua robot dalam derajat:',
        slots: [
          { key: 'sinv', label: '2 sin θ = 1 ⇒ sin θ = [ ? ]', options: ['\\frac{1}{2}', '\\frac{1}{2}\\sqrt{2}', '\\frac{1}{2}\\sqrt{3}'], correct: '\\frac{1}{2}' },
          { key: 't1', label: 'Robot 1 (Kuadran I): θ_{1} = [ ? ]', options: ['30°', '45°', '60°'], correct: '30°' },
          { key: 't2', label: 'Robot 2 (Kuadran II): θ_{2} = [ ? ]', options: ['120°', '135°', '150°'], correct: '150°' },
        ],
        hint: 'Nilai sinus yang sama muncul pada pasangan sudut di Kuadran I dan II. Gunakan cermin sumbu-Y, lalu hitung kedua sudut dari persamaan.',
        successMsg: 'Kedua posisi radar berhasil dikunci di Kuadran I dan II.',
      },
      {
        title: 'Langkah 3 dari 4 // Konversi Kedua Sudut ke Radian',
        prompt: 'Ubah 30° dan 150° ke radian dengan mengalikan \\frac{π}{180°}:',
        slots: [
          { key: 'r1', label: 'Posisi Robot 1 (θ_{1}) = [ ? ]', options: ['\\frac{1}{6}π rad', '\\frac{1}{4}π rad', '\\frac{1}{3}π rad'], correct: '\\frac{1}{6}π rad' },
          { key: 'r2', label: 'Posisi Robot 2 (θ_{2}) = [ ? ]', options: ['\\frac{2}{3}π rad', '\\frac{3}{4}π rad', '\\frac{5}{6}π rad'], correct: '\\frac{5}{6}π rad' },
        ],
        hint: '30° = \\frac{1}{6}π rad, sehingga 150° = 5 × 30° = \\frac{5}{6}π rad.',
        successMsg: 'Kaela siap menebas dari \\frac{1}{6}π rad sampai \\frac{5}{6}π rad!',
      },
      {
        title: 'Langkah 4 dari 4 // Hitung Lebar Busur Sapuan Δθ',
        prompt: 'Kurangkan θ₂ − θ₁ lalu sederhanakan pecahannya:',
        slots: [
          { key: 'raw', label: 'Δθ = \\frac{5}{6}π − \\frac{1}{6}π = [ ? ]', options: ['\\frac{4}{6}π rad', '\\frac{6}{6}π rad', '\\frac{3}{6}π rad'], correct: '\\frac{4}{6}π rad' },
          { key: 'simp', label: 'Sederhana: Δθ = [ ? ]', options: ['\\frac{1}{3}π rad', '\\frac{1}{2}π rad', '\\frac{2}{3}π rad'], correct: '\\frac{2}{3}π rad' },
        ],
        hint: '\\frac{4}{6} disederhanakan dengan membagi pembilang dan penyebut oleh 2 menjadi \\frac{2}{3}.',
        successMsg: 'Lebar sapuan \\frac{2}{3}π rad siap! Tekan tombol TEBAS SEKARANG!',
      },
    ],
  },
];

// ============================================================================
// KOMPONEN PANEL PERTARUNGAN INTERAKTIF (MULTI-STEP WORKSHEET)
// ============================================================================

const BossBattlePanel: React.FC<{
  battle: BossBattleChallenge;
  totalBattles: number;
  onBattleVictory: () => void;
  onBattleDefeated: () => void;
}> = ({ battle, totalBattles, onBattleVictory, onBattleDefeated }) => {
  const [subStep, setSubStep] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string; warningPopup?: boolean } | null>(null);
  const [allStepsDone, setAllStepsDone] = useState<boolean>(false);
  const [fired, setFired] = useState<boolean>(false);
  const [hpDrained, setHpDrained] = useState<boolean>(false);
  const defeatTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (defeatTimerRef.current !== null) window.clearTimeout(defeatTimerRef.current);
    setSubStep(0);
    setAnswers({});
    setFeedback(null);
    setAllStepsDone(false);
    setFired(false);
    setHpDrained(false);
    return () => {
      if (defeatTimerRef.current !== null) window.clearTimeout(defeatTimerRef.current);
    };
  }, [battle.id]);

  const activeStep = battle.steps[subStep];
  const allFilled = activeStep.slots.every((sl) => Boolean(answers[sl.key]));

  const handleCheckStep = () => {
    // Cek terlebih dahulu apakah ada nilai pemicu peringatan khusus (seperti memilih 30° di Pertarungan 2)
    for (const sl of activeStep.slots) {
      const chosen = answers[sl.key];
      if (chosen && sl.specialAlerts?.[chosen]) {
        playSfx('error');
        setFeedback({
          ok: false,
          msg: sl.specialAlerts[chosen],
          warningPopup: true,
        });
        return;
      }
    }

    const wrong = activeStep.slots.find((sl) => answers[sl.key] !== sl.correct);
    if (wrong) {
      playSfx('error');
      setFeedback({ ok: false, msg: activeStep.hint });
      return;
    }

    playSfx('quiz-success');
    setFeedback({ ok: true, msg: activeStep.successMsg });

    if (subStep + 1 < battle.steps.length) {
      setTimeout(() => {
        setSubStep((s) => s + 1);
        setAnswers({});
        setFeedback(null);
      }, 650);
    } else {
      setAllStepsDone(true);
    }
  };

  return (
    <div className="relative bg-[#050B17]/88 border border-[#E879F9]/65 holo-shell p-4 sm:p-6 backdrop-blur-md shadow-[0_0_45px_rgba(4,9,20,0.8)] overflow-hidden">
      <HoloPanelFX accent="magenta" />
      <HudCorners color="magenta" size="md" />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#E879F9]/35 pb-2.5 mb-3">
        <div className="flex items-center gap-2">
          <Swords className="w-5 h-5 text-[#E879F9] shrink-0" />
          <h2 className="font-heading font-bold text-sm sm:text-base lg:text-lg text-[#FFFFFF]">
            {battle.title}
          </h2>
        </div>
        <span className="px-2.5 py-0.5 bg-[#3B0764] border border-[#E879F9] font-tech text-xs text-[#F5D0FE] font-bold">
          PERTARUNGAN {battle.id} / {totalBattles}
        </span>
      </div>

      {/* Ringkasan Cerita & Pertanyaan */}
      <div className="relative z-10 bg-[#081224]/85 border border-[#22D3EE]/35 p-3 sm:p-3.5 mb-3.5 space-y-1.5">
        <div className="font-body text-xs sm:text-sm text-[#E0F2FE] leading-relaxed">
          <EquationText text={battle.narrative} />
        </div>
        <div className="font-body text-xs sm:text-sm text-[#FFFFFF] font-semibold">
          <span className="text-[#F5D0FE]">Misi: </span>
          <EquationText text={battle.question} />
        </div>
      </div>

      {/* Indikator Langkah */}
      <div className="relative z-10 flex items-center gap-1.5 mb-3">
        {battle.steps.map((st, idx) => (
          <div
            key={st.title}
            className={`flex-1 h-2 rounded-full transition-all ${
              idx < subStep || allStepsDone
                ? 'bg-[#34D399]'
                : idx === subStep
                  ? 'bg-[#22D3EE]'
                  : 'bg-[#1E293B]'
            }`}
          />
        ))}
      </div>

      <div className="relative z-10 mb-3 border border-[#FB7185]/45 bg-[#1A0B18]/85 px-3 py-2">
        <div className="flex items-center justify-between gap-2 font-tech text-[10px] sm:text-xs font-bold text-[#FBCFE8]">
          <span>HP TARGET // PERTARUNGAN {battle.id}</span>
          <span>{fired ? '0%' : '100%'}</span>
        </div>
        <div className="mt-1.5 h-2 overflow-hidden rounded-full border border-[#FB7185]/50 bg-[#040914]">
          <div
            className="h-full bg-gradient-to-r from-[#FB7185] to-[#E879F9] transition-[width] duration-700 ease-out"
            style={{ width: fired ? '0%' : '100%' }}
          />
        </div>
      </div>

      {!fired ? (
        <div className="relative z-10 space-y-3">
          <div className="bg-[#081224]/85 border border-[#E879F9]/45 p-3.5 sm:p-4 space-y-3">
            <div className="font-tech text-xs text-[#67E8F9] font-bold uppercase tracking-wider">
              {activeStep.title}
            </div>
            <div className="font-body text-xs sm:text-sm text-[#FFFFFF]">
              <EquationText text={activeStep.prompt} />
            </div>

            <div className="space-y-3">
              {activeStep.slots.map((slot) => (
                <div key={slot.key} className="bg-[#040914] border border-[#22D3EE]/35 p-3 space-y-2">
                  <div className="font-body text-xs sm:text-sm text-[#FFFFFF] font-semibold">
                    <EquationText
                      text={slot.label.replace('[ ? ]', answers[slot.key] ? `[ ${answers[slot.key]} ]` : '[ ... ]')}
                    />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {slot.options.map((opt) => {
                      const active = answers[slot.key] === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={allStepsDone}
                          onClick={() => {
                            playSfx('symbol-tap');
                            setAnswers((prev) => ({ ...prev, [slot.key]: opt }));
                            setFeedback(null);
                          }}
                          className={`cursor-pointer px-3 py-1.5 text-xs sm:text-sm font-body font-bold border flex items-center justify-center transition-all ${
                            active
                              ? 'bg-[#22D3EE] text-[#040914] border-[#FFFFFF] shadow-[0_0_12px_rgba(34,211,238,0.5)]'
                              : 'bg-[#0B1730] text-[#FFFFFF] border-[#22D3EE]/40 hover:border-[#22D3EE]'
                          }`}
                        >
                          <EquationText text={opt} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {feedback && (
            <div
              className={`p-3.5 border holo-card text-xs sm:text-sm font-body flex items-start gap-2.5 ${
                feedback.ok
                  ? 'bg-[#064E3B] border-[#34D399] text-[#FFFFFF]'
                  : feedback.warningPopup
                    ? 'bg-[#7F1D1D] border-[#FBBF24] text-[#FEF3C7] shadow-[0_0_24px_rgba(251,191,36,0.35)]'
                    : 'bg-[#4C0519] border-[#FB7185] text-[#FFFFFF]'
              }`}
            >
              {feedback.warningPopup ? (
                <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-[#FBBF24]" />
              ) : (
                <HelpCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#FDE68A]" />
              )}
              <EquationText text={feedback.msg} />
            </div>
          )}

          {!allStepsDone ? (
            <button
              type="button"
              disabled={!allFilled}
              onClick={handleCheckStep}
              className="space-btn cursor-pointer disabled:opacity-40 w-full py-3 bg-[#3978F6] hover:bg-[#22D3EE] text-[#FFFFFF] hover:text-[#040914] font-ui font-bold text-xs sm:text-sm tracking-wider"
            >
              {subStep + 1 < battle.steps.length ? 'VERIFIKASI LANGKAH BERIKUTNYA' : 'KUNCI PERHITUNGAN'}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                playSfx('boss-hit');
                setFired(true);
                onBattleDefeated();
                defeatTimerRef.current = window.setTimeout(() => setHpDrained(true), 720);
              }}
              className="space-btn cursor-pointer w-full py-3.5 bg-[#D946EF] hover:bg-[#22D3EE] text-[#FFFFFF] hover:text-[#040914] font-heading font-extrabold text-sm sm:text-base tracking-widest flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(217,70,239,0.65)] animate-pulse"
            >
              <Zap className="w-5 h-5" />
              <span>{battle.actionLabel}</span>
            </button>
          )}
        </div>
      ) : (
        <div className="relative z-10 bg-[#064E3B] border border-[#34D399] p-4 sm:p-5 text-center space-y-3">
          <div className="font-tech text-xs sm:text-sm font-bold tracking-wider text-[#A7F3D0]">
            TARGET PERTARUNGAN {battle.id} DIKALAHKAN — HP 0%
          </div>
          <div className="font-heading font-bold text-sm sm:text-lg text-[#FFFFFF]">
            <EquationText text={battle.victoryText} />
          </div>
          {hpDrained ? (
            <button
              type="button"
              onClick={onBattleVictory}
              className="space-btn cursor-pointer px-6 py-2.5 bg-[#10B981] hover:bg-[#FFFFFF] text-[#040914] font-ui font-bold text-xs sm:text-sm tracking-wider inline-flex items-center gap-1.5 animate-pulse"
            >
              <span>LANJUTKAN CERITA</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <div className="font-tech text-[10px] text-[#A7F3D0]">MEMASTIKAN HP TARGET TELAH KOSONG…</div>
          )}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// ALUR UTAMA BOSS STAGE (/boss): SLIDE 145-206 / PDF HALAMAN 30-69
// ============================================================================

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
      battle: BossBattleChallenge;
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
    text: 'Kaela, kamu turun ke bawah. Halangi robot-robot yang mendekati Ruang Kontrol Utama aku akan membuka paksa dari dalam!',
  },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman30.jpg',
    speaker: 'KAELA',
    text: 'Baik, Kel. Hati-hati para teroris itu tidak akan meremehkan kita!',
  },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman31.jpg', pureImage: true },
  { kind: 'battle', battle: BOSS_BATTLES[0] },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman34.jpg',
    speaker: 'NARASI',
    text: 'PYAR! Mikael berhasil menghancurkan kaca Ruang Kontrol Utama! Di hadapannya sekarang, banyak teroris menghadang.',
  },
  { kind: 'battle', battle: BOSS_BATTLES[1] },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman37.jpg', pureImage: true },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman38.jpg',
    speaker: 'NARASI',
    text: 'Mikael meluncur menghindari tembakan beruntun dari atas! Dua teroris bersenjata berat muncul serentak di balkon kiri dan kanan atas.',
  },
  { kind: 'battle', battle: BOSS_BATTLES[2] },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman42.jpg', pureImage: true },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman43.jpg',
    speaker: 'NARASI',
    text: 'Mikael menuju panel kendali ruang kontrol! Di sisi lain, Kaela bersiap turun ke arena bawah.',
  },
  { kind: 'battle', battle: BOSS_BATTLES[3] },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman47.jpg', pureImage: true },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman48.jpg', pureImage: true },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman49sd51.jpg', pureImage: true },
  { kind: 'battle', battle: BOSS_BATTLES[4] },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman52.jpg', pureImage: true },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman52.jpg',
    speaker: 'NARASI',
    text: 'BLARR! Panah energi Kaela tepat menghancurkan kedua roket tersebut! Hati-hati robot golem menggerung marah!',
  },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman53.jpg',
    speaker: 'KAELA',
    text: 'Awas! Robot golem menghantam lantai dan melepaskan gelombang energi! Saatnya melompat tinggi membidik kepalanya!',
  },
  { kind: 'battle', battle: BOSS_BATTLES[5] },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman56.jpg', pureImage: true },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman57.jpg',
    speaker: 'NARASI',
    text: 'BLARR! Robot golem berhasil diatasi! Namun di belakang Kaela muncul dua robot pedang bersenjata busur energi pun berubah menjadi Pedang Energi!',
  },
  { kind: 'battle', battle: BOSS_BATTLES[6] },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman60.jpg', pureImage: true },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman61.jpg',
    speaker: 'KAELA',
    text: 'Kita berhasil mengalahkan semua robot! Ayo menuju ke pintu Ruang Kontrol Utama Mikael sudah menunggu di sana!',
  },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman62.jpg',
    speaker: 'MIKAEL',
    text: 'El, sistem utama sudah di tangan kita! Apa kamu tahu tombol untuk membuka ruang tahanan?',
  },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman62.jpg',
    speaker: 'KAELA',
    text: 'Itu tombolnya, Kel, yang berwarna biru! Ayo kita tekan bersama-sama!',
  },
  { kind: 'prison_button', bg: '/assets/bg-s3-bos-halaman63.jpg' },
  { kind: 'scene', bg: '/assets/bg-s3-bos-halaman64.jpg', pureImage: true },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman65.jpg',
    speaker: 'PROF. SEAN',
    text: 'Kaela, Mikael, terima kasih banyak! Kalian sungguh hebat berhasil mengalahkan semua teroris di sini dan melewati berbagai rintangan. Penjaga, tolong amankan seluruh pelaku agar dihukum seadil-adilnya!',
  },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman66.jpg',
    speaker: 'MIKAEL',
    text: 'Terima kasih kembali, Prof. Buku yang Anda taruh di gudang juga sangat membantu kami.',
  },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman67.jpg',
    speaker: 'JENDERAL',
    text: 'Mikael, Kaela, kalian berhasil! Sebagai balasannya, kalian akan mendapatkan gelar kehormatan karena berhasil mempertahankan pusat energi terbesar negara ini. Selamat!',
  },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman68.jpg',
    speaker: 'MIKAEL',
    text: 'Ternyata belajar di sekolah itu sangat berguna ya, El. Andai saja aku tidak serius mendengarkan pelajaran, aku mungkin tidak akan selamat di kilang ini. Makasih banyak, El.',
  },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman68.jpg',
    speaker: 'KAELA',
    text: 'Tuh kan, apa aku bilang! Setelah ini, jangan malas belajar lagi, ya!',
  },
  {
    kind: 'scene',
    bg: '/assets/bg-s3-bos-halaman69.jpg',
    speaker: 'KAELA & MIKAEL',
    text: 'Kalian luar biasa. Kalian telah membantu petualangan Mikael dan Kaela dengan baik. Sampai jumpa di petualangan berikutnya — TAMAT!',
  },
];

const readBossResumeStep = () => {
  try {
    const saved = localStorage.getItem('trigoverse_boss_step');
    const version = localStorage.getItem('trigoverse_boss_step_v2');
    const oldStep = saved === null ? null : Number(saved);
    if (version !== '2' && oldStep !== null && Number.isInteger(oldStep) && oldStep >= 14) {
      const migratedStep = oldStep === 14 ? 14 : oldStep === 15 ? 16 : oldStep + 2;
      localStorage.setItem('trigoverse_boss_step', String(migratedStep));
    }
    localStorage.setItem('trigoverse_boss_step_v2', '2');
  } catch {
    // Lanjutkan dari langkah awal jika penyimpanan lokal tidak dapat diakses.
  }
  return readStorageStep('trigoverse_boss_step', BOSS_STEPS.length);
};

export const BossStage: React.FC = () => {
  const navigate = useNavigate();
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [currentBattleDefeated, setCurrentBattleDefeated] = useState<boolean>(false);
  const [resumeStep, setResumeStep] = useState<number>(() =>
    readBossResumeStep()
  );
  const [prisonActivated, setPrisonActivated] = useState<boolean>(false);
  const [displayedText, setDisplayedText] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    stopBgm();
  }, []);

  useEffect(() => {
    if (prisonActivated) playSfx('victory');
  }, [prisonActivated]);

  useEffect(() => {
    if (stepIdx > 0) {
      const nextBest = Math.max(stepIdx, resumeStep);
      writeStorageValue('trigoverse_boss_step', String(nextBest));
      if (nextBest > resumeStep) setResumeStep(nextBest);
    }
  }, [stepIdx, resumeStep]);

  useEffect(() => {
    setCurrentBattleDefeated(false);
  }, [stepIdx]);

  const current = BOSS_STEPS[stepIdx] ?? BOSS_STEPS[0];
  const currentBg = current.kind === 'battle' ? current.battle.bg : current.bg;

  useEffect(() => {
    if (current.kind === 'battle' || current.kind === 'prison_button' || current.pureImage) {
      playSfx('holo-open');
    }
  }, [stepIdx, current]);

  useEffect(() => {
    stopTypewriter();
    if (timerRef.current) clearTimeout(timerRef.current);
    if (current.kind !== 'scene' || current.pureImage || !current.text) {
      setDisplayedText('');
      setIsTyping(false);
      return;
    }
    const full = current.text;
    let idx = 0;
    let typewriterTick = 0;
    setDisplayedText('');
    setIsTyping(true);

    const tick = () => {
      idx = advanceTypingIndex(full, idx);
      typewriterTick += 1;
      if (typewriterTick % 3 === 1) playSfx('typewriter');
      if (idx >= full.length) {
        stopTypewriter();
        setDisplayedText(full);
        setIsTyping(false);
      } else {
        setDisplayedText(full.slice(0, idx));
        timerRef.current = setTimeout(tick, 20);
      }
    };
    timerRef.current = setTimeout(tick, 20);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      stopTypewriter();
    };
  }, [stepIdx, current]);

  const completedBattles = BOSS_STEPS.slice(0, stepIdx).filter((s) => s.kind === 'battle').length;
  const totalBattles = BOSS_BATTLES.length;
  const currentBattleDamage = current.kind === 'battle' && currentBattleDefeated ? 1 : 0;
  const bossHp = Math.max(0, Math.round(((totalBattles - completedBattles - currentBattleDamage) / totalBattles) * 100));

  const goNext = () => {
    playSfx('dialogue-next');
    if (current.kind === 'scene' && !current.pureImage && current.text && isTyping) {
      if (timerRef.current) clearTimeout(timerRef.current);
      setDisplayedText(current.text);
      setIsTyping(false);
      return;
    }
    if (stepIdx + 1 < BOSS_STEPS.length) {
      setStepIdx((i) => i + 1);
    } else {
      localStorage.setItem('trigoverse_progress', '5');
      writeStorageValue('trigoverse_boss_step', '0');
      navigate('/quotes');
    }
  };

  const badge = current.kind === 'scene' ? getSpeakerBadge(current.speaker) : null;

  return (
    <div
      onClick={current.kind === 'scene' ? goNext : undefined}
      className={`w-full h-[100dvh] relative overflow-y-auto overflow-x-hidden bg-[#040914] text-[#FFFFFF] flex flex-col justify-between select-none ${current.kind === 'scene' ? 'cursor-pointer' : 'p-3 sm:p-5 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))]'}`}
    >
      <SpaceCyberStyles />
      {current.kind === 'scene' && current.pureImage && (
        <>
          <img src={current.bg} alt="" className="fixed inset-0 z-0 h-full w-full object-cover pointer-events-none" />
          <div className="fixed inset-0 z-0 bg-[#040914]/10 pointer-events-none" />
        </>
      )}
      {!(current.kind === 'scene' && current.pureImage) && (
        <>
          <img
            src={currentBg}
            alt=""
            className="fixed inset-0 w-full h-full object-cover opacity-100 pointer-events-none transition-all duration-500 z-0"
          />
          <div className="fixed inset-0 bg-gradient-to-t from-[#040914]/55 via-[#040914]/10 to-[#040914]/10 pointer-events-none z-0" />
        </>
      )}

      <header onClick={(event) => event.stopPropagation()} className={`relative z-20 shrink-0 flex flex-wrap items-center justify-between gap-2 border-b border-[#E879F9]/45 bg-[#040914]/80 backdrop-blur-md rounded-sm ${current.kind === 'scene' ? 'w-full px-3 pb-2.5 pt-[max(0.65rem,env(safe-area-inset-top))] lg:px-5 lg:pt-5' : 'px-3 pt-2 pb-2.5'}`}>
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

      <main className={current.kind === 'scene' && current.pureImage
        ? 'relative z-10 flex-1 w-full min-h-0 py-2'
        : current.kind === 'scene'
          ? 'relative z-30 mt-auto w-[95%] max-w-4xl mx-auto flex items-end gap-3 lg:gap-4 pb-1.5'
          : 'relative z-10 max-w-4xl mx-auto w-full my-auto py-3'}>
        {current.kind === 'battle' ? (
          <BossBattlePanel
            battle={current.battle}
            totalBattles={totalBattles}
            onBattleVictory={goNext}
            onBattleDefeated={() => setCurrentBattleDefeated(true)}
          />
        ) : current.kind === 'prison_button' ? (
          <div className="min-h-[64vh] flex flex-col items-center justify-end gap-4 pb-6">
            <div className="bg-[#050B17]/88 border border-[#22D3EE]/70 holo-shell p-5 text-center max-w-md w-full shadow-[0_0_40px_rgba(34,211,238,0.4)]">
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
          <div className="h-full w-full" aria-hidden="true" />
        ) : (
          <>
            {badge?.side === 'left' && badge.avatar && (
              <img
                src={badge.avatar}
                alt={current.speaker}
                className="hidden lg:block w-28 h-28 holo-card border-2 border-[#48DFFF] bg-[#0B1426] object-cover object-top shadow-[0_0_24px_rgba(72,223,255,0.3)] shrink-0"
              />
            )}

            <div className={`relative flex-1 bg-[#091326]/85 backdrop-blur-md text-[#FFFFFF] p-3.5 sm:p-5 lg:p-6 holo-card border shadow-[0_12px_36px_rgba(7,14,28,0.65)] max-h-[45dvh] overflow-y-auto ${badge?.border ?? 'border-[#D946EF]/55'}`}>
              <HudCorners color={badge?.corner ?? 'magenta'} />
              <div className="relative z-10 flex items-center justify-between gap-2 border-b border-[#FFFFFF]/15 pb-1.5 mb-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  {badge?.avatar && (
                    <img
                      src={badge.avatar}
                      alt={current.speaker}
                      className={`lg:hidden w-9 h-9 sm:w-11 sm:h-11 holo-card border bg-[#070E1C] object-cover object-top shrink-0 ${badge.side === 'left' ? 'border-[#48DFFF]' : 'border-[#D946EF]'}`}
                    />
                  )}
                  <span className={`font-heading font-bold text-xs sm:text-sm lg:text-base tracking-wider uppercase ${badge?.side === 'right' ? 'text-[#F5D0FE]' : 'text-[#48DFFF]'}`}>
                    {current.speaker ?? 'NARASI'}
                  </span>
                </div>
                <span className="font-tech text-[10px] sm:text-xs text-[#CBD5E1] shrink-0 tracking-widest">
                  COMM-LINK // {badge?.side === 'right' ? 'CH-02' : 'CH-01'}
                </span>
              </div>
              <div className="relative z-10 font-body text-[13px] sm:text-sm lg:text-base leading-relaxed text-[#FFFFFF] min-h-[44px]">
                <EquationText text={displayedText} />
                {isTyping && <span className="inline-block w-1.5 sm:w-2 h-3.5 sm:h-4 ml-1 bg-[#48DFFF] animate-pulse align-middle" />}
              </div>
            </div>

            {badge?.side === 'right' && badge.avatar && (
              <img
                src={badge.avatar}
                alt={current.speaker}
                className="hidden lg:block w-28 h-28 holo-card border-2 border-[#D946EF] bg-[#0B1426] object-cover object-top shadow-[0_0_24px_rgba(217,70,239,0.3)] shrink-0"
              />
            )}
          </>
        )}
      </main>
      {current.kind === 'scene' && (
        <div className="relative z-40 shrink-0 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:pb-4 pt-1 flex justify-center pointer-events-none">
          <span className="text-white/85 bg-[#070E1C]/80 border border-[#48DFFF]/30 px-3.5 py-0.5 holo-card text-[10px] lg:text-xs font-tech tracking-widest animate-pulse">
            {current.pureImage
              ? 'KLIK LAYAR UNTUK MELANJUTKAN'
              : isTyping
                ? 'KLIK LAYAR UNTUK PERCEPAT TEKS'
                : 'KLIK LAYAR UNTUK MELANJUTKAN'}
          </span>
        </div>
      )}
    </div>
  );
};
