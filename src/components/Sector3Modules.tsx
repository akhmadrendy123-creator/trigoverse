import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Heart,
  HelpCircle,
  Lock,
  RotateCcw,
  RotateCw,
  Shield,
  Unlock,
  Zap,
} from 'lucide-react';
import { playSfx } from '../utils/soundEffects';
import { HoloPanelFX, HudCorners, MathFraction, MathSqrt } from './DummyScreens';

export interface SectorModuleProps {
  onComplete: () => void;
  onContinue?: () => void;
  initialCompleted?: boolean;
}

// ============================================================================
// RENDERER PERSAMAAN MATEMATIKA STANDAR (PECAHAN TEGAK & AKAR VINCULUM)
// Menghilangkan seluruh sintaks LaTeX mentah (\frac, \sqrt, \theta, \pi, dll.)
// ============================================================================

function findMatchingBrace(str: string, openIdx: number): number {
  let depth = 0;
  for (let i = openIdx; i < str.length; i++) {
    if (str[i] === '{') depth += 1;
    else if (str[i] === '}') {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
}

export function normalizeMathText(raw: string): string {
  let s = raw;
  // Normalisasi double-backslash jika berasal dari atribut JSX
  s = s.replace(/\\\\(?=[a-zA-Z;])/g, '\\');
  // Ubah ^{\circ} dan \circ menjadi derajat °
  s = s.replace(/\^\{\s*\\circ\s*\}/g, '°');
  s = s.replace(/\\circ\b/g, '°');
  // Ekstrak \text{...} (termasuk jika bersarang sederhana)
  for (let pass = 0; pass < 2; pass++) {
    s = s.replace(/\\text\{([^{}]*)\}/g, '$1');
  }
  // Simbol dan operator matematika
  s = s
    .replace(/\\theta\b/g, 'θ')
    .replace(/\\Delta\b/g, 'Δ')
    .replace(/\\pi\b/g, 'π')
    .replace(/\\sin\b/g, 'sin ')
    .replace(/\\cos\b/g, 'cos ')
    .replace(/\\tan\b/g, 'tan ')
    .replace(/\\csc\b/g, 'csc ')
    .replace(/\\sec\b/g, 'sec ')
    .replace(/\\cot\b/g, 'cot ')
    .replace(/\\times\b/g, ' × ')
    .replace(/\\cdot\b/g, ' · ')
    .replace(/\\Rightarrow\b/g, ' ⇒ ')
    .replace(/\\rightarrow\b|\\to\b/g, ' → ')
    .replace(/\\leq?\b/g, ' ≤ ')
    .replace(/\\geq?\b/g, ' ≥ ')
    .replace(/\\neq\b/g, ' ≠ ')
    .replace(/\\approx\b/g, ' ≈ ')
    .replace(/\\pm\b/g, '±')
    .replace(/\\quad\b/g, '   ')
    .replace(/\\;/g, ' ');
  // Rapikan spasi berlebih sebelum/sesudah tanda kurung
  s = s
    .replace(/\s+\(/g, '(')
    .replace(/(sin|cos|tan|csc|sec|cot)\s{2,}/g, '$1 ')
    .replace(/\s{2,}/g, ' ');
  return s;
}

function renderEquationNodes(expr: string, keyPrefix = 'eq'): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let i = 0;
  let k = 0;

  while (i < expr.length) {
    if (expr.startsWith('\\frac{', i)) {
      const numOpen = i + 5;
      const numClose = findMatchingBrace(expr, numOpen);
      if (numClose !== -1 && expr[numClose + 1] === '{') {
        const denOpen = numClose + 1;
        const denClose = findMatchingBrace(expr, denOpen);
        if (denClose !== -1) {
          const numStr = expr.slice(numOpen + 1, numClose);
          const denStr = expr.slice(denOpen + 1, denClose);
          nodes.push(
            <MathFraction
              key={`${keyPrefix}-f-${k++}`}
              top={<span className="text-[0.92em]">{renderEquationNodes(numStr, `${keyPrefix}-fn-${k}`)}</span>}
              bottom={<span className="text-[0.92em]">{renderEquationNodes(denStr, `${keyPrefix}-fd-${k}`)}</span>}
              lineClassName="border-current"
            />
          );
          i = denClose + 1;
          continue;
        }
      }
    }

    if (expr.startsWith('\\sqrt{', i)) {
      const open = i + 5;
      const close = findMatchingBrace(expr, open);
      if (close !== -1) {
        const inner = expr.slice(open + 1, close);
        nodes.push(
          <MathSqrt key={`${keyPrefix}-r-${k++}`}>
            {renderEquationNodes(inner, `${keyPrefix}-rn-${k}`)}
          </MathSqrt>
        );
        i = close + 1;
        continue;
      }
    }

    if (expr.startsWith('^{', i)) {
      const open = i + 1;
      const close = findMatchingBrace(expr, open);
      if (close !== -1) {
        const inner = expr.slice(open + 1, close);
        nodes.push(
          <sup key={`${keyPrefix}-sup-${k++}`} className="text-[0.74em] leading-none ml-[0.5px]">
            {renderEquationNodes(inner, `${keyPrefix}-supn-${k}`)}
          </sup>
        );
        i = close + 1;
        continue;
      }
    }

    if (expr.startsWith('_{', i)) {
      const open = i + 1;
      const close = findMatchingBrace(expr, open);
      if (close !== -1) {
        const inner = expr.slice(open + 1, close);
        nodes.push(
          <sub key={`${keyPrefix}-sub-${k++}`} className="text-[0.74em] leading-none ml-[0.5px]">
            {renderEquationNodes(inner, `${keyPrefix}-subn-${k}`)}
          </sub>
        );
        i = close + 1;
        continue;
      }
    }

    let nextSpecial = expr.length;
    for (const marker of ['\\frac{', '\\sqrt{', '^{', '_{']) {
      const idx = expr.indexOf(marker, i);
      if (idx !== -1 && idx < nextSpecial) nextSpecial = idx;
    }
    if (nextSpecial === i) nextSpecial = i + 1;

    nodes.push(<React.Fragment key={`${keyPrefix}-t-${k++}`}>{expr.slice(i, nextSpecial)}</React.Fragment>);
    i = nextSpecial;
  }

  return nodes;
}

export const EquationText: React.FC<{ text: string; className?: string }> = ({
  text,
  className = '',
}) => {
  const clean = normalizeMathText(text);
  return <span className={`inline leading-relaxed ${className}`}>{renderEquationNodes(clean)}</span>;
};

// ============================================================================
// KOMPONEN PECAHAN VERTIKAL SVG (UNTUK RODA BRANKAS RADIAN)
// ============================================================================

const SvgStackedFraction: React.FC<{
  cx: number;
  cy: number;
  num: string;
  den?: string;
  suffix?: string;
  textColor: string;
  lineColor: string;
  fontSize?: number;
}> = ({ cx, cy, num, den, suffix = '', textColor, lineColor, fontSize = 10 }) => {
  if (!den) {
    return (
      <text
        x={cx}
        y={cy + fontSize * 0.36}
        textAnchor="middle"
        fill={textColor}
        fontSize={fontSize + 1}
        fontWeight="700"
        fontFamily="monospace"
      >
        {num}
        {suffix}
      </text>
    );
  }
  const hasSuffix = suffix.length > 0;
  const fracX = hasSuffix ? cx - 4 : cx;
  const barHalfW = Math.max(num.length, den.length) * (fontSize * 0.34) + 3;
  return (
    <g>
      <text
        x={fracX}
        y={cy - 2.5}
        textAnchor="middle"
        fill={textColor}
        fontSize={fontSize}
        fontWeight="700"
        fontFamily="monospace"
      >
        {num}
      </text>
      <line x1={fracX - barHalfW} y1={cy} x2={fracX + barHalfW} y2={cy} stroke={lineColor} strokeWidth="1.4" />
      <text
        x={fracX}
        y={cy + fontSize + 0.5}
        textAnchor="middle"
        fill={textColor}
        fontSize={fontSize}
        fontWeight="700"
        fontFamily="monospace"
      >
        {den}
      </text>
      {hasSuffix && (
        <text
          x={fracX + barHalfW + 5}
          y={cy + 3.5}
          textAnchor="middle"
          fill={textColor}
          fontSize={fontSize + 1}
          fontWeight="700"
          fontFamily="monospace"
        >
          {suffix}
        </text>
      )}
    </g>
  );
};

// ============================================================================
// 1. SIMULASI 1 (HALAMAN 4-9): ASAL-USUL NILAI RADIAN (6 LANGKAH + KALKULATOR)
// ============================================================================

const ROPE_SEGMENTS = [
  { idx: 1, start: 0, end: 1, color: '#22D3EE', label: 'Tali 1' },
  { idx: 2, start: 1, end: 2, color: '#38BDF8', label: 'Tali 2' },
  { idx: 3, start: 2, end: 3, color: '#E879F9', label: 'Tali 3' },
  { idx: 4, start: 3, end: 4, color: '#A855F7', label: 'Tali 4' },
  { idx: 5, start: 4, end: 5, color: '#60A5FA', label: 'Tali 5' },
  { idx: 6, start: 5, end: 6, color: '#34D399', label: 'Tali 6' },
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
    title: 'Mengenal Jari-Jari Lingkaran (r)',
    badge: 'LANGKAH 1 dari 6 // JARI-JARI',
    caption: 'Jari-jari = r',
    subtext: 'Jarak dari titik pusat ke sisi lingkaran.',
    body: 'Sudut biasanya kita ukur dengan derajat. Namun pada brankas kuno ini, sudut diukur dengan satuan alami bernama Radian, yang dimulai dari panjang jari-jari r.',
    formula: 'Panjang jari-jari = r',
  },
  {
    step: 2,
    title: 'Menyiapkan Tali Lurus Sepanjang r',
    badge: 'LANGKAH 2 dari 6 // UKURAN TALI',
    caption: 'Panjang tali = Jari-jari r',
    subtext: 'Garis kuning berdiri di sisi kanan memiliki panjang persis sama dengan r.',
    body: 'Ambil seutas tali lurus dengan panjang tepat sama dengan jari-jari lingkaran (r). Tali inilah yang akan ditempelkan ke keliling lingkaran.',
    formula: 'Panjang tali = r',
  },
  {
    step: 3,
    title: 'Membentuk Sudut 1 Radian',
    badge: 'LANGKAH 3 dari 6 // DEFINISI 1 RADIAN',
    caption: '1 radian ≈ 57,3°',
    subtext: 'Busur sepanjang r selalu mengapit sudut sebesar 1 radian.',
    body: 'Saat tali sepanjang r dilengkungkan menempel pada tepi lingkaran, sudut yang terbentuk di pusat lingkaran didefinisikan sebagai tepat 1 radian.',
    formula: 'Panjang busur = r  ⇒  Sudut = 1 radian ≈ 57,3°',
  },
  {
    step: 4,
    title: 'Setengah Keliling Lingkaran = π Radian',
    badge: 'LANGKAH 4 dari 6 // SETENGAH LINGKARAN (180°)',
    caption: '180° = π rad ≈ 3,14 tali',
    subtext: 'Butuh 3 tali penuh ditambah sedikit celah 0,14159... tali!',
    body: 'Untuk menutup setengah lingkaran (180°), 3 utas tali masih menyisakan celah kecil sebesar 0,14159... kali r. Totalnya tepat 3,14159... atau bilangan π! Karena itu, 180° = π radian.',
    formula: '3 tali + 0,14159... tali = π radian = 180°',
  },
  {
    step: 5,
    title: 'Satu Putaran Penuh = 2π Radian',
    badge: 'LANGKAH 5 dari 6 // SATU LINGKARAN (360°)',
    caption: '360° = 2π rad ≈ 6,28 tali',
    subtext: 'Dua kali setengah lingkaran: 6 tali penuh + 0,28318... sisa tali.',
    body: 'Untuk melingkari satu putaran penuh (360°), dibutuhkan dua kali setengah lingkaran, yaitu 2 × π radian = 2π radian (sekitar 6,28 utas tali r).',
    formula: '1 putaran penuh = 360° = 2π radian',
  },
  {
    step: 6,
    title: 'Cara Mengubah Derajat ↔ Radian',
    badge: 'LANGKAH 6 dari 6 // KUNCI KONVERSI',
    caption: 'θ° × \\frac{\\pi}{180^{\\circ}} = Radian',
    subtext: 'Coba pilih sudut di panel kanan untuk melihat contoh konversinya!',
    body: 'Karena 180° = π radian, mengubah sudut derajat menjadi radian cukup dengan mengalikannya dengan \\frac{\\pi}{180^{\\circ}}. Sebaliknya, cukup ganti π menjadi 180° untuk kembali ke derajat.',
    formula: 'Contoh: 30° × \\frac{\\pi}{180^{\\circ}} = \\frac{1}{6}π rad   |   60° × \\frac{\\pi}{180^{\\circ}} = \\frac{1}{3}π rad',
  },
];

const CONVERSION_DEMOS = [
  { deg: 30, rad: '\\frac{1}{6}π rad' },
  { deg: 45, rad: '\\frac{1}{4}π rad' },
  { deg: 60, rad: '\\frac{1}{3}π rad' },
  { deg: 90, rad: '\\frac{1}{2}π rad' },
  { deg: 120, rad: '\\frac{2}{3}π rad' },
  { deg: 180, rad: 'π rad' },
];

export const AsalUsulRadianModule: React.FC<SectorModuleProps> = ({
  onComplete,
  onContinue,
  initialCompleted = false,
}) => {
  const [scene, setScene] = useState<number>(1);
  const [progress, setProgress] = useState<number>(0);
  const [replayNonce, setReplayNonce] = useState<number>(0);
  const [demoIdx, setDemoIdx] = useState<number>(0);
  const [demoNonce, setDemoNonce] = useState<number>(0);
  const [demoProgress, setDemoProgress] = useState<number>(0);
  const [completed, setCompleted] = useState<boolean>(initialCompleted);

  const changeScene = (nextScene: number) => {
    setProgress(0);
    setDemoProgress(0);
    setDemoNonce(0);
    if (nextScene === scene) setReplayNonce((nonce) => nonce + 1);
    else setScene(nextScene);
  };

  useEffect(() => {
    let rafId = 0;
    const start = performance.now();
    const duration = scene >= 4 ? 2700 : 1900;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      setProgress(eased);
      if (t < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [scene, replayNonce]);

  useEffect(() => {
    if (scene !== 6) return;
    let rafId = 0;
    const delayTimer = window.setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 1200);
        const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        setDemoProgress(eased);
        if (t < 1) rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }, demoNonce > 0 ? 100 : 2400);
    return () => {
      window.clearTimeout(delayTimer);
      cancelAnimationFrame(rafId);
    };
  }, [scene, demoIdx, replayNonce, demoNonce]);

  useEffect(() => {
    if (scene === 6 && !completed) {
      setCompleted(true);
      onComplete();
    }
  }, [scene, completed, onComplete]);

  const CX = 160;
  const CY = 160;
  const R = 96;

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
  const activeDemo = CONVERSION_DEMOS[demoIdx];
  const radiusDrawProgress = scene === 1
    ? progress
    : scene === 3
      ? Math.min(1, progress / 0.34)
      : 1;
  const radianArcProgress = Math.min(1, Math.max(0, (progress - 0.34) / 0.66));
  const demoAngle = (activeDemo.deg * Math.PI) / 180;

  return (
    <div className="relative bg-[#050B17]/88 border border-[#22D3EE]/60 holo-shell p-4 sm:p-5 lg:p-6 shadow-[0_0_45px_rgba(6,182,212,0.2)] overflow-hidden">
      <HoloPanelFX accent="cyan" />
      <HudCorners color="cyan" size="md" />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#22D3EE]/30 pb-3 mb-4">
        <div>
          <div className="font-tech text-[11px] text-[#67E8F9] tracking-[0.2em] uppercase">
            {meta.badge}
          </div>
          <h2 className="font-heading font-bold text-base sm:text-xl text-[#FFFFFF] mt-0.5">
            SIMULASI ASAL-USUL NILAI RADIAN
          </h2>
        </div>

        <div className="flex items-center gap-1.5">
          {RADIAN_SCENES.map((s) => (
            <button
              key={s.step}
              type="button"
              onClick={() => {
                playSfx('ui-click');
                changeScene(s.step);
              }}
              className={`cursor-pointer w-8 h-8 rounded-sm font-tech text-xs font-bold border transition-all ${
                scene === s.step
                  ? 'bg-[#22D3EE] border-[#FFFFFF] text-[#040914] shadow-[0_0_14px_rgba(34,211,238,0.65)]'
                  : s.step < scene
                    ? 'bg-[#065F46] border-[#34D399] text-[#FFFFFF]'
                    : 'bg-[#0B1730] border-[#22D3EE]/40 text-[#E0F2FE] hover:border-[#22D3EE]'
              }`}
            >
              {s.step}
            </button>
          ))}
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Visualisasi SVG */}
        <div className="lg:col-span-6 bg-[#040914] border border-[#22D3EE]/40 holo-card p-3 sm:p-4 flex flex-col items-center">
          <svg viewBox="0 0 320 320" className="w-full max-w-[295px] h-auto">
            <line x1={CX - R - 26} y1={CY} x2={CX + R + 26} y2={CY} stroke="rgba(103,232,249,0.28)" strokeDasharray="4 4" />
            <line x1={CX} y1={CY - R - 26} x2={CX} y2={CY + R + 26} stroke="rgba(103,232,249,0.28)" strokeDasharray="4 4" />
            <circle cx={CX} cy={CY} r={R} fill="none" stroke="rgba(226,232,240,0.45)" strokeWidth="2.5" />

            {scene === 3 && (
              <>
                <path d={sectorPath(0, radianArcProgress)} fill="rgba(34,211,238,0.24)" />
                <path d={arcPath(0, radianArcProgress)} fill="none" stroke="#22D3EE" strokeWidth="6.5" strokeLinecap="round" />
                <line x1={CX} y1={CY} x2={CX + R * Math.cos(-radianArcProgress)} y2={CY + R * Math.sin(-radianArcProgress)} stroke="#E879F9" strokeWidth="2.8" />
                <rect x={CX + 22} y={CY - 34} width="58" height="22" rx="4" fill="#040914" stroke="#22D3EE" opacity={radianArcProgress} />
                <text x={CX + 51} y={CY - 19} textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="bold" fontFamily="monospace" opacity={radianArcProgress}>
                  1 rad
                </text>
              </>
            )}

            {scene === 4 && (
              <>
                <path d={sectorPath(0, Math.PI * progress)} fill="rgba(34,211,238,0.16)" />
                {ROPE_SEGMENTS.slice(0, 3).map((seg) => {
                  const activeEnd = Math.min(seg.end, progress * Math.PI);
                  if (activeEnd <= seg.start) return null;
                  const mid = (seg.start + activeEnd) / 2;
                  const lx = CX + (R + 18) * Math.cos(-mid);
                  const ly = CY + (R + 18) * Math.sin(-mid);
                  return (
                    <g key={seg.idx}>
                      <path d={arcPath(seg.start, activeEnd)} fill="none" stroke={seg.color} strokeWidth="6.5" strokeLinecap="round" />
                      {activeEnd - seg.start > 0.05 && (
                        <text x={lx} y={ly + 4} textAnchor="middle" fill={seg.color} fontSize="11" fontWeight="bold" opacity={Math.min(1, (activeEnd - seg.start) / 0.35)}>
                          {seg.idx}
                        </text>
                      )}
                    </g>
                  );
                })}
                {progress * Math.PI > 3 && (
                  <path d={arcPath(3, Math.min(Math.PI, progress * Math.PI))} fill="none" stroke="#FBBF24" strokeWidth="7.5" strokeLinecap="round" />
                )}
                <rect x={CX - 66} y={CY - 52} width="132" height="22" rx="4" fill="#040914" stroke="#FBBF24" opacity={Math.min(1, progress * 2)} />
                <text x={CX} y={CY - 37} textAnchor="middle" fill="#FDE68A" fontSize="11.5" fontWeight="bold" fontFamily="monospace" opacity={Math.min(1, progress * 2)}>
                  3 + 0,14159... = π
                </text>
              </>
            )}

            {scene >= 5 && (
              <>
                <path d={sectorPath(0, Math.min(Math.PI * 1.999, 2 * Math.PI * progress))} fill="rgba(232,121,249,0.14)" />
                {ROPE_SEGMENTS.map((seg) => {
                  const limit = progress * 2 * Math.PI;
                  const activeEnd = Math.min(seg.end, limit);
                  if (activeEnd <= seg.start) return null;
                  const mid = (seg.start + activeEnd) / 2;
                  const lx = CX + (R + 18) * Math.cos(-mid);
                  const ly = CY + (R + 18) * Math.sin(-mid);
                  return (
                    <g key={seg.idx}>
                      <path d={arcPath(seg.start, activeEnd)} fill="none" stroke={seg.color} strokeWidth="6.5" strokeLinecap="round" />
                      {activeEnd - seg.start > 0.05 && (
                        <text x={lx} y={ly + 4} textAnchor="middle" fill={seg.color} fontSize="11" fontWeight="bold" opacity={Math.min(1, (activeEnd - seg.start) / 0.35)}>
                          {seg.idx}
                        </text>
                      )}
                    </g>
                  );
                })}
                {progress * 2 * Math.PI > 6 && (
                  <path d={arcPath(6, Math.min(2 * Math.PI - 0.01, progress * 2 * Math.PI))} fill="none" stroke="#FBBF24" strokeWidth="7.5" strokeLinecap="round" />
                )}
                <rect x={CX - 64} y={CY - 28} width="128" height="24" rx="4" fill="#040914" stroke="#22D3EE" opacity={Math.min(1, progress * 2)} />
                <text x={CX} y={CY - 12} textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="bold" fontFamily="monospace" opacity={Math.min(1, progress * 2)}>
                  2π rad ≈ 6,28 r
                </text>
              </>
            )}

            {scene === 6 && demoProgress > 0 && (
              <>
                <path d={arcPath(0, Math.max(0.001, demoAngle * demoProgress), R - 8)} fill="none" stroke="#FDE68A" strokeWidth="3.5" strokeLinecap="round" opacity="0.95" />
                <line
                  x1={CX}
                  y1={CY}
                  x2={CX + (R - 8) * Math.cos(-demoAngle * demoProgress)}
                  y2={CY + (R - 8) * Math.sin(-demoAngle * demoProgress)}
                  stroke="#FDE68A"
                  strokeWidth="2.5"
                  strokeDasharray="4 3"
                />
              </>
            )}

            <line x1={CX} y1={CY} x2={CX + R * radiusDrawProgress} y2={CY} stroke="#22D3EE" strokeWidth="3.2" />
            <rect x={CX + R * 0.4} y={CY + 6} width="18" height="16" rx="3" fill="#040914" opacity={radiusDrawProgress} />
            <text x={CX + R * 0.4 + 9} y={CY + 18} textAnchor="middle" fill="#67E8F9" fontSize="12" fontWeight="bold" opacity={radiusDrawProgress}>
              r
            </text>

            {scene === 2 && (
              <>
                <line x1={CX + R} y1={CY} x2={CX + R} y2={CY - R * progress} stroke="#FBBF24" strokeWidth="6.5" strokeLinecap="round" />
                <rect x={CX + R - 54} y={CY - R * 0.56} width="50" height="19" rx="4" fill="#040914" stroke="#FBBF24" opacity={progress} />
                <text x={CX + R - 29} y={CY - R * 0.56 + 13} textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="bold" opacity={progress}>
                  Tali = r
                </text>
              </>
            )}

            <circle cx={CX} cy={CY} r="5" fill="#FFFFFF" stroke="#22D3EE" strokeWidth="2" />
          </svg>

          <div className="mt-2 text-center">
            <div className="inline-block px-3 py-1 bg-[#082F49] border border-[#22D3EE] font-tech text-xs text-[#FFFFFF] font-bold transition-opacity duration-300" style={{ opacity: Math.min(1, progress * 1.7) }}>
              <EquationText text={meta.caption} />
            </div>
            <p className="text-xs font-body text-[#E0F2FE] mt-1.5 transition-opacity duration-300" style={{ opacity: Math.min(1, progress * 1.7) }}>{meta.subtext}</p>
          </div>
        </div>

        {/* Panel Penjelasan */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-3">
          <div className="bg-[#081224] border border-[#22D3EE]/40 holo-card p-4 sm:p-5 space-y-3">
            <div className="flex items-center gap-2 text-[#67E8F9] font-heading font-bold text-base sm:text-lg transition-all duration-300" style={{ opacity: Math.min(1, progress * 1.8), transform: `translateY(${(1 - progress) * 8}px)` }}>
              <BookOpen className="w-5 h-5 shrink-0" />
              <span>{meta.title}</span>
            </div>

            <div className="font-body text-sm sm:text-base text-[#FFFFFF] leading-relaxed transition-all duration-300" style={{ opacity: Math.min(1, progress * 1.8), transform: `translateY(${(1 - progress) * 8}px)` }}>
              <EquationText text={meta.body} />
            </div>

            {meta.formula && (
              <div className="bg-[#040914] border border-[#E879F9]/70 px-3.5 py-3 font-body text-sm text-[#FFFFFF] text-center transition-all duration-300" style={{ opacity: Math.min(1, progress * 1.8), transform: `translateY(${(1 - progress) * 8}px)` }}>
                <EquationText text={meta.formula} />
              </div>
            )}

            {scene === 6 && (
              <div className="bg-[#040914] border border-[#22D3EE]/45 p-3 space-y-2">
                <div className="font-tech text-[11px] text-[#67E8F9] font-bold">
                  UJI COBA KONVERSI CEPAT:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {CONVERSION_DEMOS.map((item, idx) => (
                    <button
                      key={item.deg}
                      type="button"
                      onClick={() => {
                        playSfx('ui-click');
                        setDemoProgress(0);
                        setDemoIdx(idx);
                        setDemoNonce((nonce) => nonce + 1);
                      }}
                      className={`cursor-pointer px-2.5 py-1 text-xs font-tech border ${
                        demoIdx === idx
                          ? 'bg-[#22D3EE] text-[#040914] border-[#FFFFFF] font-bold'
                          : 'bg-[#0B1730] text-[#FFFFFF] border-[#22D3EE]/35'
                      }`}
                    >
                      {item.deg}°
                    </button>
                  ))}
                </div>
                <div
                  className="pt-1 text-center font-body text-sm text-[#A7F3D0]"
                  style={{ clipPath: `inset(0 ${100 - demoProgress * 100}% 0 0)` }}
                >
                  <EquationText
                    text={`${activeDemo.deg}° × \\frac{\\pi}{180^{\\circ}} = ${activeDemo.rad}`}
                  />
                </div>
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
                  changeScene(Math.max(1, scene - 1));
                }}
                className="space-btn cursor-pointer disabled:opacity-40 px-3 py-2 bg-[#0B1730] border border-[#22D3EE]/50 text-[#FFFFFF] text-xs font-ui font-bold flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Sebelumnya</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playSfx('ui-click');
                  changeScene(scene);
                }}
                className="space-btn cursor-pointer px-3 py-2 bg-[#0B1730] border border-[#E879F9]/60 text-[#F5D0FE] text-xs font-ui font-bold flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Ulangi</span>
              </button>
            </div>

            {scene < 6 ? (
              <div className="flex flex-wrap items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playSfx('ui-click');
                    changeScene(Math.min(6, scene + 1));
                  }}
                  className="space-btn cursor-pointer px-4 py-2 bg-[#22D3EE] hover:bg-[#FFFFFF] text-[#040914] text-xs sm:text-sm font-ui font-bold flex items-center gap-1.5"
                >
                  <span>Langkah Berikutnya</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
                {(initialCompleted || completed) && (
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('ui-click');
                      if (onContinue) onContinue();
                    }}
                    className="space-btn cursor-pointer px-4 py-2 bg-[#10B981] hover:bg-[#34D399] text-[#040914] text-xs sm:text-sm font-ui font-bold flex items-center gap-1.5 shadow-[0_0_18px_rgba(16,185,129,0.4)]"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>LANJUTKAN CERITA</span>
                  </button>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  playSfx('ui-click');
                  if (onContinue) onContinue();
                }}
                className="space-btn cursor-pointer px-4 py-2.5 bg-[#10B981] hover:bg-[#34D399] text-[#040914] text-xs sm:text-sm font-ui font-bold flex items-center gap-1.5 shadow-[0_0_20px_rgba(16,185,129,0.5)]"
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
// 2. SIMULASI 2 (HALAMAN 19): BRANKAS RADIAN FUTURISTIK (KALKULATOR & DIAL)
// ============================================================================

interface VaultMarker {
  id: string;
  num: string;
  den?: string;
  suffix: string;
  eqText: string;
  deg: number;
}

const VAULT_MARKERS: VaultMarker[] = [
  { id: '2pi', num: '2', suffix: 'π', eqText: '2π rad', deg: 0 },
  { id: '1_9', num: '1', den: '9', suffix: 'π', eqText: '\\frac{1}{9}π rad', deg: 20 },
  { id: '2_9', num: '2', den: '9', suffix: 'π', eqText: '\\frac{2}{9}π rad', deg: 40 },
  { id: '1_3', num: '1', den: '3', suffix: 'π', eqText: '\\frac{1}{3}π rad', deg: 60 },
  { id: '4_9', num: '4', den: '9', suffix: 'π', eqText: '\\frac{4}{9}π rad', deg: 80 },
  { id: '1_2', num: '1', den: '2', suffix: 'π', eqText: '\\frac{1}{2}π rad', deg: 90 },
  { id: '5_9', num: '5', den: '9', suffix: 'π', eqText: '\\frac{5}{9}π rad', deg: 100 },
  { id: '2_3', num: '2', den: '3', suffix: 'π', eqText: '\\frac{2}{3}π rad', deg: 120 },
  { id: '9_10', num: '9', den: '10', suffix: 'π', eqText: '\\frac{9}{10}π rad', deg: 162 },
  { id: 'pi', num: 'π', suffix: '', eqText: 'π rad', deg: 180 },
  { id: '10_9', num: '10', den: '9', suffix: 'π', eqText: '\\frac{10}{9}π rad', deg: 200 },
  { id: '4_3', num: '4', den: '3', suffix: 'π', eqText: '\\frac{4}{3}π rad', deg: 240 },
  { id: '3_2', num: '3', den: '2', suffix: 'π', eqText: '\\frac{3}{2}π rad', deg: 270 },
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
      ? 'Brankas berhasil dibuka! Semua 6 kode kombinasi terverifikasi.'
      : 'Klik label radian di roda (atau putar panah) hingga menunjuk nilai radian dari 180°, lalu tekan CEK KOMBINASI.'
  );
  const [statusTone, setStatusTone] = useState<'info' | 'ok' | 'err'>(initialCompleted ? 'ok' : 'info');
  const [showHint, setShowHint] = useState<boolean>(false);
  const [hoveredMarker, setHoveredMarker] = useState<string | null>(null);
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
  const highlightedMarker = hoveredMarker
    ? VAULT_MARKERS.find((marker) => marker.id === hoveredMarker) ?? alignedMarker
    : alignedMarker;
  const highlightedDegree = highlightedMarker?.deg === 0 ? 360 : highlightedMarker?.deg;
  const topMarkerId = hoveredMarker ?? alignedMarker?.id;
  const orderedMarkers = useMemo(
    () => [...VAULT_MARKERS].sort((a, b) => Number(a.id === topMarkerId) - Number(b.id === topMarkerId)),
    [topMarkerId]
  );

  // Koordinat lingkaran standar matematika (0° kanan, 90° atas, 180° kiri, 270° bawah)
  const updateAngleFromPointer = (clientX: number, clientY: number) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const rad = Math.atan2(-(clientY - cy), clientX - cx);
    setAngle(normDeg(Math.round((rad * 180) / Math.PI)));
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
        setStatusMsg('SEMUA 6 KOMBINASI BENAR! Tekan BUKA PINTU & LANJUTKAN CERITA.');
        if (!completed) {
          setCompleted(true);
          onComplete();
        }
      } else {
        setStatusMsg(
          `Benar! ${currentTarget.label} = ${alignedMarker.eqText}. Sekarang pilih posisi radian dari ${VAULT_CODES[nextStep].label}!`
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
          `Belum tepat! ${
            alignedMarker
              ? `${alignedMarker.eqText} bukan pasangan ${currentTarget.label}`
              : 'Panah belum mengarah ke label radian'
          }. Sisa energi: ${nextLives}.`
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
    setStatusMsg('Klik label radian di roda (atau putar panah) hingga menunjuk nilai radian dari 180°, lalu tekan CEK KOMBINASI.');
  };

  const CX = 190;
  const CY = 190;
  const activeCode = VAULT_CODES[stepIdx];

  return (
    <div className="relative bg-[#050B17]/88 border border-[#22D3EE]/60 holo-shell p-4 sm:p-5 lg:p-6 shadow-[0_0_45px_rgba(6,182,212,0.2)] overflow-hidden">
      <HoloPanelFX accent="cyan" />
      <HudCorners color="cyan" size="md" />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#22D3EE]/30 pb-3 mb-4">
        <div>
          <div className="font-tech text-[11px] text-[#67E8F9] tracking-[0.2em]">
            [VAULT-RAD-19] // KOMBINASI KUNCI PINTU RADIAN
          </div>
          <h2 className="font-heading font-bold text-base sm:text-xl text-[#FFFFFF]">
            BRANKAS RADIAN FUTURISTIK
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 px-2.5 py-1 bg-[#040914] border border-[#FF2D55]/60">
            {Array.from({ length: 4 }).map((_, i) => (
              <Heart
                key={i}
                className={`w-4 h-4 ${i < lives ? 'text-[#FB7185] fill-[#FB7185]' : 'text-[#334155]'}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              playSfx('ui-click');
              setShowHint((v) => !v);
            }}
            className="space-btn cursor-pointer px-3 py-1 bg-[#082F49] border border-[#22D3EE] text-[#FFFFFF] text-xs font-ui font-bold flex items-center gap-1"
          >
            <HelpCircle className="w-3.5 h-3.5 text-[#67E8F9]" />
            <span>RUMUS BANTUAN</span>
          </button>
        </div>
      </div>

      {showHint && (
        <div className="relative z-10 mb-4 p-3.5 bg-[#040914] border border-[#22D3EE] holo-card text-xs sm:text-sm font-body text-[#FFFFFF]">
          <strong className="text-[#67E8F9]">Cara Menghitung: </strong>
          <EquationText
            text={
              '\\text{Nilai Radian} = \\theta^{\\circ} \\times \\frac{\\pi}{180^{\\circ}}. \\text{ Contoh: } 180^{\\circ} \\times \\frac{\\pi}{180^{\\circ}} = \\pi,\\; 200^{\\circ} \\times \\frac{\\pi}{180^{\\circ}} = \\frac{10}{9}\\pi,\\; 20^{\\circ} \\times \\frac{\\pi}{180^{\\circ}} = \\frac{1}{9}\\pi.'
            }
          />
        </div>
      )}

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Roda Brankas */}
        <div className="lg:col-span-7 flex flex-col items-center bg-[#040914] border border-[#22D3EE]/40 holo-card p-3">
          <svg
            ref={svgRef}
            viewBox="0 0 380 380"
            className="w-full max-w-[345px] h-auto touch-none select-none cursor-grab active:cursor-grabbing"
            onPointerDown={(e) => {
              if (unlocked || lives <= 0) return;
              draggingRef.current = true;
              setHoveredMarker(null);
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
            <circle cx={CX} cy={CY} r="166" fill="#071124" stroke="rgba(34,211,238,0.45)" strokeWidth="2.5" />
            <circle cx={CX} cy={CY} r="96" fill="#0B1932" stroke="rgba(232,121,249,0.55)" strokeWidth="2" />

            <g transform={`rotate(${-angle} ${CX} ${CY})`}>
              <line x1={CX} y1={CY} x2={CX + 92} y2={CY} stroke="#E879F9" strokeWidth="4.5" strokeLinecap="round" />
              <polygon points={`${CX + 101},${CY} ${CX + 82},${CY - 8} ${CX + 82},${CY + 8}`} fill="#22D3EE" />
            </g>

            <circle cx={CX} cy={CY} r="44" fill="#040914" stroke="#22D3EE" strokeWidth="2.8" />
            {alignedMarker ? (
              <SvgStackedFraction
                cx={CX}
                cy={CY - 3}
                num={alignedMarker.num}
                den={alignedMarker.den}
                suffix={alignedMarker.suffix}
                textColor="#FFFFFF"
                lineColor="#22D3EE"
                fontSize={12}
              />
            ) : (
              <text x={CX} y={CY} textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold" fontFamily="monospace">
                {angle}°
              </text>
            )}
            <text x={CX} y={CY + 25} textAnchor="middle" fill="#67E8F9" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
              {alignedMarker ? 'SIAP CEK' : 'PILIH LABEL'}
            </text>

            {orderedMarkers.map((m) => {
              const rad = (m.deg * Math.PI) / 180;
              const x1 = CX + 96 * Math.cos(rad);
              const y1 = CY - 96 * Math.sin(rad);
              const x2 = CX + 116 * Math.cos(rad);
              const y2 = CY - 116 * Math.sin(rad);
              const lx = CX + 144 * Math.cos(rad);
              const ly = CY - 144 * Math.sin(rad);
              const isSelected = alignedMarker?.id === m.id;
              const isHovered = hoveredMarker === m.id;
              const isActive = isSelected || isHovered;
              return (
                <g
                  key={m.id}
                  onPointerEnter={() => setHoveredMarker(m.id)}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (unlocked || lives <= 0) return;
                    playSfx('angle-tick');
                    setAngle(m.deg);
                  }}
                  className="cursor-pointer"
                  style={{
                    transformBox: 'fill-box',
                    transformOrigin: 'center',
                    transform: isHovered ? 'scale(1.12)' : 'scale(1)',
                    filter: isActive ? 'drop-shadow(0 0 7px rgba(34,211,238,0.8))' : 'none',
                    transition: 'transform 180ms ease, filter 180ms ease',
                  }}
                >
                  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={isSelected ? '#22D3EE' : '#94A3B8'} strokeWidth={isSelected ? 3 : 1.5} />
                  <rect
                    x={lx - 22}
                    y={ly - 15}
                    width="44"
                    height="30"
                    rx="5"
                    fill={isSelected ? '#22D3EE' : isHovered ? '#164E63' : '#0D1B36'}
                    stroke={isActive ? '#FFFFFF' : '#38BDF8'}
                    strokeWidth={isActive ? '2.5' : '1.2'}
                  />
                  <SvgStackedFraction
                    cx={lx}
                    cy={ly}
                    num={m.num}
                    den={m.den}
                    suffix={m.suffix}
                    textColor={isSelected ? '#040914' : '#FFFFFF'}
                    lineColor={isSelected ? '#040914' : '#67E8F9'}
                    fontSize={9.5}
                  />
                </g>
              );
            })}
          </svg>

          <div
            className="mt-2 w-full max-w-[345px] min-h-[54px] flex items-center justify-center rounded-md border border-[#22D3EE]/50 bg-[#071124]/95 px-3 py-2 text-center shadow-[0_0_18px_rgba(34,211,238,0.12)] transition-all duration-200"
            aria-live="polite"
          >
            {highlightedMarker ? (
              <div key={highlightedMarker.id} className="transition-all duration-200">
                <div className="font-tech text-[10px] tracking-[0.14em] text-[#67E8F9]">NILAI RADIAN · {highlightedDegree}°</div>
                <div className="font-heading text-base font-bold text-white">
                  <EquationText text={`${highlightedMarker.eqText} = ${highlightedDegree}° × \\frac{\\pi}{180^{\\circ}}`} />
                </div>
              </div>
            ) : (
              <span className="font-body text-xs text-[#BAE6FD]">Arahkan ke label radian untuk membaca nilai lengkapnya.</span>
            )}
          </div>

          <div className="flex items-center gap-2 mt-2">
            <button
              type="button"
              disabled={unlocked || lives <= 0}
              onClick={() => snapStep(-1)}
              className="space-btn cursor-pointer disabled:opacity-40 px-3 py-1.5 bg-[#0B1730] border border-[#22D3EE]/50 text-[#FFFFFF] text-xs font-ui font-bold flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#67E8F9]" />
              <span>Geser Sebelumnya</span>
            </button>
            <button
              type="button"
              disabled={unlocked || lives <= 0}
              onClick={() => snapStep(1)}
              className="space-btn cursor-pointer disabled:opacity-40 px-3 py-1.5 bg-[#0B1730] border border-[#22D3EE]/50 text-[#FFFFFF] text-xs font-ui font-bold flex items-center gap-1"
            >
              <span>Geser Berikutnya</span>
              <RotateCw className="w-3.5 h-3.5 text-[#67E8F9]" />
            </button>
          </div>
        </div>

        {/* Panel Kode */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          {!unlocked && activeCode && (
            <div className="bg-[#3B0764] border-2 border-[#E879F9] p-3.5 text-center shadow-[0_0_20px_rgba(232,121,249,0.3)]">
              <div className="font-tech text-[11px] text-[#F5D0FE] uppercase tracking-wider">
                TARGET KODE KE-{stepIdx + 1} DARI 6
              </div>
              <div className="font-heading font-extrabold text-xl sm:text-2xl text-[#FFFFFF] mt-0.5">
                {activeCode.label} = ? rad
              </div>
              <div className="font-body text-xs text-[#F5D0FE] mt-1">
                <EquationText text={`Hitung: ${activeCode.label} × \\frac{\\pi}{180^{\\circ}}, lalu klik tombol pada roda`} />
              </div>
            </div>
          )}

          <div className="bg-[#081224] border border-[#22D3EE]/40 holo-card p-3.5">
            <div className="font-tech text-xs text-[#67E8F9] font-bold uppercase tracking-wider mb-2">
              DAFTAR 6 KOMBINASI ({Math.min(stepIdx, VAULT_CODES.length)}/6)
            </div>
            <div className="grid grid-cols-3 gap-2">
              {VAULT_CODES.map((c, idx) => {
                const done = idx < stepIdx || unlocked;
                const active = idx === stepIdx && !unlocked;
                return (
                  <div
                    key={c.targetId}
                    className={`px-2 py-1.5 border text-center font-tech text-xs font-bold transition-all ${
                      done
                        ? 'bg-[#065F46] border-[#34D399] text-[#FFFFFF]'
                        : active
                          ? 'bg-[#701A75] border-[#E879F9] text-[#FFFFFF]'
                          : 'bg-[#040914] border-[#22D3EE]/35 text-[#CBD5E1]'
                    }`}
                  >
                    {done ? `${c.label} ✓` : c.label}
                  </div>
                );
              })}
            </div>
          </div>

          <div
            className={`p-3.5 border holo-card text-xs sm:text-sm font-body ${
              statusTone === 'ok'
                ? 'bg-[#064E3B] border-[#34D399] text-[#FFFFFF]'
                : statusTone === 'err'
                  ? 'bg-[#4C0519] border-[#FB7185] text-[#FFFFFF]'
                  : 'bg-[#081224] border-[#22D3EE]/50 text-[#FFFFFF]'
            }`}
          >
            <EquationText text={statusMsg} />
          </div>

          {lives <= 0 ? (
            <button
              type="button"
              onClick={handleReset}
              className="space-btn cursor-pointer w-full py-3 bg-[#E11D48] hover:bg-[#FB7185] text-[#FFFFFF] font-ui font-bold text-xs sm:text-sm tracking-wider flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>ULANGI MISI BRANKAS</span>
            </button>
          ) : !unlocked ? (
            <button
              type="button"
              onClick={handleCheck}
              className="space-btn cursor-pointer w-full py-3 bg-[#22D3EE] hover:bg-[#FFFFFF] text-[#040914] font-ui font-bold text-xs sm:text-sm tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(34,211,238,0.45)]"
            >
              <Lock className="w-4 h-4" />
              <span>CEK KOMBINASI ({activeCode?.label})</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                playSfx('ui-click');
                if (onContinue) onContinue();
              }}
              className="space-btn cursor-pointer w-full py-3 bg-[#10B981] hover:bg-[#34D399] text-[#040914] font-ui font-bold text-xs sm:text-sm tracking-wider flex items-center justify-center gap-2 shadow-[0_0_22px_rgba(16,185,129,0.5)]"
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

const COORD_TABLE: Record<number, { x: string; y: string }> = {
  0: { x: '1', y: '0' },
  30: { x: '\\frac{1}{2}\\sqrt{3}', y: '\\frac{1}{2}' },
  45: { x: '\\frac{1}{2}\\sqrt{2}', y: '\\frac{1}{2}\\sqrt{2}' },
  60: { x: '\\frac{1}{2}', y: '\\frac{1}{2}\\sqrt{3}' },
  90: { x: '0', y: '1' },
  120: { x: '-\\frac{1}{2}', y: '\\frac{1}{2}\\sqrt{3}' },
  135: { x: '-\\frac{1}{2}\\sqrt{2}', y: '\\frac{1}{2}\\sqrt{2}' },
  150: { x: '-\\frac{1}{2}\\sqrt{3}', y: '\\frac{1}{2}' },
  180: { x: '-1', y: '0' },
  210: { x: '-\\frac{1}{2}\\sqrt{3}', y: '-\\frac{1}{2}' },
  225: { x: '-\\frac{1}{2}\\sqrt{2}', y: '-\\frac{1}{2}\\sqrt{2}' },
  240: { x: '-\\frac{1}{2}', y: '-\\frac{1}{2}\\sqrt{3}' },
  270: { x: '0', y: '-1' },
  300: { x: '\\frac{1}{2}', y: '-\\frac{1}{2}\\sqrt{3}' },
  315: { x: '\\frac{1}{2}\\sqrt{2}', y: '-\\frac{1}{2}\\sqrt{2}' },
  330: { x: '\\frac{1}{2}\\sqrt{3}', y: '-\\frac{1}{2}' },
};

interface ShieldStage {
  id: number;
  waveName: string;
  mode: MirrorMode;
  ruleText: string;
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
    waveName: 'Gelombang 1 // Mode Normal',
    mode: 'normal',
    ruleText: 'Mode Normal: sudut bidikan θ langsung memasang perisai di sudut θ.',
    targetAngle: 60,
    correctAim: 60,
    defaultAim: 30,
    hideTargetAngle: false,
    isGlitchTutorial: false,
    targetHintLabel: '60° (Kuadran I)',
    introNote: 'Tembakan pertama datang dari sudut 60°. Pilih sudut bidikan 60° lalu pasang perisai!',
    successMsg: 'Tepat sasaran! Di mode normal, bidikan 60° langsung memasang perisai di koordinat (\\frac{1}{2}, \\frac{1}{2}\\sqrt{3}).',
  },
  {
    id: 2,
    waveName: 'Gelombang 2 // Inversi Sumbu-Y',
    mode: 'mirror_y',
    ruleText: 'Cermin Sumbu-Y: membidik θ memantulkan perisai ke 180° − θ (tinggi y tetap, kiri-kanan x terbalik).',
    targetAngle: 150,
    correctAim: 30,
    defaultAim: 150,
    hideTargetAngle: false,
    isGlitchTutorial: true,
    glitchAlert: 'RETASAN INVERSI SUMBU-Y AKTIF',
    targetHintLabel: '150° (Kuadran II)',
    introNote: 'Awas! Teroris meretas cermin sumbu-Y. Coba pasang dulu di 150° untuk melihat pantulannya, lalu bidik sudut cerminannya!',
    successMsg: 'Mantap! Bidikan 30° memantul melewati sumbu-Y tepat ke 150° (karena 180° − 30° = 150°).',
  },
  {
    id: 3,
    waveName: 'Gelombang 2 // Inversi Sumbu-Y',
    mode: 'mirror_y',
    ruleText: 'Cermin Sumbu-Y: agar perisai muncul di T, bidik 180° − T.',
    targetAngle: 120,
    correctAim: 60,
    defaultAim: 90,
    hideTargetAngle: false,
    isGlitchTutorial: false,
    glitchAlert: 'RETASAN INVERSI SUMBU-Y AKTIF',
    targetHintLabel: '120° (Kuadran II)',
    introNote: 'Tembakan musuh datang dari 120°. Bidik cerminannya terhadap sumbu-Y!',
    successMsg: 'Sempurna! Membidik 60° memunculkan perisai di 120° pada (−\\frac{1}{2}, \\frac{1}{2}\\sqrt{3}).',
  },
  {
    id: 4,
    waveName: 'Gelombang 2 // Pengecoh Sumbu-Y',
    mode: 'mirror_y',
    ruleText: 'Cermin Sumbu-Y berlaku bolak-balik (180° − θ).',
    targetAngle: 45,
    correctAim: 135,
    defaultAim: 45,
    hideTargetAngle: false,
    isGlitchTutorial: false,
    glitchAlert: 'RETASAN INVERSI SUMBU-Y AKTIF',
    targetHintLabel: '45° (Kuadran I)',
    introNote: 'Serangan mengarah ke 45°! Dengan Cermin Sumbu-Y, bidik dari Kuadran II (180° − 45°).',
    successMsg: 'Cerdas! Membidik 135° memantulkan perisai tepat ke 45° (\\frac{1}{2}\\sqrt{2}, \\frac{1}{2}\\sqrt{2}).',
  },
  {
    id: 5,
    waveName: 'Gelombang 3 // Inversi Sumbu-X',
    mode: 'mirror_x',
    ruleText: 'Cermin Sumbu-X: membidik θ memantulkan perisai ke −θ atau 360° − θ (x tetap, atas-bawah y terbalik).',
    targetAngle: 330,
    correctAim: 30,
    defaultAim: 60,
    hideTargetAngle: false,
    isGlitchTutorial: false,
    glitchAlert: 'RETASAN INVERSI SUMBU-X AKTIF',
    targetHintLabel: '330° atau −30° (Kuadran IV)',
    introNote: 'Tembakan datang dari bawah kanan pada 330° (−30°). Dengan Cermin Sumbu-X, bidik cerminan atasnya!',
    successMsg: 'Tepat! Bidikan 30° memantul ke bawah melintasi sumbu-X menuju 330° (−30°).',
  },
  {
    id: 6,
    waveName: 'Gelombang 3 // Inversi Sumbu-X',
    mode: 'mirror_x',
    ruleText: 'Cermin Sumbu-X: membidik θ memantul ke 360° − θ.',
    targetAngle: 300,
    correctAim: 60,
    defaultAim: 30,
    hideTargetAngle: false,
    isGlitchTutorial: false,
    glitchAlert: 'RETASAN INVERSI SUMBU-X AKTIF',
    targetHintLabel: '300° atau −60° (Kuadran IV)',
    introNote: 'Serangan datang dari 300° (−60°). Pilih sudut cerminan atasnya!',
    successMsg: 'Tangkisan telak! Bidikan 60° memantul ke 300° (−60°) pada (\\frac{1}{2}, −\\frac{1}{2}\\sqrt{3}).',
  },
  {
    id: 7,
    waveName: 'Gelombang 3 // Pengecoh Sumbu-X',
    mode: 'mirror_x',
    ruleText: 'Cermin Sumbu-X berlaku dua arah: agar perisai muncul di 45°, bidik dari bawah (360° − 45°).',
    targetAngle: 45,
    correctAim: 315,
    defaultAim: 45,
    hideTargetAngle: false,
    isGlitchTutorial: false,
    glitchAlert: 'RETASAN INVERSI SUMBU-X AKTIF',
    targetHintLabel: '45° (Kuadran I)',
    introNote: 'Serangan mengarah ke 45°! Gunakan Cermin Sumbu-X dari Kuadran IV (315°).',
    successMsg: 'Brilian! Membidik 315° (−45°) memantulkan perisai naik ke 45°.',
  },
  {
    id: 8,
    waveName: 'Gelombang 4 // Cermin Pusat (0,0)',
    mode: 'mirror_origin',
    ruleText: 'Cermin Pusat (0,0): membidik θ memantulkan perisai ke seberangnya (θ + 180°).',
    targetAngle: 210,
    correctAim: 30,
    defaultAim: 60,
    hideTargetAngle: false,
    isGlitchTutorial: false,
    glitchAlert: 'CERMIN PUSAT (0,0) AKTIF',
    targetHintLabel: '210° (Kuadran III)',
    introNote: 'Cermin Pusat membalik sisi x dan y sekaligus (+180°). Cegat tembakan dari 210°!',
    successMsg: 'Luar biasa! Bidikan 30° terpental melintasi pusat (0,0) tepat ke 210°!',
  },
  {
    id: 9,
    waveName: 'Gelombang 4 // Radar Diacak (Sumbu-Y)',
    mode: 'mirror_y',
    ruleText: 'Tentukan dulu sudut dari koordinat (cos θ, sin θ), lalu cerminkan terhadap Sumbu-Y (180° − θ).',
    targetAngle: 120,
    correctAim: 60,
    defaultAim: 45,
    hideTargetAngle: true,
    isGlitchTutorial: false,
    glitchAlert: 'SUDUT TARGET DIACAK — CERMIN SUMBU-Y',
    targetHintLabel: 'Koordinat (−\\frac{1}{2}, \\frac{1}{2}\\sqrt{3})',
    introNote: 'Radar hanya menunjukkan koordinat musuh (−\\frac{1}{2}, \\frac{1}{2}\\sqrt{3}). Karena cos θ = −\\frac{1}{2} di Kuadran II adalah 120°, cerminkan ke Sumbu-Y!',
    successMsg: 'Analisis tajam! Koordinat (−\\frac{1}{2}, \\frac{1}{2}\\sqrt{3}) adalah 120°, dan bidikan 60° langsung menangkisnya!',
  },
  {
    id: 10,
    waveName: 'Gelombang 4 // Serangan Pamungkas',
    mode: 'mirror_x',
    ruleText: 'Tentukan dulu sudut dari koordinat (cos θ, sin θ), lalu cerminkan terhadap Sumbu-X (−θ).',
    targetAngle: 315,
    correctAim: 45,
    defaultAim: 30,
    hideTargetAngle: true,
    isGlitchTutorial: false,
    glitchAlert: 'SERANGAN TERAKHIR — CERMIN SUMBU-X',
    targetHintLabel: 'Koordinat (\\frac{1}{2}\\sqrt{2}, −\\frac{1}{2}\\sqrt{2})',
    introNote: 'Serangan terakhir berada di koordinat (\\frac{1}{2}\\sqrt{2}, −\\frac{1}{2}\\sqrt{2}), yakni 315° (−45°). Gunakan Cermin Sumbu-X!',
    successMsg: 'SEMPURNA! Seluruh 10 gelombang serangan berhasil ditangkis!',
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
  const R = 100;

  const pt = (deg: number, r = R) => {
    const rad = (deg * Math.PI) / 180;
    return { x: CX + r * Math.cos(rad), y: CY - r * Math.sin(rad) };
  };

  const handleFireShield = () => {
    if (allCleared) return;
    if (stage.isGlitchTutorial && !glitchTested && aim === 150) {
      playSfx('radar-scan');
      setGlitchTested(true);
      setFeedback({
        ok: false,
        msg: 'GLITCH TERBUKTI! Lihat garis putus-putus kuning: bidikan 150° terpantul menyeberangi sumbu-Y ke 30°. Sekarang bidik 30° agar perisai muncul tepat di 150° (tanpa kehilangan energi)!',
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
        msg: `Meleset! Bidikan ${aim}° memunculkan perisai di ${shieldPosAngle}°, sedangkan target ada di ${stage.targetAngle}°.`,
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
  const shieldCoord = COORD_TABLE[shieldPosAngle];

  return (
    <div className="relative bg-[#050B17]/88 border border-[#22D3EE]/60 holo-shell p-4 sm:p-5 lg:p-6 shadow-[0_0_45px_rgba(6,182,212,0.2)] overflow-hidden">
      <HoloPanelFX accent="cyan" />
      <HudCorners color="cyan" size="md" />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#22D3EE]/30 pb-3 mb-4">
        <div>
          <div className="font-tech text-[11px] text-[#67E8F9] tracking-[0.2em]">
            [SHIELD-ARENA-27] // PLATFORM LINGKARAN SATUAN r = 1 dam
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
                ? 'bg-[#22D3EE] text-[#040914] border-[#FFFFFF]'
                : 'bg-[#0B1730] text-[#E0F2FE] border-[#22D3EE]/45'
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
                ? 'bg-[#E879F9] text-[#040914] border-[#FFFFFF]'
                : 'bg-[#0B1730] text-[#F5D0FE] border-[#E879F9]/45'
            }`}
          >
            MODE EKSPLORASI
          </button>
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Arena Radar */}
        <div className="lg:col-span-6 bg-[#040914] border border-[#22D3EE]/40 holo-card p-3 flex flex-col items-center">
          <svg viewBox="0 0 310 310" className="w-full max-w-[300px] h-auto">
            <circle cx={CX} cy={CY} r={R} fill="rgba(34,211,238,0.06)" stroke="#22D3EE" strokeWidth="2" />
            <line
              x1={CX - R - 20}
              y1={CY}
              x2={CX + R + 20}
              y2={CY}
              stroke={activeMode === 'mirror_x' ? '#FBBF24' : 'rgba(148,163,184,0.4)'}
              strokeWidth={activeMode === 'mirror_x' ? 2.5 : 1}
              strokeDasharray={activeMode === 'mirror_x' ? '6 3' : undefined}
            />
            <line
              x1={CX}
              y1={CY - R - 20}
              x2={CX}
              y2={CY + R + 20}
              stroke={activeMode === 'mirror_y' ? '#FBBF24' : 'rgba(148,163,184,0.4)'}
              strokeWidth={activeMode === 'mirror_y' ? 2.5 : 1}
              strokeDasharray={activeMode === 'mirror_y' ? '6 3' : undefined}
            />

            {/* Label sumbu utama 0, 90, 180, 270 */}
            <text x={CX + R + 12} y={CY + 4} fill="#94A3B8" fontSize="9" fontFamily="monospace">0°</text>
            <text x={CX} y={CY - R - 8} textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="monospace">90°</text>
            <text x={CX - R - 14} y={CY + 4} fill="#94A3B8" fontSize="9" fontFamily="monospace">180°</text>
            <text x={CX} y={CY + R + 16} textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="monospace">270°</text>

            {/* Garis pantulan antara Bidikan dan Perisai jika ter-cermin */}
            {activeMode !== 'normal' && activeAim !== shieldPosAngle && (
              <line
                x1={aimPt.x}
                y1={aimPt.y}
                x2={shieldPt.x}
                y2={shieldPt.y}
                stroke="#FBBF24"
                strokeWidth="1.6"
                strokeDasharray="4 4"
              />
            )}

            <line x1={CX} y1={CY} x2={aimPt.x} y2={aimPt.y} stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="4 3" />
            <circle cx={aimPt.x} cy={aimPt.y} r="5" fill="#CBD5E1" />

            {tab === 'story' && (
              <g>
                <circle cx={targetPt.x} cy={targetPt.y} r="10" fill="rgba(244,63,94,0.3)" stroke="#FB7185" strokeWidth="2.2" />
                <rect x={targetPt.x - 25} y={targetPt.y - 26} width="50" height="15" rx="3" fill="#040914" stroke="#FB7185" />
                <text x={targetPt.x} y={targetPt.y - 15} textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="bold">
                  {stage.hideTargetAngle ? 'TARGET' : `${stage.targetAngle}°`}
                </text>
              </g>
            )}

            <g>
              <line x1={CX} y1={CY} x2={shieldPt.x} y2={shieldPt.y} stroke="#22D3EE" strokeWidth="2.8" />
              <circle cx={shieldPt.x} cy={shieldPt.y} r="8" fill="#22D3EE" stroke="#FFFFFF" strokeWidth="2" />
              <rect x={shieldPt.x - 34} y={shieldPt.y + 10} width="68" height="16" rx="3" fill="#040914" stroke="#22D3EE" />
              <text x={shieldPt.x} y={shieldPt.y + 21} textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="bold">
                Perisai {shieldPosAngle}°
              </text>
            </g>

            <circle cx={CX} cy={CY} r="4.5" fill="#FFFFFF" />
          </svg>

          <div className="w-full grid grid-cols-2 gap-2 mt-2 text-center font-tech text-xs">
            <div className="bg-[#081224] border border-[#22D3EE]/45 py-1.5 px-2 text-[#E0F2FE]">
              BIDIKAN: <span className="text-[#FFFFFF] font-bold">{activeAim}°</span>
            </div>
            <div className="bg-[#081224] border border-[#E879F9]/55 py-1.5 px-2 text-[#F5D0FE]">
              PERISAI: <span className="text-[#FFFFFF] font-bold">{shieldPosAngle}°</span>
            </div>
          </div>

          {shieldCoord && (
            <div className="w-full mt-2 bg-[#081224] border border-[#22D3EE]/35 py-1.5 px-3 text-center text-xs font-body text-[#FFFFFF]">
              <span className="text-[#67E8F9] font-semibold">Koordinat Perisai (cos θ, sin θ): </span>
              <EquationText text={`(${shieldCoord.x}, ${shieldCoord.y})`} />
            </div>
          )}
        </div>

        {/* Panel Kontrol */}
        <div className="lg:col-span-6 flex flex-col gap-3">
          {tab === 'story' ? (
            <>
              <div className="bg-[#081224] border border-[#22D3EE]/40 holo-card p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-tech text-xs text-[#67E8F9] font-bold">{stage.waveName}</span>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 3 }).map((_, idx) => (
                      <Heart key={idx} className={`w-4 h-4 ${idx < hp ? 'text-[#FB7185] fill-[#FB7185]' : 'text-[#334155]'}`} />
                    ))}
                  </div>
                </div>

                {stage.glitchAlert && (
                  <div className="px-2.5 py-1.5 bg-[#78350F] border border-[#FBBF24] text-[#FEF3C7] font-tech text-xs font-bold flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    <span>{stage.glitchAlert}</span>
                  </div>
                )}

                <div className="px-2.5 py-1.5 bg-[#040914] border border-[#22D3EE]/40 text-xs font-body text-[#A5F3FC]">
                  <strong>Aturan Aktif:</strong> {stage.ruleText}
                </div>

                <div className="text-sm font-body text-[#FFFFFF] pt-0.5">
                  <span className="text-[#FB7185] font-bold">Target Musuh: </span>
                  <EquationText text={stage.targetHintLabel} />
                </div>
                <p className="text-xs sm:text-sm font-body text-[#E2E8F0] leading-relaxed">
                  <EquationText text={stage.introNote} />
                </p>
              </div>

              <div className="bg-[#081224] border border-[#22D3EE]/40 holo-card p-3.5 space-y-2">
                <div className="flex items-center justify-between text-xs font-tech text-[#E0F2FE]">
                  <span>PILIH SUDUT BIDIKAN (θ)</span>
                  <span className="text-[#67E8F9] font-bold">{aim}°</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={360}
                  step={5}
                  value={aim}
                  onChange={(e) => setAim(Number(e.target.value))}
                  className="w-full accent-[#22D3EE] cursor-pointer"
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
                      className={`cursor-pointer px-2 py-1 text-xs font-tech border ${
                        aim === deg
                          ? 'bg-[#22D3EE] text-[#040914] border-[#FFFFFF] font-bold'
                          : 'bg-[#0B1730] text-[#FFFFFF] border-[#22D3EE]/35 hover:border-[#22D3EE]'
                      }`}
                    >
                      {deg}°
                    </button>
                  ))}
                </div>
              </div>

              {feedback && (
                <div
                  className={`p-3.5 border holo-card text-xs sm:text-sm font-body ${
                    feedback.ok
                      ? 'bg-[#064E3B] border-[#34D399] text-[#FFFFFF]'
                      : 'bg-[#4C0519] border-[#FB7185] text-[#FFFFFF]'
                  }`}
                >
                  <EquationText text={feedback.msg} />
                </div>
              )}

              {hp <= 0 ? (
                <button
                  type="button"
                  onClick={handleRestartStory}
                  className="space-btn cursor-pointer w-full py-3 bg-[#E11D48] text-[#FFFFFF] font-ui font-bold text-xs sm:text-sm flex items-center justify-center gap-2"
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
                  className="space-btn cursor-pointer w-full py-3 bg-[#10B981] hover:bg-[#34D399] text-[#040914] font-ui font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.5)]"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>LANJUTKAN CERITA</span>
                </button>
              ) : feedback?.ok ? (
                <button
                  type="button"
                  onClick={handleNextStage}
                  className="space-btn cursor-pointer w-full py-3 bg-[#22D3EE] hover:bg-[#FFFFFF] text-[#040914] font-ui font-bold text-xs sm:text-sm flex items-center justify-center gap-2"
                >
                  <span>GELOMBANG BERIKUTNYA ({stageIdx + 2}/10)</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFireShield}
                  className="space-btn cursor-pointer w-full py-3 bg-[#2563EB] hover:bg-[#22D3EE] text-[#FFFFFF] hover:text-[#040914] font-ui font-bold text-xs sm:text-sm flex items-center justify-center gap-2"
                >
                  <Shield className="w-4 h-4" />
                  <span>PASANG PERISAI DENGAN BIDIKAN {aim}°</span>
                </button>
              )}
            </>
          ) : (
            <div className="bg-[#081224] border border-[#E879F9]/50 holo-card p-4 space-y-3">
              <div className="font-tech text-xs text-[#F5D0FE] font-bold">
                MODE EKSPLORASI PENCERMINAN LINGKARAN SATUAN
              </div>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    ['normal', 'Normal (θ)'],
                    ['mirror_y', 'Cermin Y (180° − θ)'],
                    ['mirror_x', 'Cermin X (−θ)'],
                    ['mirror_origin', 'Pusat (θ + 180°)'],
                  ] as [MirrorMode, string][]
                ).map(([mKey, label]) => (
                  <button
                    key={mKey}
                    type="button"
                    onClick={() => {
                      playSfx('ui-click');
                      setExploreMode(mKey);
                    }}
                    className={`cursor-pointer py-2 px-2.5 text-xs font-ui font-bold border ${
                      exploreMode === mKey
                        ? 'bg-[#E879F9] text-[#040914] border-[#FFFFFF]'
                        : 'bg-[#0B1730] text-[#FFFFFF] border-[#E879F9]/40'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div>
                <div className="flex justify-between text-xs font-tech text-[#FFFFFF] mb-1">
                  <span>Sudut Input (θ)</span>
                  <span className="text-[#67E8F9] font-bold">{exploreAim}° → Perisai {shieldPosAngle}°</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={360}
                  step={5}
                  value={exploreAim}
                  onChange={(e) => setExploreAim(Number(e.target.value))}
                  className="w-full accent-[#E879F9] cursor-pointer"
                />
              </div>
              {allCleared && onContinue && (
                <button
                  type="button"
                  onClick={() => {
                    playSfx('ui-click');
                    onContinue();
                  }}
                  className="space-btn cursor-pointer w-full py-2.5 bg-[#10B981] text-[#040914] font-ui font-bold text-xs"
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
    radId: '\\frac{1}{6}\\pi',
    radOptions: ['\\frac{1}{6}\\pi', '\\frac{1}{4}\\pi', '\\frac{1}{3}\\pi', '\\frac{2}{3}\\pi'],
    cosVal: '+\\frac{1}{2}\\sqrt{3}',
    sinVal: '+\\frac{1}{2}',
    mirrorXDeg: -30,
    mirrorXCos: '+\\frac{1}{2}\\sqrt{3}',
    mirrorXSin: '-\\frac{1}{2}',
    mirrorYDeg: 150,
    mirrorYCos: '-\\frac{1}{2}\\sqrt{3}',
    mirrorYSin: '+\\frac{1}{2}',
    chips: ['+\\frac{1}{2}', '-\\frac{1}{2}', '+\\frac{1}{2}\\sqrt{3}', '-\\frac{1}{2}\\sqrt{3}'],
  },
  45: {
    deg: 45,
    quadrant: 'Kuadran I',
    radId: '\\frac{1}{4}\\pi',
    radOptions: ['\\frac{1}{6}\\pi', '\\frac{1}{4}\\pi', '\\frac{1}{3}\\pi', '\\frac{3}{4}\\pi'],
    cosVal: '+\\frac{1}{2}\\sqrt{2}',
    sinVal: '+\\frac{1}{2}\\sqrt{2}',
    mirrorXDeg: -45,
    mirrorXCos: '+\\frac{1}{2}\\sqrt{2}',
    mirrorXSin: '-\\frac{1}{2}\\sqrt{2}',
    mirrorYDeg: 135,
    mirrorYCos: '-\\frac{1}{2}\\sqrt{2}',
    mirrorYSin: '+\\frac{1}{2}\\sqrt{2}',
    chips: ['+\\frac{1}{2}\\sqrt{2}', '-\\frac{1}{2}\\sqrt{2}', '+\\frac{1}{2}', '-\\frac{1}{2}'],
  },
  60: {
    deg: 60,
    quadrant: 'Kuadran I',
    radId: '\\frac{1}{3}\\pi',
    radOptions: ['\\frac{1}{6}\\pi', '\\frac{1}{4}\\pi', '\\frac{1}{3}\\pi', '\\frac{2}{3}\\pi'],
    cosVal: '+\\frac{1}{2}',
    sinVal: '+\\frac{1}{2}\\sqrt{3}',
    mirrorXDeg: -60,
    mirrorXCos: '+\\frac{1}{2}',
    mirrorXSin: '-\\frac{1}{2}\\sqrt{3}',
    mirrorYDeg: 120,
    mirrorYCos: '-\\frac{1}{2}',
    mirrorYSin: '+\\frac{1}{2}\\sqrt{3}',
    chips: ['+\\frac{1}{2}', '-\\frac{1}{2}', '+\\frac{1}{2}\\sqrt{3}', '-\\frac{1}{2}\\sqrt{3}'],
  },
  120: {
    deg: 120,
    quadrant: 'Kuadran II (Wajib)',
    radId: '\\frac{2}{3}\\pi',
    radOptions: ['\\frac{1}{3}\\pi', '\\frac{2}{3}\\pi', '\\frac{3}{4}\\pi', '\\frac{5}{6}\\pi'],
    cosVal: '-\\frac{1}{2}',
    sinVal: '+\\frac{1}{2}\\sqrt{3}',
    mirrorXDeg: -120,
    mirrorXCos: '-\\frac{1}{2}',
    mirrorXSin: '-\\frac{1}{2}\\sqrt{3}',
    mirrorYDeg: 60,
    mirrorYCos: '+\\frac{1}{2}',
    mirrorYSin: '+\\frac{1}{2}\\sqrt{3}',
    chips: ['+\\frac{1}{2}', '-\\frac{1}{2}', '+\\frac{1}{2}\\sqrt{3}', '-\\frac{1}{2}\\sqrt{3}'],
  },
};

const BEAST_ANGLE_ORDER = [30, 45, 60, 120] as const;
type BeastDegree = (typeof BEAST_ANGLE_ORDER)[number];

export const BeastModeModule: React.FC<SectorModuleProps> = ({
  onComplete,
  onContinue,
  initialCompleted = false,
}) => {
  const [selectedDeg, setSelectedDeg] = useState<30 | 45 | 60 | 120>(30);
  const [phase, setPhase] = useState<'rad' | 'mirrorX' | 'mirrorY' | 'done'>('rad');
  const [completedAngles, setCompletedAngles] = useState<Record<BeastDegree, boolean>>({
    30: initialCompleted,
    45: initialCompleted,
    60: initialCompleted,
    120: initialCompleted,
  });
  const [pickedCos, setPickedCos] = useState<string>('');
  const [pickedSin, setPickedSin] = useState<string>('');
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [completed, setCompleted] = useState<boolean>(initialCompleted);

  const spec = BEAST_SPECS[selectedDeg];
  const nextRequiredDeg = BEAST_ANGLE_ORDER.find((deg) => !completedAngles[deg]);
  const beastUnlocked = nextRequiredDeg === undefined;

  useEffect(() => {
    if (beastUnlocked && !completed) {
      setCompleted(true);
      onComplete();
    }
  }, [beastUnlocked, completed, onComplete]);

  const selectAngle = (deg: BeastDegree) => {
    if (!completedAngles[deg] && deg !== nextRequiredDeg) {
      playSfx('error');
      setFeedback({ ok: false, msg: `Selesaikan sudut ${nextRequiredDeg}° terlebih dahulu agar kalibrasi lingkaran tetap berurutan.` });
      return;
    }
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
      setFeedback({
        ok: true,
        msg: `Benar! θ = ${spec.deg}° = ${spec.radId} rad. Sekarang kalibrasi hasil cermin pada θ′ = ${spec.mirrorXDeg}°!`,
      });
    } else {
      playSfx('error');
      setFeedback({
        ok: false,
        msg: `Belum tepat! Gunakan θ × \\frac{\\pi}{180^{\\circ}} dengan θ = ${spec.deg}°.`,
      });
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
          msg: `Cermin X (θ′ = ${spec.mirrorXDeg}°) terkalibrasi! Terakhir, kalibrasi Cermin Sumbu-Y (θ′ = ${spec.mirrorYDeg}°).`,
        });
      } else {
        setCompletedAngles((current) => ({ ...current, [selectedDeg]: true }));
        const nextAngle = BEAST_ANGLE_ORDER.find((deg) => deg !== selectedDeg && !completedAngles[deg]);
        setPickedCos('');
        setPickedSin('');
        setPhase('done');
        if (nextAngle) {
          setFeedback({
            ok: true,
            msg: `Sudut ${spec.deg}° selesai dikalibrasi. Tekan tombol lanjut untuk mengerjakan sudut ${nextAngle}° berikutnya.`,
          });
        } else {
          setPhase('done');
          setFeedback({ ok: true, msg: 'Semua sudut 30°, 45°, 60°, dan 120° selesai berurutan — BEAST MODE AKTIF!' });
        }
      }
    } else {
      playSfx('error');
      setFeedback({
        ok: false,
        msg: isX
          ? 'Belum tepat! Pada Cermin Sumbu-X (−θ), nilai cos tetap sedangkan nilai sin berbalik tanda (+ menjadi − atau sebaliknya).'
          : 'Belum tepat! Pada Cermin Sumbu-Y (180° − θ), nilai sin tetap sedangkan nilai cos berbalik tanda.',
      });
    }
  };

  const CX = 135;
  const CY = 135;
  const R = 92;
  const drawDeg = phase === 'mirrorX' ? spec.mirrorXDeg : phase === 'mirrorY' ? spec.mirrorYDeg : spec.deg;
  const mirrorTargetDeg = phase === 'mirrorX' ? spec.mirrorXDeg : spec.mirrorYDeg;
  const mirrorRule = phase === 'mirrorX'
    ? `Cermin sumbu-X: θ′ = −θ = ${spec.mirrorXDeg}°`
    : `Cermin sumbu-Y: θ′ = 180° − θ = ${spec.mirrorYDeg}°`;
  const rad = (drawDeg * Math.PI) / 180;
  const px = CX + R * Math.cos(rad);
  const py = CY - R * Math.sin(rad);
  const origRad = (spec.deg * Math.PI) / 180;
  const ox = CX + R * Math.cos(origRad);
  const oy = CY - R * Math.sin(origRad);

  return (
    <div className="relative bg-[#050B17]/88 border border-[#E879F9]/60 holo-shell p-4 sm:p-5 lg:p-6 shadow-[0_0_45px_rgba(232,121,249,0.22)] overflow-hidden">
      <HoloPanelFX accent="magenta" />
      <HudCorners color="magenta" size="md" />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#E879F9]/35 pb-3 mb-3">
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
              ? 'bg-[#065F46] border-[#34D399] text-[#FFFFFF]'
              : 'bg-[#701A75] border-[#E879F9] text-[#FFFFFF]'
          }`}
        >
          {beastUnlocked ? 'BEAST MODE AKTIF!' : `PROGRES: ${BEAST_ANGLE_ORDER.filter((deg) => completedAngles[deg]).length}/4`}
        </div>
      </div>

      <div className="relative z-10 mb-3 px-3 py-1.5 bg-[#081224] border border-[#22D3EE]/35 text-xs font-body text-[#E0F2FE]">
        <strong>Urutan wajib:</strong> selesaikan <strong>30° → 45° → 60° → 120°</strong>. Untuk tiap sudut, tuntaskan konversi radian lalu pencerminan sumbu-X dan sumbu-Y.
      </div>

      {/* Pilihan Sudut Kalibrasi */}
      <div className="relative z-10 flex flex-wrap items-center gap-2 mb-4">
        {([30, 45, 60] as const).map((d) => (
          <button
            key={d}
            type="button"
            disabled={!completedAngles[d] && d !== nextRequiredDeg}
            onClick={() => selectAngle(d)}
            className={`space-btn cursor-pointer px-3 py-1.5 text-xs font-ui font-bold border ${
              selectedDeg === d
                ? 'bg-[#22D3EE] text-[#040914] border-[#FFFFFF]'
                : completedAngles[d]
                  ? 'bg-[#065F46] text-[#FFFFFF] border-[#34D399]'
                  : d !== nextRequiredDeg
                    ? 'bg-[#0B1730] text-[#64748B] border-[#334155]/50 opacity-40 disabled:cursor-not-allowed'
                : 'bg-[#0B1730] text-[#E0F2FE] border-[#22D3EE]/45'
            }`}
          >
            {d}° {completedAngles[d] ? '✓' : ''}
          </button>
        ))}
        <button
          type="button"
          disabled={!completedAngles[120] && nextRequiredDeg !== 120}
          onClick={() => selectAngle(120)}
          className={`space-btn cursor-pointer px-3 py-1.5 text-xs font-ui font-bold border ${
            selectedDeg === 120
              ? 'bg-[#E879F9] text-[#040914] border-[#FFFFFF]'
              : completedAngles[120]
                ? 'bg-[#065F46] text-[#FFFFFF] border-[#34D399]'
                : nextRequiredDeg !== 120
                  ? 'bg-[#3B0764] text-[#9D8AA8] border-[#6B4A76]/60 opacity-40 disabled:cursor-not-allowed'
              : 'bg-[#3B0764] text-[#F5D0FE] border-[#E879F9]/60'
          }`}
        >
          120° (Kuadran II — Wajib {completedAngles[120] ? '✓' : ''})
        </button>
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Visualisasi Lingkaran Satuan */}
        <div className="lg:col-span-5 bg-[#040914] border border-[#22D3EE]/40 holo-card p-3 flex flex-col items-center">
          <svg viewBox="0 0 270 270" className="w-full max-w-[250px] h-auto">
            <circle cx={CX} cy={CY} r={R} fill="rgba(34,211,238,0.06)" stroke="rgba(226,232,240,0.5)" strokeWidth="2" />
            <line x1={CX - R - 18} y1={CY} x2={CX + R + 18} y2={CY} stroke="rgba(148,163,184,0.4)" />
            <line x1={CX} y1={CY - R - 18} x2={CX} y2={CY + R + 18} stroke="rgba(148,163,184,0.4)" />

            {/* Garis sudut asal jika sedang mencerminkan */}
            {(phase === 'mirrorX' || phase === 'mirrorY') && (
              <>
                <line x1={CX} y1={CY} x2={ox} y2={oy} stroke="#64748B" strokeWidth="1.5" strokeDasharray="4 3" />
                <line x1={ox} y1={oy} x2={px} y2={py} stroke="#FBBF24" strokeWidth="1.4" strokeDasharray="3 3" />
              </>
            )}

            <line x1={CX} y1={CY} x2={px} y2={CY} stroke="#38BDF8" strokeWidth="4" />
            <line x1={px} y1={CY} x2={px} y2={py} stroke="#F59E0B" strokeWidth="4" />
            <line x1={CX} y1={CY} x2={px} y2={py} stroke="#FFFFFF" strokeWidth="2" />
            <circle cx={px} cy={py} r="6.5" fill="#E879F9" stroke="#FFFFFF" strokeWidth="1.8" />
            <rect x={CX - 56} y={CY + R + 10} width="112" height="20" rx="4" fill="#081224" stroke="#22D3EE" />
            <text x={CX} y={CY + R + 24} textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold" fontFamily="monospace">
              θ aktif: {drawDeg}°
            </text>
          </svg>
          <div className="text-xs font-tech text-[#FFFFFF] mt-1.5">
            <span className="text-[#38BDF8] font-bold">Biru = cos θ</span> &nbsp;|&nbsp;{' '}
            <span className="text-[#FBBF24] font-bold">Oranye = sin θ</span>
          </div>
        </div>

        {/* Panel Kalibrasi */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          {phase === 'rad' && (
            <div className="bg-[#081224] border border-[#22D3EE]/45 holo-card p-4 space-y-3">
              <div className="font-tech text-xs text-[#67E8F9] font-bold">
                TAHAP 1 dari 3: KONVERSI θ = {spec.deg}° KE RADIAN ({spec.quadrant})
              </div>
              <p className="text-xs sm:text-sm font-body text-[#FFFFFF]">
                Pilih hasil konversi radian untuk <strong>θ = {spec.deg}°</strong>:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {spec.radOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleRadPick(opt)}
                    className="space-btn cursor-pointer py-3 bg-[#0B1730] hover:bg-[#22D3EE] text-[#FFFFFF] hover:text-[#040914] border border-[#22D3EE]/55 font-body font-bold text-sm flex items-center justify-center"
                  >
                    <EquationText text={opt} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {(phase === 'mirrorX' || phase === 'mirrorY') && (
            <div className="bg-[#081224] border border-[#E879F9]/55 holo-card p-4 space-y-3">
              <div className="font-tech text-xs text-[#F5D0FE] font-bold">
                {phase === 'mirrorX'
                  ? `TAHAP 2 dari 3: CERMIN SUMBU-X (θ′ = ${spec.mirrorXDeg}°)`
                  : `TAHAP 3 dari 3: CERMIN SUMBU-Y (θ′ = ${spec.mirrorYDeg}°)`}
              </div>
              <div className="text-xs sm:text-sm font-body text-[#E2E8F0]">
                Sudut acuan <strong>θ = {spec.deg}°</strong> memiliki <strong>cos θ =</strong>{' '}
                <EquationText text={spec.cosVal} />, <strong>sin θ =</strong> <EquationText text={spec.sinVal} />.
                {' '}<strong>{mirrorRule}</strong>. Tentukan pasangan <strong>cos θ′</strong> dan <strong>sin θ′</strong> untuk sudut tersebut.
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <div className="text-xs font-tech text-[#38BDF8] font-bold mb-1.5">
                    Pilih nilai cos θ′ untuk θ′ = {mirrorTargetDeg}°:
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {spec.chips.map((c) => (
                      <button
                        key={`cos-${c}`}
                        type="button"
                        onClick={() => {
                          playSfx('symbol-tap');
                          setPickedCos(c);
                        }}
                        className={`cursor-pointer py-2 text-xs sm:text-sm font-body font-bold border flex items-center justify-center ${
                          pickedCos === c
                            ? 'bg-[#38BDF8] text-[#040914] border-[#FFFFFF]'
                            : 'bg-[#040914] text-[#FFFFFF] border-[#38BDF8]/45 hover:border-[#38BDF8]'
                        }`}
                      >
                        <EquationText text={c} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-tech text-[#FBBF24] font-bold mb-1.5">
                    Pilih nilai sin θ′ untuk θ′ = {mirrorTargetDeg}°:
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {spec.chips.map((c) => (
                      <button
                        key={`sin-${c}`}
                        type="button"
                        onClick={() => {
                          playSfx('symbol-tap');
                          setPickedSin(c);
                        }}
                        className={`cursor-pointer py-2 text-xs sm:text-sm font-body font-bold border flex items-center justify-center ${
                          pickedSin === c
                            ? 'bg-[#FBBF24] text-[#040914] border-[#FFFFFF]'
                            : 'bg-[#040914] text-[#FFFFFF] border-[#FBBF24]/45 hover:border-[#FBBF24]'
                        }`}
                      >
                        <EquationText text={c} />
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
                {phase === 'mirrorY' ? `VERIFIKASI & SELESAIKAN SUDUT ${spec.deg}°` : 'VERIFIKASI KALIBRASI'}
              </button>
              {phase === 'mirrorY' && (
                <p className="text-center text-[11px] font-body text-[#BAE6FD]">
                  Setelah jawaban tahap terakhir benar, tombol lanjut ke sudut berikutnya akan muncul.
                </p>
              )}
            </div>
          )}

          {feedback && (
            <div
              className={`p-3.5 border holo-card text-xs sm:text-sm font-body ${
                feedback.ok
                  ? 'bg-[#064E3B] border-[#34D399] text-[#FFFFFF]'
                  : 'bg-[#4C0519] border-[#FB7185] text-[#FFFFFF]'
              }`}
            >
              <EquationText text={feedback.msg} />
            </div>
          )}

          {phase === 'done' && !beastUnlocked && nextRequiredDeg !== undefined && (
            <button
              type="button"
              onClick={() => selectAngle(nextRequiredDeg)}
              className="space-btn cursor-pointer w-full py-3 bg-[#22D3EE] hover:bg-[#67E8F9] text-[#040914] font-ui font-bold text-xs sm:text-sm tracking-wider flex items-center justify-center gap-2 shadow-[0_0_22px_rgba(34,211,238,0.38)]"
            >
              <ChevronRight className="w-4 h-4" />
              <span>LANJUTKAN KE SUDUT {nextRequiredDeg}°</span>
            </button>
          )}

          {beastUnlocked && (
            <button
              type="button"
              onClick={() => {
                playSfx('ui-click');
                if (onContinue) onContinue();
              }}
              className="space-btn cursor-pointer w-full py-3 bg-[#10B981] hover:bg-[#34D399] text-[#040914] font-ui font-bold text-xs sm:text-sm tracking-wider flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(16,185,129,0.5)]"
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
