import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Crosshair,
  Eye,
  Heart,
  HelpCircle,
  Lock,
  RotateCcw,
  RotateCw,
  Shield,
  Sparkles,
  Unlock,
  Zap,
} from 'lucide-react';
import { playSfx } from '../utils/soundEffects';
import { HoloPanelFX, HudCorners, MathText } from './DummyScreens';

export interface SectorModuleProps {
  onComplete: () => void;
  onContinue?: () => void;
  initialCompleted?: boolean;
}

// ============================================================================
// 1. SIMULASI 1 (HALAMAN 4-9): ASAL-USUL NILAI RADIAN (6 LANGKAH INTERAKTIF)
// ============================================================================

const ROPE_SEGMENTS = [
  { idx: 1, start: 0, end: 1, color: '#48DFFF', glow: 'rgba(72,223,255,0.5)', label: '1 tali' },
  { idx: 2, start: 1, end: 2, color: '#38BDF8', glow: 'rgba(56,189,248,0.5)', label: '2 tali' },
  { idx: 3, start: 2, end: 3, color: '#D946EF', glow: 'rgba(217,70,239,0.5)', label: '3 tali' },
  { idx: 4, start: 3, end: 4, color: '#A855F7', glow: 'rgba(168,85,247,0.5)', label: '4 tali' },
  { idx: 5, start: 4, end: 5, color: '#3978F6', glow: 'rgba(57,120,246,0.5)', label: '5 tali' },
  { idx: 6, start: 5, end: 6, color: '#10B981', glow: 'rgba(16,185,129,0.5)', label: '6 tali' },
];

interface RadianSceneMeta {
  step: number;
  title: string;
  badge: string;
  caption: string;
  subtext: string;
  body: string;
  formula?: string;
}

const RADIAN_SCENES: RadianSceneMeta[] = [
  {
    step: 1,
    title: 'Jari-Jari Lingkaran (r)',
    badge: 'LANGKAH 1 / 6 // DASAR GEOMETRI',
    caption: 'Jari-jari = r',
    subtext: 'Panjang dari pusat lingkaran ke tepi lingkaran.',
    body: 'Bayangkan sebuah lingkaran energi dengan titik pusat di tengah. Garis lurus dari pusat menuju tepi lingkaran disebut jari-jari (r).',
    formula: 'Jari-jari = r',
  },
  {
    step: 2,
    title: 'Menyiapkan Tali Sepanjang r',
    badge: 'LANGKAH 2 / 6 // TALI PEMBANDING',
    caption: 'Panjang tali = r',
    subtext: 'Tali lurus ini memiliki panjang persis sama dengan jari-jari r.',
    body: 'Sekarang kita ambil seutas tali lurus dengan panjang tepat sama dengan jari-jari (r). Tali ini akan menjadi satuan pengukur sudut alami.',
    formula: 'Panjang busur target = r',
  },
  {
    step: 3,
    title: 'Melengkungkan Tali Menjadi 1 Radian',
    badge: 'LANGKAH 3 / 6 // DEFINISI 1 RADIAN',
    caption: 'Sudut pusat = 1 radian (≈ 57,3°)',
    subtext: 'Saat busur sepanjang r terbentuk, sudut yang mengapitnya adalah 1 rad.',
    body: 'Jika tali sepanjang r dilengkungkan menempel pada keliling lingkaran, sudut pusat yang terbentuk dari ujung ke ujung tali itulah yang didefinisikan sebagai 1 radian.',
    formula: '1 radian ≈ 57,2958°',
  },
  {
    step: 4,
    title: 'Mengukur Setengah Keliling Lingkaran',
    badge: 'LANGKAH 4 / 6 // SETENGAH PUTARAN (180°)',
    caption: 'Setengah lingkaran ≈ 3,14 tali = π rad',
    subtext: 'Butuh 3 tali penuh ditambah sisa 0,14159... tali!',
    body: 'Berapa banyak tali sepanjang r yang diperlukan untuk menutupi setengah keliling lingkaran (180°)? Ternyata 3 tali masih kurang sedikit! Sisa celahnya tepat 0,14159... kali r — itulah bilangan π (pi)!',
    formula: '180° = π rad ≈ 3,14159 rad',
  },
  {
    step: 5,
    title: 'Mengukur Satu Keliling Penuh (360°)',
    badge: 'LANGKAH 5 / 6 // SATU PUTARAN PENUH',
    caption: 'Satu putaran penuh = 2π rad ≈ 6,28 rad',
    subtext: '6 tali penuh + 0,28318... sisa tali mengelilingi lingkaran.',
    body: 'Untuk satu lingkaran penuh (360°), dibutuhkan dua kali setengah keliling: 6 tali penuh ditambah sisa 0,28318... tali. Artinya 1 putaran penuh = 2π radian!',
    formula: '360° = 2π rad ≈ 6,28318 rad',
  },
  {
    step: 6,
    title: 'Rumus Konversi Derajat & Radian',
    badge: 'LANGKAH 6 / 6 // KESIMPULAN KUNO',
    caption: 'π rad = 180°  |  2π rad = 360°',
    subtext: 'Kunci konversi untuk membuka seluruh gerbang Sektor 03!',
    body: 'Dari eksperimen tali r tadi, kita mendapatkan hubungan paling fundamental: setengah putaran (180°) sama dengan π radian. Untuk mengubah derajat ke radian, kalikan dengan π/180°.',
    formula: 'θ (rad) = θ° × (π / 180°)   |   180° = π rad',
  },
];

export const AsalUsulRadianModule: React.FC<SectorModuleProps> = ({
  onComplete,
  onContinue,
  initialCompleted = false,
}) => {
  const [scene, setScene] = useState<number>(1);
  const [progress, setProgress] = useState<number>(0);
  const [replayNonce, setReplayNonce] = useState<number>(0);
  const [completed, setCompleted] = useState<boolean>(initialCompleted);

  useEffect(() => {
    setProgress(0);
    let rafId = 0;
    const start = performance.now();
    const duration = scene >= 4 ? 1400 : 950;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(eased);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [scene, replayNonce]);

  useEffect(() => {
    if (scene === 6 && !completed) {
      setCompleted(true);
      onComplete();
    }
  }, [scene, completed, onComplete]);

  const CX = 160;
  const CY = 160;
  const R = 98;

  const arcPath = (startRad: number, endRad: number, radius = R) => {
    const x1 = CX + radius * Math.cos(-startRad);
    const y1 = CY + radius * Math.sin(-startRad);
    const x2 = CX + radius * Math.cos(-endRad);
    const y2 = CY + radius * Math.sin(-endRad);
    const largeArc = Math.abs(endRad - startRad) > Math.PI ? 1 : 0;
    return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} 0 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
  };

  const sectorPath = (startRad: number, endRad: number, radius = R) => {
    const x1 = CX + radius * Math.cos(-startRad);
    const y1 = CY + radius * Math.sin(-startRad);
    const x2 = CX + radius * Math.cos(-endRad);
    const y2 = CY + radius * Math.sin(-endRad);
    const largeArc = Math.abs(endRad - startRad) > Math.PI ? 1 : 0;
    return `M ${CX} ${CY} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} 0 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
  };

  const meta = RADIAN_SCENES[scene - 1];

  return (
    <div className="relative bg-[#091326]/95 border border-[#48DFFF]/45 holo-shell p-4 sm:p-5 lg:p-6 shadow-[0_0_40px_rgba(7,14,28,0.9)] overflow-hidden">
      <HoloPanelFX accent="cyan" />
      <HudCorners color="cyan" size="md" />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#48DFFF]/25 pb-3 mb-4">
        <div>
          <div className="font-tech text-[11px] text-[#7DD3FC] tracking-[0.2em] uppercase">
            {meta.badge}
          </div>
          <h2 className="font-heading font-bold text-base sm:text-xl text-[#FFFFFF] mt-0.5">
            MODUL HOLOGRAM: ASAL-USUL NILAI RADIAN
          </h2>
        </div>

        <div className="flex items-center gap-1.5">
          {RADIAN_SCENES.map((s) => (
            <button
              key={s.step}
              type="button"
              onClick={() => {
                playSfx('ui-click');
                setScene(s.step);
              }}
              className={`cursor-pointer w-7 h-7 rounded-sm font-tech text-xs font-bold border transition-all ${
                scene === s.step
                  ? 'bg-[#48DFFF] border-[#FFFFFF] text-[#070E1C] shadow-[0_0_12px_rgba(72,223,255,0.6)]'
                  : s.step < scene
                    ? 'bg-[#10B981]/25 border-[#10B981]/60 text-[#A7F3D0]'
                    : 'bg-[#070E1C] border-[#48DFFF]/30 text-[#94A3B8] hover:text-[#FFFFFF]'
              }`}
            >
              {s.step}
            </button>
          ))}
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Visualisasi SVG Lingkaran & Tali */}
        <div className="lg:col-span-6 bg-[#060C19] border border-[#48DFFF]/35 holo-card p-3 sm:p-4 flex flex-col items-center">
          <svg viewBox="0 0 320 320" className="w-full max-w-[300px] h-auto">
            <defs>
              <radialGradient id="radGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(72,223,255,0.16)" />
                <stop offset="100%" stopColor="rgba(7,14,28,0)" />
              </radialGradient>
            </defs>
            <circle cx={CX} cy={CY} r={R + 24} fill="url(#radGlow)" />
            <line x1={CX - R - 26} y1={CY} x2={CX + R + 26} y2={CY} stroke="rgba(72,223,255,0.22)" strokeDasharray="4 4" />
            <line x1={CX} y1={CY - R - 26} x2={CX} y2={CY + R + 26} stroke="rgba(72,223,255,0.22)" strokeDasharray="4 4" />

            {/* Lingkaran Dasar */}
            <circle cx={CX} cy={CY} r={R} fill="none" stroke="rgba(148,163,184,0.38)" strokeWidth="2.5" />

            {/* Adegan 3: Juring 1 radian */}
            {scene === 3 && (
              <>
                <path d={sectorPath(0, progress)} fill="rgba(72,223,255,0.2)" />
                <path d={arcPath(0, progress)} fill="none" stroke="#48DFFF" strokeWidth="6" strokeLinecap="round" />
                <line
                  x1={CX}
                  y1={CY}
                  x2={CX + R * Math.cos(-progress)}
                  y2={CY + R * Math.sin(-progress)}
                  stroke="#D946EF"
                  strokeWidth="2.5"
                />
                <text x={CX + 32} y={CY - 16} fill="#FFFFFF" fontSize="13" fontWeight="bold" fontFamily="monospace">
                  1 rad
                </text>
              </>
            )}

            {/* Adegan 4: Setengah lingkaran (3 tali + 0.14159 sisa) */}
            {scene === 4 && (
              <>
                <path d={sectorPath(0, Math.PI * progress)} fill="rgba(72,223,255,0.12)" />
                {ROPE_SEGMENTS.slice(0, 3).map((seg) => {
                  const activeEnd = Math.min(seg.end, progress * Math.PI);
                  if (activeEnd <= seg.start) return null;
                  return (
                    <path
                      key={seg.idx}
                      d={arcPath(seg.start, activeEnd)}
                      fill="none"
                      stroke={seg.color}
                      strokeWidth="6.5"
                      strokeLinecap="round"
                    />
                  );
                })}
                {progress * Math.PI > 3 && (
                  <path
                    d={arcPath(3, Math.min(Math.PI, progress * Math.PI))}
                    fill="none"
                    stroke="#FBBF24"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                )}
                <text x={CX - 46} y={CY - 36} fill="#FDE68A" fontSize="12" fontWeight="bold" fontFamily="monospace">
                  3 + 0,14159... = π
                </text>
              </>
            )}

            {/* Adegan 5 & 6: Satu putaran penuh (6 tali + 0.283 sisa) */}
            {scene >= 5 && (
              <>
                <path d={sectorPath(0, Math.min(Math.PI * 1.999, 2 * Math.PI * (scene === 6 ? 1 : progress)))} fill="rgba(217,70,239,0.1)" />
                {ROPE_SEGMENTS.map((seg) => {
                  const limit = scene === 6 ? 2 * Math.PI : progress * 2 * Math.PI;
                  const activeEnd = Math.min(seg.end, limit);
                  if (activeEnd <= seg.start) return null;
                  return (
                    <path
                      key={seg.idx}
                      d={arcPath(seg.start, activeEnd)}
                      fill="none"
                      stroke={seg.color}
                      strokeWidth="6.5"
                      strokeLinecap="round"
                    />
                  );
                })}
                {(scene === 6 || progress * 2 * Math.PI > 6) && (
                  <path
                    d={arcPath(6, scene === 6 ? 2 * Math.PI - 0.01 : Math.min(2 * Math.PI - 0.01, progress * 2 * Math.PI))}
                    fill="none"
                    stroke="#FBBF24"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                )}
                <text x={CX - 54} y={CY - 12} fill="#FFFFFF" fontSize="13" fontWeight="bold" fontFamily="monospace">
                  2π rad ≈ 6,28
                </text>
              </>
            )}

            {/* Garis Jari-Jari Dasar */}
            <line
              x1={CX}
              y1={CY}
              x2={CX + (scene === 1 ? R * progress : R)}
              y2={CY}
              stroke="#48DFFF"
              strokeWidth="3"
            />
            <text x={CX + R * 0.45} y={CY + 16} fill="#7DD3FC" fontSize="12" fontWeight="bold">
              r
            </text>

            {/* Adegan 2: Tali lurus di luar lingkaran siap dilengkungkan */}
            {scene === 2 && (
              <>
                <line
                  x1={CX + R}
                  y1={CY}
                  x2={CX + R}
                  y2={CY - R * progress}
                  stroke="#FBBF24"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <text x={CX + R + 10} y={CY - R * 0.5} fill="#FDE68A" fontSize="11" fontWeight="bold">
                  Tali = r
                </text>
              </>
            )}

            <circle cx={CX} cy={CY} r="4.5" fill="#FFFFFF" stroke="#48DFFF" strokeWidth="2" />
          </svg>

          <div className="mt-2 text-center">
            <div className="inline-block px-3 py-1 bg-[#48DFFF]/15 border border-[#48DFFF]/45 font-tech text-xs text-[#FFFFFF]">
              {meta.caption}
            </div>
            <p className="text-[11px] font-body text-[#BAE6FD] mt-1.5">{meta.subtext}</p>
          </div>
        </div>

        {/* Panel Penjelasan & Kontrol */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-3">
          <div className="bg-[#070E1C]/90 border border-[#48DFFF]/35 holo-card p-4 sm:p-5 space-y-3">
            <div className="flex items-center gap-2 text-[#48DFFF] font-heading font-bold text-base sm:text-lg">
              <BookOpen className="w-5 h-5 shrink-0" />
              <span>{meta.title}</span>
            </div>

            <p className="font-body text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
              {meta.body}
            </p>

            {meta.formula && (
              <div className="bg-[#0B1730] border border-[#D946EF]/50 px-3.5 py-2.5 font-tech text-xs sm:text-sm text-[#F5D0FE] text-center">
                {meta.formula}
              </div>
            )}

            {scene >= 4 && (
              <div className="grid grid-cols-3 gap-1.5 pt-1">
                {ROPE_SEGMENTS.slice(0, scene === 4 ? 3 : 6).map((seg) => (
                  <div
                    key={seg.idx}
                    className="flex items-center gap-1.5 px-2 py-1 bg-[#091326] border border-[#48DFFF]/25 text-[11px] font-tech text-[#FFFFFF]"
                  >
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: seg.color }} />
                    <span>{seg.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={scene === 1}
                onClick={() => {
                  playSfx('ui-click');
                  setScene((s) => Math.max(1, s - 1));
                }}
                className="space-btn cursor-pointer disabled:opacity-40 px-3 py-2 bg-[#111D32] border border-[#48DFFF]/40 text-[#FFFFFF] text-xs font-ui font-semibold flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Sebelumnya</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playSfx('ui-click');
                  setReplayNonce((n) => n + 1);
                }}
                className="space-btn cursor-pointer px-3 py-2 bg-[#111D32] border border-[#D946EF]/50 text-[#F5D0FE] text-xs font-ui font-semibold flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Ulangi</span>
              </button>
            </div>

            {scene < 6 ? (
              <button
                type="button"
                onClick={() => {
                  playSfx('ui-click');
                  setScene((s) => Math.min(6, s + 1));
                }}
                className="space-btn cursor-pointer px-4 py-2 bg-[#48DFFF] hover:bg-[#FFFFFF] text-[#070E1C] text-xs sm:text-sm font-ui font-bold flex items-center gap-1.5"
              >
                <span>Langkah Berikutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  playSfx('ui-click');
                  if (onContinue) onContinue();
                }}
                className="space-btn cursor-pointer px-4 py-2.5 bg-[#10B981] hover:bg-[#34D399] text-[#070E1C] text-xs sm:text-sm font-ui font-bold flex items-center gap-1.5 shadow-[0_0_20px_rgba(16,185,129,0.45)]"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>LANJUTKAN CERITA</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 2. SIMULASI 2 (HALAMAN 19): BRANKAS RADIAN FUTURISTIK (6 KODE KOMBINASI)
// ============================================================================

const VAULT_MARKERS = [
  { id: '2pi', short: '2π', full: '2π rad', deg: 0 },
  { id: '1_9', short: '1/9π', full: '1/9π rad', deg: 20 },
  { id: '2_9', short: '2/9π', full: '2/9π rad', deg: 40 },
  { id: '1_3', short: '1/3π', full: '1/3π rad', deg: 60 },
  { id: '4_9', short: '4/9π', full: '4/9π rad', deg: 80 },
  { id: '1_2', short: '1/2π', full: '1/2π rad', deg: 90 },
  { id: '5_9', short: '5/9π', full: '5/9π rad', deg: 100 },
  { id: '2_3', short: '2/3π', full: '2/3π rad', deg: 120 },
  { id: '9_10', short: '9/10π', full: '9/10π rad', deg: 162 },
  { id: 'pi', short: 'π', full: 'π rad', deg: 180 },
  { id: '10_9', short: '10/9π', full: '10/9π rad', deg: 200 },
  { id: '4_3', short: '4/3π', full: '4/3π rad', deg: 240 },
  { id: '3_2', short: '3/2π', full: '3/2π rad', deg: 270 },
];

const VAULT_CODES = [
  { deg: 180, label: '180°', targetId: 'pi' },
  { deg: 200, label: '200°', targetId: '10_9' },
  { deg: 20, label: '20°', targetId: '1_9' },
  { deg: 80, label: '80°', targetId: '4_9' },
  { deg: 100, label: '100°', targetId: '5_9' },
  { deg: 60, label: '60°', targetId: '1_3' },
];

const normDeg = (d: number) => ((d % 360) + 360) % 360;
const degDist = (a: number, b: number) => {
  const diff = Math.abs(normDeg(a) - normDeg(b));
  return Math.min(diff, 360 - diff);
};

export const BrankasRadianModule: React.FC<SectorModuleProps> = ({
  onComplete,
  onContinue,
  initialCompleted = false,
}) => {
  const [angle, setAngle] = useState<number>(0);
  const [stepIdx, setStepIdx] = useState<number>(initialCompleted ? VAULT_CODES.length : 0);
  const [lives, setLives] = useState<number>(4);
  const [unlocked, setUnlocked] = useState<boolean>(initialCompleted);
  const [completed, setCompleted] = useState<boolean>(initialCompleted);
  const [statusMsg, setStatusMsg] = useState<string>(
    initialCompleted
      ? 'Brankas berhasil dibuka! Semua kode kombinasi terverifikasi.'
      : 'Putar panah brankas ke nilai radian yang sesuai dengan 180°, lalu tekan CEK.'
  );
  const [statusTone, setStatusTone] = useState<'info' | 'ok' | 'err'>(initialCompleted ? 'ok' : 'info');
  const [showHint, setShowHint] = useState<boolean>(false);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const draggingRef = useRef<boolean>(false);

  const alignedMarker = useMemo(() => {
    let best = VAULT_MARKERS[0];
    let bestDist = 999;
    for (const m of VAULT_MARKERS) {
      const d = degDist(angle, m.deg);
      if (d < bestDist) {
        bestDist = d;
        best = m;
      }
    }
    return bestDist <= 5 ? best : null;
  }, [angle]);

  const updateAngleFromPointer = (clientX: number, clientY: number) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const rad = Math.atan2(clientY - cy, clientX - cx);
    const deg = normDeg(Math.round((rad * 180) / Math.PI));
    setAngle(deg);
  };

  const snapStep = (dir: -1 | 1) => {
    playSfx('angle-tick');
    const sorted = [...VAULT_MARKERS].sort((a, b) => a.deg - b.deg);
    const curr = normDeg(angle);
    if (dir === 1) {
      const next = sorted.find((m) => m.deg > curr + 3) ?? sorted[0];
      setAngle(next.deg);
    } else {
      const rev = [...sorted].reverse();
      const prev = rev.find((m) => m.deg < curr - 3) ?? rev[0];
      setAngle(prev.deg);
    }
  };

  const handleCheck = () => {
    if (unlocked) {
      if (onContinue) onContinue();
      return;
    }
    if (lives <= 0) return;

    const currentTarget = VAULT_CODES[stepIdx];
    if (alignedMarker && alignedMarker.id === currentTarget.targetId) {
      playSfx('quiz-success');
      const nextStep = stepIdx + 1;
      setStepIdx(nextStep);
      setStatusTone('ok');
      if (nextStep >= VAULT_CODES.length) {
        setUnlocked(true);
        setStatusMsg('SEMUA 6 KOMBINASI BENAR! Tekan BUKA PINTU atau LANJUTKAN CERITA.');
        if (!completed) {
          setCompleted(true);
          onComplete();
        }
      } else {
        setStatusMsg(
          `Benar! ${currentTarget.label} = ${alignedMarker.full}. Sekarang cari posisi ${VAULT_CODES[nextStep].label}!`
        );
      }
    } else {
      playSfx('error');
      const nextLives = lives - 1;
      setLives(nextLives);
      setStatusTone('err');
      if (nextLives <= 0) {
        setStatusMsg('Energi brankas habis! Tekan ULANGI MISI untuk mencoba lagi.');
      } else {
        setStatusMsg(
          `Salah! ${alignedMarker ? `${alignedMarker.full} bukan ${currentTarget.label}` : 'Panah belum mengarah ke label radian'}. Sisa nyawa: ${nextLives}.`
        );
      }
    }
  };

  const handleReset = () => {
    playSfx('ui-click');
    setAngle(0);
    setStepIdx(0);
    setLives(4);
    setUnlocked(false);
    setStatusTone('info');
    setStatusMsg('Putar panah brankas ke nilai radian yang sesuai dengan 180°, lalu tekan CEK.');
  };

  const CX = 170;
  const CY = 170;

  return (
    <div className="relative bg-[#091326]/95 border border-[#48DFFF]/45 holo-shell p-4 sm:p-5 lg:p-6 shadow-[0_0_40px_rgba(7,14,28,0.9)] overflow-hidden">
      <HoloPanelFX accent="cyan" />
      <HudCorners color="cyan" size="md" />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#48DFFF]/25 pb-3 mb-4">
        <div>
          <div className="font-tech text-[11px] text-[#7DD3FC] tracking-[0.2em]">
            [VAULT-RAD-19] // DEKRIPSI KUNCI PINTU RADIAN
          </div>
          <h2 className="font-heading font-bold text-base sm:text-xl text-[#FFFFFF]">
            BRANKAS RADIAN FUTURISTIK
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 px-2.5 py-1 bg-[#070E1C] border border-[#FF2D55]/45">
            {Array.from({ length: 4 }).map((_, i) => (
              <Heart
                key={i}
                className={`w-4 h-4 ${i < lives ? 'text-[#FF2D55] fill-[#FF2D55]' : 'text-[#334155]'}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              playSfx('ui-click');
              setShowHint((v) => !v);
            }}
            className="space-btn cursor-pointer px-2.5 py-1 bg-[#111D32] border border-[#48DFFF]/45 text-[#BAE6FD] text-xs font-ui font-semibold flex items-center gap-1"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>PETUNJUK</span>
          </button>
        </div>
      </div>

      {showHint && (
        <div className="relative z-10 mb-4 p-3 bg-[#070E1C] border border-[#48DFFF]/50 holo-card text-xs sm:text-sm font-body text-[#E2E8F0]">
          <strong className="text-[#48DFFF]">Rumus Konversi:</strong> Sudut Radian = (Sudut Derajat / 180°) × π.
          Contoh: 180° = π, 200° = 10/9π, 20° = 1/9π. Putar roda atau klik tombol label!
        </div>
      )}

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Roda Brankas */}
        <div className="lg:col-span-7 flex flex-col items-center bg-[#060C19] border border-[#48DFFF]/35 holo-card p-3">
          <svg
            ref={svgRef}
            viewBox="0 0 340 340"
            className="w-full max-w-[320px] h-auto touch-none select-none cursor-grab active:cursor-grabbing"
            onPointerDown={(e) => {
              if (unlocked || lives <= 0) return;
              draggingRef.current = true;
              (e.currentTarget as SVGSVGElement).setPointerCapture(e.pointerId);
              updateAngleFromPointer(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (!draggingRef.current) return;
              updateAngleFromPointer(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              draggingRef.current = false;
            }}
          >
            <circle cx={CX} cy={CY} r="142" fill="#081224" stroke="rgba(72,223,255,0.35)" strokeWidth="2" />
            <circle cx={CX} cy={CY} r="94" fill="#0B1932" stroke="rgba(217,70,239,0.4)" strokeWidth="2" />

            {/* Marker Radian */}
            {VAULT_MARKERS.map((m) => {
              const rad = (m.deg * Math.PI) / 180;
              const x1 = CX + 95 * Math.cos(rad);
              const y1 = CY + 95 * Math.sin(rad);
              const x2 = CX + 114 * Math.cos(rad);
              const y2 = CY + 114 * Math.sin(rad);
              const lx = CX + 132 * Math.cos(rad);
              const ly = CY + 132 * Math.sin(rad);
              const isSelected = alignedMarker?.id === m.id;
              return (
                <g
                  key={m.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (unlocked || lives <= 0) return;
                    playSfx('angle-tick');
                    setAngle(m.deg);
                  }}
                  className="cursor-pointer"
                >
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={isSelected ? '#48DFFF' : '#64748B'}
                    strokeWidth={isSelected ? 3 : 1.5}
                  />
                  <rect
                    x={lx - 21}
                    y={ly - 11}
                    width="42"
                    height="22"
                    rx="4"
                    fill={isSelected ? '#48DFFF' : '#0F1B33'}
                    stroke={isSelected ? '#FFFFFF' : 'rgba(72,223,255,0.4)'}
                    strokeWidth="1.2"
                  />
                  <text
                    x={lx}
                    y={ly + 4}
                    textAnchor="middle"
                    fill={isSelected ? '#070E1C' : '#FFFFFF'}
                    fontSize="10.5"
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    {m.short}
                  </text>
                </g>
              );
            })}

            {/* Jarum Laser Penunjuk */}
            <g transform={`rotate(${angle} ${CX} ${CY})`}>
              <line x1={CX} y1={CY} x2={CX + 92} y2={CY} stroke="#D946EF" strokeWidth="4" strokeLinecap="round" />
              <polygon points={`${CX + 98},${CY} ${CX + 82},${CY - 7} ${CX + 82},${CY + 7}`} fill="#48DFFF" />
            </g>

            {/* Pusat Hub */}
            <circle cx={CX} cy={CY} r="42" fill="#070E1C" stroke="#48DFFF" strokeWidth="2.5" />
            <text x={CX} y={CY - 2} textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold" fontFamily="monospace">
              {alignedMarker ? alignedMarker.short : `${angle}°`}
            </text>
            <text x={CX} y={CY + 14} textAnchor="middle" fill="#7DD3FC" fontSize="9.5" fontFamily="monospace">
              {alignedMarker ? 'TERKUNCI' : 'PUTAR DIAL'}
            </text>
          </svg>

          <div className="flex items-center gap-2 mt-2">
            <button
              type="button"
              disabled={unlocked || lives <= 0}
              onClick={() => snapStep(-1)}
              className="space-btn cursor-pointer disabled:opacity-40 px-3 py-1.5 bg-[#111D32] border border-[#48DFFF]/40 text-[#FFFFFF] text-xs font-ui font-semibold flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Label Sebelumnya</span>
            </button>
            <button
              type="button"
              disabled={unlocked || lives <= 0}
              onClick={() => snapStep(1)}
              className="space-btn cursor-pointer disabled:opacity-40 px-3 py-1.5 bg-[#111D32] border border-[#48DFFF]/40 text-[#FFFFFF] text-xs font-ui font-semibold flex items-center gap-1"
            >
              <span>Label Berikutnya</span>
              <RotateCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Panel Kode & Status */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          <div className="bg-[#070E1C]/90 border border-[#48DFFF]/35 holo-card p-4">
            <div className="font-tech text-[11px] text-[#7DD3FC] uppercase tracking-wider mb-2">
              URUTAN KODE KOMBINASI ({Math.min(stepIdx, VAULT_CODES.length)}/6)
            </div>
            <div className="grid grid-cols-3 gap-2">
              {VAULT_CODES.map((c, idx) => {
                const done = idx < stepIdx || unlocked;
                const active = idx === stepIdx && !unlocked;
                return (
                  <div
                    key={c.targetId}
                    className={`px-2.5 py-2 border text-center font-tech text-xs font-bold transition-all ${
                      done
                        ? 'bg-[#10B981]/20 border-[#10B981] text-[#A7F3D0]'
                        : active
                          ? 'bg-[#D946EF]/25 border-[#D946EF] text-[#FFFFFF] shadow-[0_0_12px_rgba(217,70,239,0.45)]'
                          : 'bg-[#091326] border-[#48DFFF]/25 text-[#94A3B8]'
                    }`}
                  >
                    {c.label}
                  </div>
                );
              })}
            </div>
          </div>

          <div
            className={`p-3.5 border holo-card text-xs sm:text-sm font-body ${
              statusTone === 'ok'
                ? 'bg-[#10B981]/15 border-[#10B981]/60 text-[#A7F3D0]'
                : statusTone === 'err'
                  ? 'bg-[#FF2D55]/15 border-[#FF2D55]/60 text-[#FECDD3]'
                  : 'bg-[#070E1C] border-[#48DFFF]/35 text-[#E2E8F0]'
            }`}
          >
            {statusMsg}
          </div>

          {lives <= 0 ? (
            <button
              type="button"
              onClick={handleReset}
              className="space-btn cursor-pointer w-full py-3 bg-[#FF2D55] hover:bg-[#FB7185] text-[#FFFFFF] font-ui font-bold text-xs sm:text-sm tracking-wider flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>ULANGI MISI BRANKAS</span>
            </button>
          ) : !unlocked ? (
            <button
              type="button"
              onClick={handleCheck}
              className="space-btn cursor-pointer w-full py-3 bg-[#48DFFF] hover:bg-[#FFFFFF] text-[#070E1C] font-ui font-bold text-xs sm:text-sm tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(72,223,255,0.35)]"
            >
              <Lock className="w-4 h-4" />
              <span>CEK KOMBINASI ({VAULT_CODES[stepIdx]?.label})</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                playSfx('ui-click');
                if (onContinue) onContinue();
              }}
              className="space-btn cursor-pointer w-full py-3 bg-[#10B981] hover:bg-[#34D399] text-[#070E1C] font-ui font-bold text-xs sm:text-sm tracking-wider flex items-center justify-center gap-2 shadow-[0_0_22px_rgba(16,185,129,0.5)]"
            >
              <Unlock className="w-4 h-4" />
              <span>BUKA PINTU & LANJUTKAN CERITA</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 3. SIMULASI 3 (HALAMAN 26-27): PERMAINAN PERISAI HOLOGRAM (ARENA r = 1 dam)
// ============================================================================

type MirrorMode = 'normal' | 'mirror_y' | 'mirror_x' | 'mirror_origin';

interface ShieldStage {
  id: number;
  wave: number;
  waveName: string;
  mode: MirrorMode;
  targetAngle: number;
  correctAim: number;
  defaultAim: number;
  hideTargetAngle: boolean;
  isGlitchTutorial: boolean;
  glitchAlert?: string;
  targetHintLabel: string;
  introNote: string;
  successMsg: string;
}

const SHIELD_STAGES: ShieldStage[] = [
  {
    id: 1,
    wave: 1,
    waveName: 'Gelombang 1 // Mode Normal',
    mode: 'normal',
    targetAngle: 60,
    correctAim: 60,
    defaultAim: 30,
    hideTargetAngle: false,
    isGlitchTutorial: false,
    targetHintLabel: '60° (Kuadran I)',
    introNote: 'Mikael & Kaela: Jari-jari arena 1 dam! Bidik langsung 60° pada mode normal.',
    successMsg: 'Tepat sasaran! Di mode normal, bidikan 60° langsung memasang perisai di (1/2, √3/2).',
  },
  {
    id: 2,
    wave: 2,
    waveName: 'Gelombang 2 // Inversi Sumbu-Y',
    mode: 'mirror_y',
    targetAngle: 150,
    correctAim: 30,
    defaultAim: 150,
    hideTargetAngle: false,
    isGlitchTutorial: true,
    glitchAlert: 'INVERSI SUMBU-Y AKTIF',
    targetHintLabel: '150° (Kuadran II)',
    introNote: 'Coba bidik 150° terlebih dahulu untuk melihat efek retasan Inversi Sumbu-Y, lalu bidik cerminannya!',
    successMsg: 'Mantap! Bidikan 30° memantul melewati sumbu-y tepat ke 150° (180° − 30°).',
  },
  {
    id: 3,
    wave: 2,
    waveName: 'Gelombang 2 // Inversi Sumbu-Y',
    mode: 'mirror_y',
    targetAngle: 120,
    correctAim: 60,
    defaultAim: 90,
    hideTargetAngle: false,
    isGlitchTutorial: false,
    glitchAlert: 'INVERSI SUMBU-Y AKTIF',
    targetHintLabel: '120° (Kuadran II)',
    introNote: 'Tembakan musuh datang dari 120°. Karena cermin sumbu-y, bidik 180° − 120°!',
    successMsg: 'Sempurna! Membidik 60° memunculkan perisai di 120°: koordinat (-1/2, √3/2).',
  },
  {
    id: 4,
    wave: 2,
    waveName: 'Gelombang 2 // Pengecoh Sumbu-Y',
    mode: 'mirror_y',
    targetAngle: 45,
    correctAim: 135,
    defaultAim: 45,
    hideTargetAngle: false,
    isGlitchTutorial: false,
    glitchAlert: 'INVERSI SUMBU-Y AKTIF',
    targetHintLabel: '45° (Kuadran I — Pengecoh!)',
    introNote: 'Tembakan mengarah ke 45° di Kuadran I! Cerminkan terhadap sumbu-y untuk mencegatnya.',
    successMsg: 'Cerdas! Membidik 135° memantulkan perisai tepat ke 45° (√2/2, √2/2).',
  },
  {
    id: 5,
    wave: 3,
    waveName: 'Gelombang 3 // Inversi Sumbu-X',
    mode: 'mirror_x',
    targetAngle: 330,
    correctAim: 30,
    defaultAim: 60,
    hideTargetAngle: false,
    isGlitchTutorial: false,
    glitchAlert: 'INVERSI SUMBU-X AKTIF',
    targetHintLabel: '330° atau −30° (Kuadran IV)',
    introNote: 'Teroris mengaktifkan Inversi Sumbu-X! Tembakan dari 330° (−30°): bidik sudut cerminan atasnya.',
    successMsg: 'Tepat! Bidikan 30° memantul melintasi sumbu-x menuju 330° (−30°).',
  },
  {
    id: 6,
    wave: 3,
    waveName: 'Gelombang 3 // Inversi Sumbu-X',
    mode: 'mirror_x',
    targetAngle: 300,
    correctAim: 60,
    defaultAim: 30,
    hideTargetAngle: false,
    isGlitchTutorial: false,
    glitchAlert: 'INVERSI SUMBU-X AKTIF',
    targetHintLabel: '300° atau −60° (Kuadran IV)',
    introNote: 'Serangan datang dari 300° (−60°). Manfaatkan cermin sumbu-x!',
    successMsg: 'Tangkisan telak! Bidikan 60° memantul ke 300° (−60°) pada (1/2, -√3/2).',
  },
  {
    id: 7,
    wave: 3,
    waveName: 'Gelombang 3 // Pengecoh Sumbu-X',
    mode: 'mirror_x',
    targetAngle: 45,
    correctAim: 315,
    defaultAim: 45,
    hideTargetAngle: false,
    isGlitchTutorial: false,
    glitchAlert: 'INVERSI SUMBU-X AKTIF',
    targetHintLabel: '45° (Kuadran I — Pengecoh!)',
    introNote: 'Serangan mengarah ke 45°! Dengan Inversi Sumbu-X, bidik dari Kuadran IV (315°).',
    successMsg: 'Brilian! Membidik 315° (−45°) memantulkan perisai naik ke 45°.',
  },
  {
    id: 8,
    wave: 4,
    waveName: 'Gelombang 4 // Cermin Pusat (0,0)',
    mode: 'mirror_origin',
    targetAngle: 210,
    correctAim: 30,
    defaultAim: 60,
    hideTargetAngle: false,
    isGlitchTutorial: false,
    glitchAlert: 'CERMIN PUSAT (0,0) AKTIF',
    targetHintLabel: '210° (Kuadran III)',
    introNote: 'Cermin Ganda / Pusat (0,0) membalik x dan y sekaligus (θ + 180°). Hadang tembakan dari 210°!',
    successMsg: 'Luar biasa! Bidikan 30° terpental melintasi pusat (0,0) ke 210°!',
  },
  {
    id: 9,
    wave: 4,
    waveName: 'Gelombang 4 // Radar Diacak (Sumbu-Y)',
    mode: 'mirror_y',
    targetAngle: 120,
    correctAim: 60,
    defaultAim: 45,
    hideTargetAngle: true,
    isGlitchTutorial: false,
    glitchAlert: 'RADAR SUDUT DIACAK — CERMIN SUMBU-Y',
    targetHintLabel: 'Koordinat (-1/2, √3/2)',
    introNote: 'Radar sudut diacak! Gunakan koordinat (-1/2, √3/2) → sudut 120°, lalu cerminkan ke sumbu-y!',
    successMsg: 'Analisis tajam! Koordinat (-1/2, √3/2) adalah 120° — bidikan 60° menangkisnya!',
  },
  {
    id: 10,
    wave: 4,
    waveName: 'Gelombang 4 // Serangan Pamungkas',
    mode: 'mirror_x',
    targetAngle: 315,
    correctAim: 45,
    defaultAim: 30,
    hideTargetAngle: true,
    isGlitchTutorial: false,
    glitchAlert: 'SERANGAN TERAKHIR — CERMIN SUMBU-X',
    targetHintLabel: 'Koordinat (√2/2, -√2/2)',
    introNote: 'Serangan terakhir di koordinat (√2/2, -√2/2) → 315° (−45°). Cerminkan terhadap sumbu-x!',
    successMsg: 'SEMPURNA! Semua 10 serangan berhasil ditangkis! Perisai hologram aman!',
  },
];

const transformAim = (deg: number, mode: MirrorMode): number => {
  if (mode === 'mirror_y') return normDeg(180 - deg);
  if (mode === 'mirror_x') return normDeg(360 - deg);
  if (mode === 'mirror_origin') return normDeg(deg + 180);
  return normDeg(deg);
};

export const PerisaiHologramModule: React.FC<SectorModuleProps> = ({
  onComplete,
  onContinue,
  initialCompleted = false,
}) => {
  const [tab, setTab] = useState<'story' | 'explore'>('story');
  const [stageIdx, setStageIdx] = useState<number>(0);
  const [aim, setAim] = useState<number>(SHIELD_STAGES[0].defaultAim);
  const [hp, setHp] = useState<number>(3);
  const [glitchTested, setGlitchTested] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [allCleared, setAllCleared] = useState<boolean>(initialCompleted);
  const [exploreMode, setExploreMode] = useState<MirrorMode>('normal');
  const [exploreAim, setExploreAim] = useState<number>(30);

  const stage = SHIELD_STAGES[stageIdx];
  const activeMode = tab === 'story' ? stage.mode : exploreMode;
  const activeAim = tab === 'story' ? aim : exploreAim;
  const shieldPosAngle = transformAim(activeAim, activeMode);

  const CX = 155;
  const CY = 155;
  const R = 104;

  const pt = (deg: number, r = R) => {
    const rad = (deg * Math.PI) / 180;
    return {
      x: CX + r * Math.cos(rad),
      y: CY - r * Math.sin(rad),
    };
  };

  const handleFireShield = () => {
    if (allCleared) return;
    if (stage.isGlitchTutorial && !glitchTested && aim === 150) {
      playSfx('radar-scan');
      setGlitchTested(true);
      setFeedback({
        ok: false,
        msg: 'GLITCH TERDETEKSI! Membidik 150° justru memunculkan perisai di 30° karena Inversi Sumbu-Y! Sekarang bidik 30° (180° − 150°) tanpa kehilangan HP.',
      });
      return;
    }

    if (degDist(shieldPosAngle, stage.targetAngle) <= 2) {
      playSfx('quiz-success');
      setFeedback({ ok: true, msg: stage.successMsg });
      if (stageIdx + 1 >= SHIELD_STAGES.length) {
        setAllCleared(true);
        onComplete();
      }
    } else {
      playSfx('error');
      const nextHp = Math.max(0, hp - 1);
      setHp(nextHp);
      setFeedback({
        ok: false,
        msg: `Meleset! Bidikan ${aim}° memunculkan perisai di ${shieldPosAngle}°, padahal target di ${stage.targetAngle}°.`,
      });
    }
  };

  const handleNextStage = () => {
    playSfx('ui-click');
    const next = stageIdx + 1;
    if (next < SHIELD_STAGES.length) {
      setStageIdx(next);
      setAim(SHIELD_STAGES[next].defaultAim);
      setFeedback(null);
      setGlitchTested(false);
    }
  };

  const handleRestartStory = () => {
    playSfx('ui-click');
    setStageIdx(0);
    setAim(SHIELD_STAGES[0].defaultAim);
    setHp(3);
    setFeedback(null);
    setGlitchTested(false);
  };

  const aimPt = pt(activeAim);
  const shieldPt = pt(shieldPosAngle);
  const targetPt = pt(stage.targetAngle);

  const QUICK_ANGLES = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330];

  return (
    <div className="relative bg-[#091326]/95 border border-[#48DFFF]/45 holo-shell p-4 sm:p-5 lg:p-6 shadow-[0_0_40px_rgba(7,14,28,0.9)] overflow-hidden">
      <HoloPanelFX accent="cyan" />
      <HudCorners color="cyan" size="md" />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#48DFFF]/25 pb-3 mb-4">
        <div>
          <div className="font-tech text-[11px] text-[#7DD3FC] tracking-[0.2em]">
            [SHIELD-ARENA-27] // LINGKARAN SATUAN r = 1 dam
          </div>
          <h2 className="font-heading font-bold text-base sm:text-xl text-[#FFFFFF]">
            PERMAINAN PERISAI HOLOGRAM
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              playSfx('ui-click');
              setTab('story');
            }}
            className={`space-btn cursor-pointer px-3 py-1.5 text-xs font-ui font-bold border ${
              tab === 'story'
                ? 'bg-[#48DFFF] text-[#070E1C] border-[#FFFFFF]'
                : 'bg-[#111D32] text-[#BAE6FD] border-[#48DFFF]/35'
            }`}
          >
            MODE MISI ({stageIdx + 1}/10)
          </button>
          <button
            type="button"
            onClick={() => {
              playSfx('ui-click');
              setTab('explore');
            }}
            className={`space-btn cursor-pointer px-3 py-1.5 text-xs font-ui font-bold border ${
              tab === 'explore'
                ? 'bg-[#D946EF] text-[#FFFFFF] border-[#FFFFFF]'
                : 'bg-[#111D32] text-[#F5D0FE] border-[#D946EF]/35'
            }`}
          >
            MODE EKSPLORASI
          </button>
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Arena Radar Lingkaran Satuan */}
        <div className="lg:col-span-6 bg-[#060C19] border border-[#48DFFF]/35 holo-card p-3 flex flex-col items-center">
          <svg viewBox="0 0 310 310" className="w-full max-w-[300px] h-auto">
            <circle cx={CX} cy={CY} r={R} fill="rgba(72,223,255,0.04)" stroke="rgba(72,223,255,0.45)" strokeWidth="2" />
            <line x1={CX - R - 20} y1={CY} x2={CX + R + 20} y2={CY} stroke={activeMode === 'mirror_x' ? '#FBBF24' : 'rgba(148,163,184,0.35)'} strokeWidth={activeMode === 'mirror_x' ? 2.5 : 1} strokeDasharray={activeMode === 'mirror_x' ? '6 3' : undefined} />
            <line x1={CX} y1={CY - R - 20} x2={CX} y2={CY + R + 20} stroke={activeMode === 'mirror_y' ? '#FBBF24' : 'rgba(148,163,184,0.35)'} strokeWidth={activeMode === 'mirror_y' ? 2.5 : 1} strokeDasharray={activeMode === 'mirror_y' ? '6 3' : undefined} />

            {/* Garis Bidikan Asal */}
            <line x1={CX} y1={CY} x2={aimPt.x} y2={aimPt.y} stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="4 3" />
            <circle cx={aimPt.x} cy={aimPt.y} r="5" fill="#94A3B8" />

            {/* Posisi Target Musuh (Story Mode) */}
            {tab === 'story' && (
              <g>
                <circle cx={targetPt.x} cy={targetPt.y} r="9" fill="rgba(255,45,85,0.28)" stroke="#FF2D55" strokeWidth="2" />
                <text x={targetPt.x} y={targetPt.y - 13} textAnchor="middle" fill="#FDA4AF" fontSize="10" fontWeight="bold">
                  {stage.hideTargetAngle ? 'TARGET' : `${stage.targetAngle}°`}
                </text>
              </g>
            )}

            {/* Posisi Perisai Terproyeksi */}
            <g>
              <line x1={CX} y1={CY} x2={shieldPt.x} y2={shieldPt.y} stroke="#48DFFF" strokeWidth="2.5" />
              <circle cx={shieldPt.x} cy={shieldPt.y} r="7.5" fill="#48DFFF" stroke="#FFFFFF" strokeWidth="1.8" />
              <text x={shieldPt.x} y={shieldPt.y + 18} textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">
                Perisai {shieldPosAngle}°
              </text>
            </g>

            <circle cx={CX} cy={CY} r="4.5" fill="#FFFFFF" />
          </svg>

          <div className="w-full grid grid-cols-2 gap-2 mt-2 text-center font-tech text-[11px]">
            <div className="bg-[#091326] border border-[#48DFFF]/30 py-1.5 px-2 text-[#BAE6FD]">
              BIDIKAN: <span className="text-[#FFFFFF] font-bold">{activeAim}°</span>
            </div>
            <div className="bg-[#091326] border border-[#D946EF]/35 py-1.5 px-2 text-[#F5D0FE]">
              PERISAI: <span className="text-[#FFFFFF] font-bold">{shieldPosAngle}°</span>
            </div>
          </div>
        </div>

        {/* Panel Kontrol */}
        <div className="lg:col-span-6 flex flex-col gap-3">
          {tab === 'story' ? (
            <>
              <div className="bg-[#070E1C]/90 border border-[#48DFFF]/35 holo-card p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-tech text-[11px] text-[#48DFFF] font-bold">{stage.waveName}</span>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 3 }).map((_, idx) => (
                      <Heart key={idx} className={`w-4 h-4 ${idx < hp ? 'text-[#FF2D55] fill-[#FF2D55]' : 'text-[#334155]'}`} />
                    ))}
                  </div>
                </div>

                {stage.glitchAlert && (
                  <div className="px-2.5 py-1 bg-[#F59E0B]/20 border border-[#F59E0B]/60 text-[#FDE68A] font-tech text-[11px] font-bold flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    <span>{stage.glitchAlert}</span>
                  </div>
                )}

                <div className="text-xs sm:text-sm font-body text-[#FFFFFF]">
                  <span className="text-[#7DD3FC] font-semibold">Target Serangan: </span>
                  <MathText text={stage.targetHintLabel} />
                </div>
                <p className="text-xs sm:text-sm font-body text-[#CBD5E1] leading-relaxed">
                  {stage.introNote}
                </p>
              </div>

              {/* Pemilih Sudut */}
              <div className="bg-[#070E1C]/90 border border-[#48DFFF]/35 holo-card p-3 space-y-2">
                <div className="flex items-center justify-between text-xs font-tech text-[#BAE6FD]">
                  <span>ATUR SUDUT BIDIKAN (θ)</span>
                  <span className="text-[#48DFFF] font-bold">{aim}°</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={360}
                  step={5}
                  value={aim}
                  onChange={(e) => setAim(Number(e.target.value))}
                  className="w-full accent-[#48DFFF] cursor-pointer"
                />
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_ANGLES.map((deg) => (
                    <button
                      key={deg}
                      type="button"
                      onClick={() => {
                        playSfx('angle-tick');
                        setAim(deg);
                      }}
                      className={`cursor-pointer px-2 py-1 text-[11px] font-tech border ${
                        aim === deg
                          ? 'bg-[#48DFFF] text-[#070E1C] border-[#FFFFFF] font-bold'
                          : 'bg-[#0B1730] text-[#E2E8F0] border-[#48DFFF]/25 hover:border-[#48DFFF]'
                      }`}
                    >
                      {deg}°
                    </button>
                  ))}
                </div>
              </div>

              {feedback && (
                <div
                  className={`p-3 border holo-card text-xs sm:text-sm font-body ${
                    feedback.ok
                      ? 'bg-[#10B981]/15 border-[#10B981]/60 text-[#A7F3D0]'
                      : 'bg-[#FF2D55]/15 border-[#FF2D55]/60 text-[#FECDD3]'
                  }`}
                >
                  <MathText text={feedback.msg} />
                </div>
              )}

              {hp <= 0 ? (
                <button
                  type="button"
                  onClick={handleRestartStory}
                  className="space-btn cursor-pointer w-full py-3 bg-[#FF2D55] text-[#FFFFFF] font-ui font-bold text-xs sm:text-sm flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>PERISAI HANCUR — ULANGI DARI GELOMBANG 1</span>
                </button>
              ) : allCleared ? (
                <button
                  type="button"
                  onClick={() => {
                    playSfx('ui-click');
                    if (onContinue) onContinue();
                  }}
                  className="space-btn cursor-pointer w-full py-3 bg-[#10B981] hover:bg-[#34D399] text-[#070E1C] font-ui font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.5)]"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>LANJUTKAN CERITA</span>
                </button>
              ) : feedback?.ok ? (
                <button
                  type="button"
                  onClick={handleNextStage}
                  className="space-btn cursor-pointer w-full py-3 bg-[#48DFFF] hover:bg-[#FFFFFF] text-[#070E1C] font-ui font-bold text-xs sm:text-sm flex items-center justify-center gap-2"
                >
                  <span>GELOMBANG BERIKUTNYA ({stageIdx + 2}/10)</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFireShield}
                  className="space-btn cursor-pointer w-full py-3 bg-[#3978F6] hover:bg-[#48DFFF] text-[#FFFFFF] hover:text-[#070E1C] font-ui font-bold text-xs sm:text-sm flex items-center justify-center gap-2"
                >
                  <Shield className="w-4 h-4" />
                  <span>PASANG PERISAI DI {aim}°</span>
                </button>
              )}
            </>
          ) : (
            <div className="bg-[#070E1C]/90 border border-[#D946EF]/40 holo-card p-4 space-y-3">
              <div className="font-tech text-xs text-[#F5D0FE] font-bold">
                SANDBOX EKSPLORASI PENCERMINAN
              </div>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    ['normal', 'Normal (θ)'],
                    ['mirror_y', 'Cermin Y (180°−θ)'],
                    ['mirror_x', 'Cermin X (−θ)'],
                    ['mirror_origin', 'Pusat (θ+180°)'],
                  ] as [MirrorMode, string][]
                ).map(([mKey, label]) => (
                  <button
                    key={mKey}
                    type="button"
                    onClick={() => {
                      playSfx('ui-click');
                      setExploreMode(mKey);
                    }}
                    className={`cursor-pointer py-2 px-2.5 text-xs font-ui font-semibold border ${
                      exploreMode === mKey
                        ? 'bg-[#D946EF] text-[#FFFFFF] border-[#FFFFFF]'
                        : 'bg-[#0B1730] text-[#E2E8F0] border-[#D946EF]/35'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div>
                <div className="flex justify-between text-xs font-tech text-[#BAE6FD] mb-1">
                  <span>Sudut Input (θ)</span>
                  <span className="text-[#48DFFF]">{exploreAim}° → Perisai {shieldPosAngle}°</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={360}
                  step={5}
                  value={exploreAim}
                  onChange={(e) => setExploreAim(Number(e.target.value))}
                  className="w-full accent-[#D946EF] cursor-pointer"
                />
              </div>
              {allCleared && onContinue && (
                <button
                  type="button"
                  onClick={() => {
                    playSfx('ui-click');
                    onContinue();
                  }}
                  className="space-btn cursor-pointer w-full py-2.5 bg-[#10B981] text-[#070E1C] font-ui font-bold text-xs"
                >
                  LANJUTKAN CERITA
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 4. SIMULASI 4 (HALAMAN 29): KALIBRASI KOSTUM MIKAEL — BEAST MODE
// ============================================================================

interface BeastAngleSpec {
  deg: 30 | 45 | 60 | 120;
  quadrant: string;
  radId: string;
  radLabel: string;
  radOptions: string[];
  cosVal: string;
  sinVal: string;
  mirrorXDeg: number;
  mirrorXCos: string;
  mirrorXSin: string;
  mirrorYDeg: number;
  mirrorYCos: string;
  mirrorYSin: string;
  chips: string[];
}

const BEAST_SPECS: Record<30 | 45 | 60 | 120, BeastAngleSpec> = {
  30: {
    deg: 30,
    quadrant: 'Kuadran I',
    radId: 'π/6',
    radLabel: 'π/6',
    radOptions: ['π/6', 'π/4', 'π/3', '2π/3'],
    cosVal: '+½√3',
    sinVal: '+½',
    mirrorXDeg: -30,
    mirrorXCos: '+½√3',
    mirrorXSin: '−½',
    mirrorYDeg: 150,
    mirrorYCos: '−½√3',
    mirrorYSin: '+½',
    chips: ['+½', '−½', '+½√3', '−½√3'],
  },
  45: {
    deg: 45,
    quadrant: 'Kuadran I',
    radId: 'π/4',
    radLabel: 'π/4',
    radOptions: ['π/6', 'π/4', 'π/3', '3π/4'],
    cosVal: '+½√2',
    sinVal: '+½√2',
    mirrorXDeg: -45,
    mirrorXCos: '+½√2',
    mirrorXSin: '−½√2',
    mirrorYDeg: 135,
    mirrorYCos: '−½√2',
    mirrorYSin: '+½√2',
    chips: ['+½√2', '−½√2', '+½', '−½'],
  },
  60: {
    deg: 60,
    quadrant: 'Kuadran I',
    radId: 'π/3',
    radLabel: 'π/3',
    radOptions: ['π/6', 'π/4', 'π/3', '2π/3'],
    cosVal: '+½',
    sinVal: '+½√3',
    mirrorXDeg: -60,
    mirrorXCos: '+½',
    mirrorXSin: '−½√3',
    mirrorYDeg: 120,
    mirrorYCos: '−½',
    mirrorYSin: '+½√3',
    chips: ['+½', '−½', '+½√3', '−½√3'],
  },
  120: {
    deg: 120,
    quadrant: 'Kuadran II (Wajib)',
    radId: '2π/3',
    radLabel: '2π/3',
    radOptions: ['π/3', '2π/3', '3π/4', '5π/6'],
    cosVal: '−½',
    sinVal: '+½√3',
    mirrorXDeg: -120,
    mirrorXCos: '−½',
    mirrorXSin: '−½√3',
    mirrorYDeg: 60,
    mirrorYCos: '+½',
    mirrorYSin: '+½√3',
    chips: ['+½', '−½', '+½√3', '−½√3'],
  },
};

export const BeastModeModule: React.FC<SectorModuleProps> = ({
  onComplete,
  onContinue,
  initialCompleted = false,
}) => {
  const [selectedDeg, setSelectedDeg] = useState<30 | 45 | 60 | 120>(30);
  const [phase, setPhase] = useState<'rad' | 'mirrorX' | 'mirrorY' | 'done'>('rad');
  const [calibratedOptional, setCalibratedOptional] = useState<boolean>(initialCompleted);
  const [calibrated120, setCalibrated120] = useState<boolean>(initialCompleted);
  const [pickedCos, setPickedCos] = useState<string>('');
  const [pickedSin, setPickedSin] = useState<string>('');
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [completed, setCompleted] = useState<boolean>(initialCompleted);

  const spec = BEAST_SPECS[selectedDeg];
  const beastUnlocked = calibratedOptional && calibrated120;

  useEffect(() => {
    if (beastUnlocked && !completed) {
      setCompleted(true);
      onComplete();
    }
  }, [beastUnlocked, completed, onComplete]);

  const selectAngle = (deg: 30 | 45 | 60 | 120) => {
    playSfx('ui-click');
    setSelectedDeg(deg);
    setPhase('rad');
    setPickedCos('');
    setPickedSin('');
    setFeedback(null);
  };

  const handleRadPick = (opt: string) => {
    if (opt === spec.radId) {
      playSfx('quiz-success');
      setPhase('mirrorX');
      setPickedCos('');
      setPickedSin('');
      setFeedback({ ok: true, msg: `Benar! ${spec.deg}° = ${spec.radLabel} rad. Lanjut kalibrasi Cermin Sumbu-X (${spec.mirrorXDeg}°)!` });
    } else {
      playSfx('error');
      setFeedback({ ok: false, msg: `Belum tepat! Bagi ${spec.deg}° dengan 180° lalu kalikan π.` });
    }
  };

  const handleVerifyMirror = () => {
    const isX = phase === 'mirrorX';
    const expectedCos = isX ? spec.mirrorXCos : spec.mirrorYCos;
    const expectedSin = isX ? spec.mirrorXSin : spec.mirrorYSin;

    if (pickedCos === expectedCos && pickedSin === expectedSin) {
      playSfx('quiz-success');
      if (isX) {
        setPhase('mirrorY');
        setPickedCos('');
        setPickedSin('');
        setFeedback({
          ok: true,
          msg: `Cermin X (${spec.mirrorXDeg}°) terkalibrasi! Sekarang kalibrasi Cermin Sumbu-Y (${spec.mirrorYDeg}°).`,
        });
      } else {
        setPhase('done');
        if (selectedDeg === 120) {
          setCalibrated120(true);
        } else {
          setCalibratedOptional(true);
        }
        setFeedback({
          ok: true,
          msg: `Sudut ${spec.deg}° terkalibrasi penuh! ${selectedDeg !== 120 && !calibrated120 ? 'Sekarang klik sudut 120° (Wajib) untuk mengaktifkan BEAST MODE!' : ''}`,
        });
      }
    } else {
      playSfx('error');
      setFeedback({
        ok: false,
        msg: isX
          ? `Belum tepat! Di Cermin X (−θ), cos tetap (fungsi genap) sedangkan sin berbalik tanda (fungsi ganjil).`
          : `Belum tepat! Di Cermin Y (180°−θ), sin tetap sedangkan cos berbalik tanda.`,
      });
    }
  };

  const CX = 135;
  const CY = 135;
  const R = 92;
  const drawDeg = phase === 'mirrorX' ? spec.mirrorXDeg : phase === 'mirrorY' ? spec.mirrorYDeg : spec.deg;
  const rad = (drawDeg * Math.PI) / 180;
  const px = CX + R * Math.cos(rad);
  const py = CY - R * Math.sin(rad);

  return (
    <div className="relative bg-[#091326]/95 border border-[#D946EF]/50 holo-shell p-4 sm:p-5 lg:p-6 shadow-[0_0_40px_rgba(7,14,28,0.9)] overflow-hidden">
      <HoloPanelFX accent="magenta" />
      <HudCorners color="magenta" size="md" />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#D946EF]/30 pb-3 mb-4">
        <div>
          <div className="font-tech text-[11px] text-[#F5D0FE] tracking-[0.2em]">
            [BEAST-CAL-29] // KALIBRASI KOSTUM MIKAEL
          </div>
          <h2 className="font-heading font-bold text-base sm:text-xl text-[#FFFFFF]">
            AKTIVASI BEAST MODE: LINGKARAN SATUAN
          </h2>
        </div>

        <div
          className={`px-3 py-1 border font-tech text-xs font-bold ${
            beastUnlocked
              ? 'bg-[#10B981]/25 border-[#10B981] text-[#A7F3D0]'
              : 'bg-[#D946EF]/20 border-[#D946EF]/60 text-[#F5D0FE]'
          }`}
        >
          {beastUnlocked ? 'BEAST MODE AKTIF!' : `PROGRESS: ${(calibratedOptional ? 1 : 0) + (calibrated120 ? 1 : 0)}/2`}
        </div>
      </div>

      {/* Pilihan Sudut Kalibrasi */}
      <div className="relative z-10 flex flex-wrap items-center gap-2 mb-4">
        {([30, 45, 60] as const).map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => selectAngle(d)}
            className={`space-btn cursor-pointer px-3 py-1.5 text-xs font-ui font-bold border ${
              selectedDeg === d
                ? 'bg-[#48DFFF] text-[#070E1C] border-[#FFFFFF]'
                : 'bg-[#111D32] text-[#BAE6FD] border-[#48DFFF]/40'
            }`}
          >
            {d}° (Kuadran I {calibratedOptional ? '✓' : ''})
          </button>
        ))}
        <button
          type="button"
          onClick={() => selectAngle(120)}
          className={`space-btn cursor-pointer px-3 py-1.5 text-xs font-ui font-bold border ${
            selectedDeg === 120
              ? 'bg-[#D946EF] text-[#FFFFFF] border-[#FFFFFF]'
              : 'bg-[#111D32] text-[#F5D0FE] border-[#D946EF]/50'
          }`}
        >
          120° (Kuadran II — Wajib {calibrated120 ? '✓' : ''})
        </button>
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Visualisasi Lingkaran Satuan */}
        <div className="lg:col-span-5 bg-[#060C19] border border-[#48DFFF]/35 holo-card p-3 flex flex-col items-center">
          <svg viewBox="0 0 270 270" className="w-full max-w-[250px] h-auto">
            <circle cx={CX} cy={CY} r={R} fill="rgba(72,223,255,0.05)" stroke="rgba(148,163,184,0.45)" strokeWidth="2" />
            <line x1={CX - R - 18} y1={CY} x2={CX + R + 18} y2={CY} stroke="rgba(148,163,184,0.35)" />
            <line x1={CX} y1={CY - R - 18} x2={CX} y2={CY + R + 18} stroke="rgba(148,163,184,0.35)" />
            {/* Cos (biru) & Sin (oranye/amber) */}
            <line x1={CX} y1={CY} x2={px} y2={CY} stroke="#38BDF8" strokeWidth="3.5" />
            <line x1={px} y1={CY} x2={px} y2={py} stroke="#F59E0B" strokeWidth="3.5" />
            <line x1={CX} y1={CY} x2={px} y2={py} stroke="#FFFFFF" strokeWidth="2" />
            <circle cx={px} cy={py} r="6" fill="#D946EF" stroke="#FFFFFF" strokeWidth="1.5" />
            <text x={CX} y={CY + R + 22} textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold" fontFamily="monospace">
              θ aktif: {drawDeg}°
            </text>
          </svg>
          <div className="text-[11px] font-tech text-[#BAE6FD] mt-1">
            Biru = cos θ &nbsp;|&nbsp; Oranye = sin θ
          </div>
        </div>

        {/* Panel Kalibrasi */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          {phase === 'rad' && (
            <div className="bg-[#070E1C]/90 border border-[#48DFFF]/35 holo-card p-4 space-y-3">
              <div className="font-tech text-xs text-[#48DFFF] font-bold">
                TAHAP 1: KONVERSI {spec.deg}° KE RADIAN ({spec.quadrant})
              </div>
              <p className="text-xs sm:text-sm font-body text-[#E2E8F0]">
                Pilih bentuk radian yang tepat untuk sudut <strong className="text-[#FFFFFF]">{spec.deg}°</strong>:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {spec.radOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleRadPick(opt)}
                    className="space-btn cursor-pointer py-2.5 bg-[#0B1730] hover:bg-[#48DFFF] text-[#FFFFFF] hover:text-[#070E1C] border border-[#48DFFF]/45 font-tech font-bold text-sm"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {(phase === 'mirrorX' || phase === 'mirrorY') && (
            <div className="bg-[#070E1C]/90 border border-[#D946EF]/45 holo-card p-4 space-y-3">
              <div className="font-tech text-xs text-[#F5D0FE] font-bold">
                {phase === 'mirrorX'
                  ? `TAHAP 2: CERMIN SUMBU-X (${spec.mirrorXDeg}°)`
                  : `TAHAP 3: CERMIN SUMBU-Y (${spec.mirrorYDeg}°)`}
              </div>
              <p className="text-xs font-body text-[#CBD5E1]">
                Nilai dasar {spec.deg}°: cos = {spec.cosVal}, sin = {spec.sinVal}. Tentukan cos & sin setelah pencerminan:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <div className="text-[11px] font-tech text-[#38BDF8] mb-1">Pilih cos({phase === 'mirrorX' ? spec.mirrorXDeg : spec.mirrorYDeg}°):</div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {spec.chips.map((c) => (
                      <button
                        key={`cos-${c}`}
                        type="button"
                        onClick={() => {
                          playSfx('symbol-tap');
                          setPickedCos(c);
                        }}
                        className={`cursor-pointer py-1.5 text-xs font-tech font-bold border ${
                          pickedCos === c
                            ? 'bg-[#38BDF8] text-[#070E1C] border-[#FFFFFF]'
                            : 'bg-[#0B1730] text-[#E2E8F0] border-[#38BDF8]/35'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-tech text-[#F59E0B] mb-1">Pilih sin({phase === 'mirrorX' ? spec.mirrorXDeg : spec.mirrorYDeg}°):</div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {spec.chips.map((c) => (
                      <button
                        key={`sin-${c}`}
                        type="button"
                        onClick={() => {
                          playSfx('symbol-tap');
                          setPickedSin(c);
                        }}
                        className={`cursor-pointer py-1.5 text-xs font-tech font-bold border ${
                          pickedSin === c
                            ? 'bg-[#F59E0B] text-[#070E1C] border-[#FFFFFF]'
                            : 'bg-[#0B1730] text-[#E2E8F0] border-[#F59E0B]/35'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                disabled={!pickedCos || !pickedSin}
                onClick={handleVerifyMirror}
                className="space-btn cursor-pointer disabled:opacity-40 w-full py-2.5 bg-[#D946EF] hover:bg-[#E879F9] text-[#FFFFFF] font-ui font-bold text-xs tracking-wider"
              >
                VERIFIKASI KALIBRASI
              </button>
            </div>
          )}

          {feedback && (
            <div
              className={`p-3 border holo-card text-xs sm:text-sm font-body ${
                feedback.ok
                  ? 'bg-[#10B981]/15 border-[#10B981]/60 text-[#A7F3D0]'
                  : 'bg-[#FF2D55]/15 border-[#FF2D55]/60 text-[#FECDD3]'
              }`}
            >
              {feedback.msg}
            </div>
          )}

          {beastUnlocked && (
            <button
              type="button"
              onClick={() => {
                playSfx('ui-click');
                if (onContinue) onContinue();
              }}
              className="space-btn cursor-pointer w-full py-3 bg-[#10B981] hover:bg-[#34D399] text-[#070E1C] font-ui font-bold text-xs sm:text-sm tracking-wider flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(16,185,129,0.5)]"
            >
              <Zap className="w-4 h-4" />
              <span>BEAST MODE AKTIF — LANJUTKAN CERITA</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
