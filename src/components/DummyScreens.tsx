import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  ShieldAlert, MapPin, Award, ArrowLeft, Play, Cpu, 
  ChevronRight, Terminal, ScanFace, LineChart, Target, Factory, Sparkles, Activity, Compass, HelpCircle,
  Volume2, VolumeX, Maximize2, Minimize2
} from 'lucide-react';
import { playSfx, playBgm, toggleMute, getIsMuted } from '../utils/soundEffects';

// ============================================================================
// KOMPONEN DEKORASI SUDUT HUD SCI-FI (CORNER RETICLES)
// ============================================================================

const HudCorners: React.FC<{
  color?: 'cyan' | 'magenta' | 'blue' | 'slate' | 'red' | 'emerald';
  size?: 'sm' | 'md';
}> = ({ color = 'cyan', size = 'sm' }) => {
  const colorMap = {
    cyan: 'border-[#48DFFF]',
    magenta: 'border-[#D946EF]',
    blue: 'border-[#3978F6]',
    slate: 'border-[#E2E8F0]',
    red: 'border-[#FF2D55]',
    emerald: 'border-emerald-400',
  };
  const dim = size === 'md' ? 'w-3.5 h-3.5' : 'w-2.5 h-2.5';
  const cls = colorMap[color];

  return (
    <>
      <span className={`pointer-events-none absolute top-0 left-0 ${dim} border-t-2 border-l-2 ${cls}`} />
      <span className={`pointer-events-none absolute top-0 right-0 ${dim} border-t-2 border-r-2 ${cls}`} />
      <span className={`pointer-events-none absolute bottom-0 left-0 ${dim} border-b-2 border-l-2 ${cls}`} />
      <span className={`pointer-events-none absolute bottom-0 right-0 ${dim} border-b-2 border-r-2 ${cls}`} />
    </>
  );
};

const HoloPanelFX: React.FC<{
  accent?: 'cyan' | 'magenta' | 'emerald' | 'red';
  withGrid?: boolean;
}> = ({ accent = 'cyan', withGrid = true }) => {
  const barGradient =
    accent === 'magenta'
      ? 'from-[#3978F6] via-[#D946EF] to-[#48DFFF]'
      : accent === 'emerald'
        ? 'from-[#48DFFF] via-emerald-400 to-[#48DFFF]'
        : accent === 'red'
          ? 'from-[#FF2D55] via-[#FF859D] to-[#FF2D55]'
          : 'from-[#3978F6] via-[#48DFFF] to-[#D946EF]';

  return (
    <>
      {withGrid && <div className="pointer-events-none absolute inset-0 space-grid-overlay opacity-20" />}
      <div className="pointer-events-none absolute inset-0 holo-scanlines opacity-65" />
      <div className="pointer-events-none absolute inset-0 holo-sweep-beam" />
      <div className={`pointer-events-none absolute top-0 left-8 right-8 h-[1.5px] bg-gradient-to-r ${barGradient} opacity-85`} />
      <div className={`pointer-events-none absolute bottom-0 left-12 right-12 h-[1px] bg-gradient-to-r ${barGradient} opacity-45`} />
    </>
  );
};

// ============================================================================
// TOMBOL PENGATUR AUDIO & LAYAR PENUH (MUTE / FULLSCREEN)
// ============================================================================

const AudioToggleButton: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [muted, setMuted] = useState<boolean>(getIsMuted());
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [canFullscreen, setCanFullscreen] = useState<boolean>(false);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      const supported = Boolean(
        document.fullscreenEnabled || (document as any).webkitFullscreenEnabled
      );
      setCanFullscreen(supported);

      const handleFsChange = () => {
        setIsFullscreen(
          Boolean(document.fullscreenElement || (document as any).webkitFullscreenElement)
        );
      };
      document.addEventListener('fullscreenchange', handleFsChange);
      document.addEventListener('webkitfullscreenchange', handleFsChange);
      return () => {
        document.removeEventListener('fullscreenchange', handleFsChange);
        document.removeEventListener('webkitfullscreenchange', handleFsChange);
      };
    }
  }, []);

  const handleToggleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    playSfx('ui-click');
    const docEl = document.documentElement as any;
    const doc = document as any;

    if (!doc.fullscreenElement && !doc.webkitFullscreenElement) {
      if (docEl.requestFullscreen) {
        docEl.requestFullscreen().catch(() => {});
      } else if (docEl.webkitRequestFullscreen) {
        docEl.webkitRequestFullscreen();
      }
    } else {
      if (doc.exitFullscreen) {
        doc.exitFullscreen().catch(() => {});
      } else if (doc.webkitExitFullscreen) {
        doc.webkitExitFullscreen();
      }
    }
  };

  return (
    <div className={`inline-flex items-center gap-1.5 shrink-0 ${className}`}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          const next = toggleMute();
          setMuted(next);
        }}
        title={muted ? 'Nyalakan Suara' : 'Bisukan Suara'}
        className="space-btn p-2 bg-[#111D32]/95 border border-[#48DFFF]/50 text-[#48DFFF] hover:bg-[#48DFFF] hover:text-[#070E1C] cursor-pointer backdrop-blur-md flex items-center justify-center"
      >
        {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
      </button>

      {canFullscreen && (
        <button
          type="button"
          onClick={handleToggleFullscreen}
          title={isFullscreen ? 'Keluar Layar Penuh' : 'Layar Penuh'}
          className="space-btn p-2 bg-[#111D32]/95 border border-[#48DFFF]/50 text-[#48DFFF] hover:bg-[#48DFFF] hover:text-[#070E1C] cursor-pointer backdrop-blur-md flex items-center justify-center"
        >
          {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>
      )}
    </div>
  );
};

// ============================================================================
// KONFIGURASI FONT & GAYA HOLOGRAM SPACE EXPLORATION × CYBERPUNK
// ============================================================================

const SpaceCyberStyles: React.FC = () => {
  useEffect(() => {
    const fontLinkId = 'trigoverse-space-cyber-fonts';
    if (!document.getElementById(fontLinkId)) {
      const link = document.createElement('link');
      link.id = fontLinkId;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Exo+2:wght@500;600;700&family=Inter:wght@400;500;600;700&family=Oxanium:wght@600;700;800&family=Share+Tech+Mono&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  return (
    <style>{`
      .font-heading {
        font-family: 'Oxanium', sans-serif;
      }
      .font-ui {
        font-family: 'Exo 2', sans-serif;
      }
      .font-body {
        font-family: 'Inter', sans-serif;
      }
      .font-tech {
        font-family: 'Share Tech Mono', monospace;
      }

      @keyframes trigoverseShake {
        0%, 100% { transform: translateX(0); }
        20% { transform: translateX(-6px); }
        40% { transform: translateX(6px); }
        60% { transform: translateX(-4px); }
        80% { transform: translateX(4px); }
      }
      .trigoverse-shake {
        animation: trigoverseShake 0.38s ease-in-out;
      }

      @keyframes spaceTwinkle {
        0%, 100% { opacity: 0.45; }
        50% { opacity: 0.95; }
      }

      .holo-shell {
        clip-path: polygon(
          0 12px, 12px 0,
          calc(100% - 12px) 0, 100% 12px,
          100% calc(100% - 12px), calc(100% - 12px) 100%,
          12px 100%, 0 calc(100% - 12px)
        );
      }
      .holo-card {
        clip-path: polygon(
          0 8px, 8px 0,
          calc(100% - 8px) 0, 100% 8px,
          100% calc(100% - 8px), calc(100% - 8px) 100%,
          8px 100%, 0 calc(100% - 8px)
        );
      }
      .space-btn {
        position: relative;
        overflow: hidden;
        clip-path: polygon(
          6px 0, 100% 0,
          100% calc(100% - 6px), calc(100% - 6px) 100%,
          0 100%, 0 6px
        );
        transition: transform 0.16s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.22s ease, background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
      }
      .space-btn::before {
        content: '';
        position: absolute;
        top: 0;
        left: -135%;
        width: 60%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
        transform: skewX(-22deg);
        transition: left 0.5s ease;
        pointer-events: none;
      }
      .space-btn:hover::before {
        left: 155%;
      }
      .space-btn:hover {
        transform: translateY(-1px);
      }
      .space-btn:active {
        transform: scale(0.97) translateY(0.5px);
      }

      .space-nebula-bg {
        background-color: #070E1C;
        background-image:
          radial-gradient(circle at 16% 24%, rgba(57, 120, 246, 0.30) 0%, transparent 48%),
          radial-gradient(circle at 84% 74%, rgba(217, 70, 239, 0.22) 0%, transparent 50%),
          radial-gradient(circle at 65% 22%, rgba(72, 223, 255, 0.16) 0%, transparent 45%),
          linear-gradient(160deg, #050A15 0%, #0A162E 52%, #070E1C 100%);
      }
      .space-grid-overlay {
        background-image:
          linear-gradient(rgba(72, 223, 255, 0.10) 1px, transparent 1px),
          linear-gradient(90deg, rgba(72, 223, 255, 0.10) 1px, transparent 1px),
          linear-gradient(rgba(72, 223, 255, 0.18) 1px, transparent 1px),
          linear-gradient(90deg, rgba(72, 223, 255, 0.18) 1px, transparent 1px);
        background-size: 36px 36px, 36px 36px, 180px 180px, 180px 180px;
      }
      .space-stars-layer {
        background-image:
          radial-gradient(1.5px 1.5px at 24px 36px, rgba(255, 255, 255, 0.9), transparent),
          radial-gradient(1.5px 1.5px at 96px 142px, rgba(72, 223, 255, 0.85), transparent),
          radial-gradient(1px 1px at 168px 64px, rgba(255, 255, 255, 0.75), transparent),
          radial-gradient(1.8px 1.8px at 230px 190px, rgba(245, 208, 254, 0.85), transparent),
          radial-gradient(1px 1px at 310px 48px, rgba(255, 255, 255, 0.7), transparent),
          radial-gradient(1.4px 1.4px at 365px 245px, rgba(72, 223, 255, 0.8), transparent);
        background-size: 400px 280px;
        animation: spaceTwinkle 6s ease-in-out infinite;
      }

      @keyframes holoSweep {
        0% { transform: translateY(-100%); opacity: 0; }
        15% { opacity: 0.32; }
        85% { opacity: 0.32; }
        100% { transform: translateY(100%); opacity: 0; }
      }
      .holo-scanlines {
        background-image: repeating-linear-gradient(
          to bottom,
          rgba(72, 223, 255, 0.055) 0px,
          rgba(72, 223, 255, 0.055) 1px,
          transparent 1px,
          transparent 4px
        );
      }
      .holo-sweep-beam {
        overflow: hidden;
      }
      .holo-sweep-beam::after {
        content: '';
        position: absolute;
        left: 0;
        right: 0;
        top: 0;
        height: 44%;
        background: linear-gradient(
          to bottom,
          transparent,
          rgba(72, 223, 255, 0.07) 60%,
          rgba(72, 223, 255, 0.14) 95%,
          transparent
        );
        animation: holoSweep 5.5s linear infinite;
        pointer-events: none;
      }
      .holo-tube-stripes {
        background-image: repeating-linear-gradient(
          to top,
          rgba(255, 255, 255, 0.18) 0px,
          rgba(255, 255, 255, 0.18) 2px,
          transparent 2px,
          transparent 7px
        );
      }
    `}</style>
  );
};

const SpaceBackground: React.FC<{
  imageSrc?: string;
  variant?: 'default' | 'command';
}> = ({ imageSrc = '/assets/bg-kabin-radar1.jpg', variant = 'default' }) => (
  <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
    {/* Lapisan foto kabin / radar halus */}
    {imageSrc && (
      <img
        src={imageSrc}
        alt=""
        onError={(e) => {
          (e.currentTarget as HTMLImageElement).style.display = 'none';
        }}
        className="w-full h-full object-cover opacity-28 mix-blend-luminosity scale-105"
      />
    )}

    {/* Gradien kedalaman ruang angkasa */}
    <div className="absolute inset-0 bg-gradient-to-br from-[#060C19]/85 via-[#09152B]/70 to-[#070E1C]/90" />

    {/* Taburan bintang & cyber-grid */}
    <div className="absolute inset-0 space-stars-layer opacity-80" />
    <div className="absolute inset-0 space-grid-overlay opacity-85" />

    {/* Cahaya nebula sudut */}
    <div className="absolute -top-24 -left-24 w-80 h-80 sm:w-[28rem] sm:h-[28rem] rounded-full bg-[#3978F6]/20 blur-3xl" />
    <div className="absolute -bottom-24 -right-24 w-80 h-80 sm:w-[28rem] sm:h-[28rem] rounded-full bg-[#D946EF]/18 blur-3xl" />

    {/* Cincin radar orbital holografik khusus halaman Konfirmasi Misi */}
    {variant === 'command' && (
      <div className="absolute right-[-18%] sm:right-[-6%] lg:right-[4%] top-1/2 -translate-y-1/2 w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] lg:w-[560px] lg:h-[560px] opacity-55">
        <svg viewBox="0 0 400 400" className="w-full h-full">
          <defs>
            <radialGradient id="aegisOrbGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#48DFFF" stopOpacity="0.24" />
              <stop offset="55%" stopColor="#3978F6" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#070E1C" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="200" cy="200" r="185" fill="url(#aegisOrbGlow)" />
          <circle cx="200" cy="200" r="175" fill="none" stroke="#48DFFF" strokeOpacity="0.28" strokeWidth="1.2" strokeDasharray="6 6" />
          <circle cx="200" cy="200" r="136" fill="none" stroke="#3978F6" strokeOpacity="0.38" strokeWidth="1.4" />
          <circle cx="200" cy="200" r="94" fill="none" stroke="#D946EF" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="14 6" />
          <circle cx="200" cy="200" r="52" fill="none" stroke="#48DFFF" strokeOpacity="0.45" strokeWidth="1.5" />
          <line x1="12" y1="200" x2="388" y2="200" stroke="#48DFFF" strokeOpacity="0.18" strokeWidth="1" />
          <line x1="200" y1="12" x2="200" y2="388" stroke="#48DFFF" strokeOpacity="0.18" strokeWidth="1" />
          <path d="M 200 200 L 324 76 A 175 175 0 0 1 375 200 Z" fill="#48DFFF" fillOpacity="0.08" />
          <circle cx="296" cy="104" r="4" fill="#48DFFF" />
          <circle cx="134" cy="266" r="3.5" fill="#D946EF" />
        </svg>
      </div>
    )}
  </div>
);

// ============================================================================
// KOMPONEN NOTASI MATEMATIKA STANDAR (AKAR VINCULUM & PECAHAN TEGAK)
// ============================================================================

const MathSqrt: React.FC<{ children: React.ReactNode; barClassName?: string }> = ({
  children,
  barClassName = 'border-current',
}) => (
  <span className="inline-flex items-stretch font-body font-semibold align-middle leading-none select-none">
    <svg
      viewBox="0 0 14 22"
      className="w-[0.74em] h-[1.16em] shrink-0 overflow-visible"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M 1 12.5 L 4 12.5 L 7.2 20.5 L 13.5 1.5"
        stroke="currentColor"
        strokeWidth="1.95"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
    <span className={`border-t-[1.7px] ${barClassName} pl-0.5 pr-1 pt-[1px] inline-flex items-center`}>
      {children}
    </span>
  </span>
);

const MathFraction: React.FC<{
  top: React.ReactNode;
  bottom: React.ReactNode;
  lineClassName?: string;
}> = ({ top, bottom, lineClassName = 'border-[#48DFFF]/80' }) => (
  <div className="inline-flex items-center gap-1 font-body font-semibold align-middle">
    <div className="flex flex-col items-center leading-tight">
      <span className={`border-b-[1.6px] ${lineClassName} px-1.5 pb-0.5 inline-flex items-center justify-center`}>
        {top}
      </span>
      <span className="px-1.5 pt-0.5 inline-flex items-center justify-center">{bottom}</span>
    </div>
  </div>
);

interface RadicalInputProps {
  value: string;
  onChange: (val: string) => void;
  onFocus?: () => void;
  isActive?: boolean;
  status?: 'ok' | 'err';
  placeholder?: string;
  widthClass?: string;
  inputRef?: (el: HTMLInputElement | null) => void;
}

const RadicalInput: React.FC<RadicalInputProps> = ({
  value,
  onChange,
  onFocus,
  isActive = false,
  status,
  placeholder = '...',
  widthClass = 'w-11 sm:w-12 lg:w-14',
  inputRef,
}) => {
  const hasRoot = value.startsWith('√');
  const innerRadicand = hasRoot ? value.slice(1) : value;

  const stateStyle =
    status === 'err'
      ? 'border-[#FF2D55] bg-[#3B0A18] text-white shadow-[0_0_10px_rgba(255,45,85,0.45)]'
      : status === 'ok'
        ? 'border-[#48DFFF] bg-[#0B2E40] text-white shadow-[0_0_10px_rgba(72,223,255,0.35)]'
        : isActive
          ? 'border-[#48DFFF] bg-[#162C52] text-white ring-1 ring-[#48DFFF]/60'
          : 'border-[#3978F6]/70 bg-[#070E1C] text-white hover:border-[#48DFFF]';

  if (hasRoot) {
    return (
      <div
        onClick={onFocus}
        className={`${widthClass} h-7 lg:h-8 rounded border-[1.5px] px-1 inline-flex items-center justify-center font-body text-xs lg:text-sm font-bold transition-all ${stateStyle}`}
      >
        <svg
          viewBox="0 0 14 22"
          className="w-3 h-3.5 shrink-0 overflow-visible"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M 1 12.5 L 4 12.5 L 7.2 20.5 L 13.5 1.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <input
          ref={inputRef}
          type="text"
          value={innerRadicand}
          onFocus={onFocus}
          onKeyDown={(e) => {
            if (e.key === 'Backspace' && innerRadicand === '') {
              e.preventDefault();
              onChange('');
            }
          }}
          onChange={(e) => {
            const raw = e.target.value;
            if (raw.startsWith('√')) {
              onChange(raw);
            } else {
              onChange('√' + raw);
            }
          }}
          placeholder="?"
          className="w-full min-w-0 bg-transparent text-center font-body text-xs lg:text-sm font-bold text-white outline-none border-t-[1.7px] border-current pt-[1px] leading-none"
        />
      </div>
    );
  }

  return (
    <input
      ref={inputRef}
      type="text"
      value={value}
      onFocus={onFocus}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`${widthClass} h-7 lg:h-8 rounded text-center font-body text-xs lg:text-sm font-bold outline-none border-[1.5px] transition-all ${stateStyle}`}
    />
  );
};

const HALF_FRACTION_TOKEN = '{{HALF_FRACTION}}';
const SIN_OVER_COS_TOKEN = '{{SIN_OVER_COS}}';
const COS_OVER_SIN_TOKEN = '{{COS_OVER_SIN}}';
const ONE_OVER_SIN_TOKEN = '{{ONE_OVER_SIN}}';
const ONE_OVER_COS_TOKEN = '{{ONE_OVER_COS}}';
const ONE_OVER_TAN_TOKEN = '{{ONE_OVER_TAN}}';
const ONE_OVER_CSC_TOKEN = '{{ONE_OVER_CSC}}';
const ONE_OVER_SEC_TOKEN = '{{ONE_OVER_SEC}}';
const ONE_OVER_COT_TOKEN = '{{ONE_OVER_COT}}';
const DEPAN_OVER_MIRING_TOKEN = '{{DEPAN_OVER_MIRING}}';
const SAMPING_OVER_MIRING_TOKEN = '{{SAMPING_OVER_MIRING}}';
const DEPAN_OVER_SAMPING_TOKEN = '{{DEPAN_OVER_SAMPING}}';
const MIRING_OVER_DEPAN_TOKEN = '{{MIRING_OVER_DEPAN}}';
const MIRING_OVER_SAMPING_TOKEN = '{{MIRING_OVER_SAMPING}}';
const SAMPING_OVER_DEPAN_TOKEN = '{{SAMPING_OVER_DEPAN}}';
const SQRT_3_TOKEN = '{{SQRT_3}}';
const TAN_N_FORMULA_TOKEN = '{{TAN_N_FORMULA}}';

const MATH_TOKEN_LIST = [
  HALF_FRACTION_TOKEN,
  SIN_OVER_COS_TOKEN,
  COS_OVER_SIN_TOKEN,
  ONE_OVER_SIN_TOKEN,
  ONE_OVER_COS_TOKEN,
  ONE_OVER_TAN_TOKEN,
  ONE_OVER_CSC_TOKEN,
  ONE_OVER_SEC_TOKEN,
  ONE_OVER_COT_TOKEN,
  DEPAN_OVER_MIRING_TOKEN,
  SAMPING_OVER_MIRING_TOKEN,
  DEPAN_OVER_SAMPING_TOKEN,
  MIRING_OVER_DEPAN_TOKEN,
  MIRING_OVER_SAMPING_TOKEN,
  SAMPING_OVER_DEPAN_TOKEN,
  SQRT_3_TOKEN,
  TAN_N_FORMULA_TOKEN,
];

const MathText: React.FC<{ text: string }> = ({ text }) => {
  const parts = text.split(
    /(\{\{(?:HALF_FRACTION|SIN_OVER_COS|COS_OVER_SIN|ONE_OVER_SIN|ONE_OVER_COS|ONE_OVER_TAN|ONE_OVER_CSC|ONE_OVER_SEC|ONE_OVER_COT|DEPAN_OVER_MIRING|SAMPING_OVER_MIRING|DEPAN_OVER_SAMPING|MIRING_OVER_DEPAN|MIRING_OVER_SAMPING|SAMPING_OVER_DEPAN|SQRT_3|TAN_N_FORMULA)\}\})/g
  );
  return (
    <>
      {parts.map((part, index) => (
        <React.Fragment key={index}>
          {part === HALF_FRACTION_TOKEN ? (
            <MathFraction top="1" bottom="2" lineClassName="border-current" />
          ) : part === SIN_OVER_COS_TOKEN ? (
            <MathFraction top="sin θ" bottom="cos θ" lineClassName="border-current" />
          ) : part === COS_OVER_SIN_TOKEN ? (
            <MathFraction top="cos θ" bottom="sin θ" lineClassName="border-current" />
          ) : part === ONE_OVER_SIN_TOKEN ? (
            <MathFraction top="1" bottom="sin θ" lineClassName="border-current" />
          ) : part === ONE_OVER_COS_TOKEN ? (
            <MathFraction top="1" bottom="cos θ" lineClassName="border-current" />
          ) : part === ONE_OVER_TAN_TOKEN ? (
            <MathFraction top="1" bottom="tan θ" lineClassName="border-current" />
          ) : part === ONE_OVER_CSC_TOKEN ? (
            <MathFraction top="1" bottom="csc θ" lineClassName="border-current" />
          ) : part === ONE_OVER_SEC_TOKEN ? (
            <MathFraction top="1" bottom="sec θ" lineClassName="border-current" />
          ) : part === ONE_OVER_COT_TOKEN ? (
            <MathFraction top="1" bottom="cot θ" lineClassName="border-current" />
          ) : part === DEPAN_OVER_MIRING_TOKEN ? (
            <MathFraction top="Depan" bottom="Miring" lineClassName="border-current" />
          ) : part === SAMPING_OVER_MIRING_TOKEN ? (
            <MathFraction top="Samping" bottom="Miring" lineClassName="border-current" />
          ) : part === DEPAN_OVER_SAMPING_TOKEN ? (
            <MathFraction top="Depan" bottom="Samping" lineClassName="border-current" />
          ) : part === MIRING_OVER_DEPAN_TOKEN ? (
            <MathFraction top="Miring" bottom="Depan" lineClassName="border-current" />
          ) : part === MIRING_OVER_SAMPING_TOKEN ? (
            <MathFraction top="Miring" bottom="Samping" lineClassName="border-current" />
          ) : part === SAMPING_OVER_DEPAN_TOKEN ? (
            <MathFraction top="Samping" bottom="Depan" lineClassName="border-current" />
          ) : part === SQRT_3_TOKEN ? (
            <MathSqrt>3</MathSqrt>
          ) : part === TAN_N_FORMULA_TOKEN ? (
            <MathFraction
              top={
                <MathSqrt>
                  n<sub className="text-[0.72em] ml-[1px]">sin</sub>
                </MathSqrt>
              }
              bottom={
                <MathSqrt>
                  n<sub className="text-[0.72em] ml-[1px]">cos</sub>
                </MathSqrt>
              }
              lineClassName="border-current"
            />
          ) : (
            part
          )}
        </React.Fragment>
      ))}
    </>
  );
};

// ============================================================================
// LAYAR KONFIRMASI MISI (/confirmation)
// ============================================================================

export const ConfirmationScreen: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    playBgm('/assets/bgm-exploration.mp3');
  }, []);

  return (
    <div className="w-full h-[100dvh] space-nebula-bg relative overflow-y-auto overflow-x-hidden select-none font-body text-[#FFFFFF] flex flex-col justify-between">
      <SpaceCyberStyles />
      <SpaceBackground imageSrc="/assets/bg-kabin-radar1.jpg" variant="command" />

      <header className="relative z-10 shrink-0 w-full px-4 py-3 lg:px-10 lg:py-5 flex justify-between items-center border-b border-[#48DFFF]/25 bg-[#0B1426]/85 backdrop-blur-md pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="flex items-center gap-2.5 lg:gap-4 min-w-0">
          <button
            onClick={() => {
              playSfx('ui-click');
              navigate('/intro');
            }}
            className="space-btn shrink-0 p-2 bg-[#111D32] border border-[#48DFFF]/50 text-[#48DFFF] hover:bg-[#48DFFF] hover:text-[#070E1C] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 lg:w-5 lg:h-5" />
          </button>
          
          <div className="w-9 h-9 lg:w-10 lg:h-10 shrink-0 holo-card bg-[#111D32] border border-[#48DFFF]/45 flex items-center justify-center">
            <ShieldAlert className="w-4 h-4 lg:w-5 lg:h-5 text-[#48DFFF]" />
          </div>
          <div className="truncate">
            <h2 className="font-heading font-bold text-[#FFFFFF] tracking-wider text-xs sm:text-sm lg:text-base truncate">PUSAT KOMANDO AEGIS</h2>
            <div className="font-tech text-[10px] sm:text-xs text-[#CBD5E1] flex items-center gap-1.5 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-[#48DFFF] animate-pulse shrink-0"></span>
              <span className="truncate">TELEMETRI ORBIT TERHUBUNG</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3 shrink-0">
          <div className="text-right hidden sm:block">
            <div className="font-tech text-[11px] text-[#CBD5E1] tracking-widest">WAKTU SISTEM</div>
            <div className="font-heading text-[#48DFFF] tracking-wider text-sm lg:text-base">
              2026.11.10 // 06:03:00
            </div>
          </div>
          <AudioToggleButton />
        </div>
      </header>

      <main className="relative z-10 flex-1 flex items-center px-5 py-8 sm:px-10 lg:px-24">
        <div className="max-w-4xl w-full flex flex-col gap-3.5 lg:gap-5">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-[#D946EF]/20 border border-[#D946EF]/60 text-[#F5D0FE] font-tech text-xs tracking-[0.2em] holo-card flex items-center gap-2 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-[#D946EF] animate-pulse"></span> OTORISASI OMEGA
            </span>
          </div>

          <div className="flex flex-col">
            <h3 className="font-ui text-sm sm:text-base lg:text-xl text-[#48DFFF] font-semibold tracking-[0.18em] mb-1">MISI KELAS OMEGA:</h3>
            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-6xl text-[#FFFFFF] uppercase tracking-tight leading-[1.1] drop-shadow-[0_0_24px_rgba(72,223,255,0.28)]">
              ULTRA OCEANIC-X
            </h1>
            <h2 className="font-ui font-bold text-lg sm:text-xl lg:text-3xl text-[#E2E8F0] uppercase tracking-[0.18em] mt-2">
              AMBIL ALIH KILANG
            </h2>
          </div>

          <div className="mt-3 lg:mt-5 relative inline-block w-fit">
            <button 
              onClick={() => {
                playSfx('ui-click');
                playBgm('/assets/bgm-exploration.mp3');
                navigate('/map');
              }} 
              className="space-btn relative flex items-stretch bg-[#111D32]/95 border border-[#48DFFF] hover:bg-[#48DFFF] text-[#FFFFFF] hover:text-[#070E1C] cursor-pointer shadow-[0_0_24px_rgba(72,223,255,0.32)]"
            >
              <div className="px-6 py-3 sm:px-7 sm:py-3.5 lg:px-9 lg:py-4 font-ui font-bold text-sm sm:text-base lg:text-lg tracking-[0.18em]">MULAI MISI</div>
              <div className="px-4 py-3 sm:py-3.5 lg:px-5 lg:py-4 border-l border-[#48DFFF]/35 flex items-center justify-center bg-[#3978F6]/25">
                <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6" />
              </div>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

// ============================================================================
// UTILITAS PENYIMPANAN KEMAJUAN LOKAL (RESUME PERMAINAN SEKTOR 1 & 2)
// ============================================================================

const SECTOR1_STORAGE_KEYS = [
  'trigoverse_s1_step',
  'trigoverse_s1_radar_targets',
  'trigoverse_s1_completed',
  'trigoverse_s1_s45_answers',
  'trigoverse_s1_split_input',
  'trigoverse_s1_s3060_answers',
] as const;

const SECTOR2_STORAGE_KEYS = [
  'trigoverse_s2_step',
  'trigoverse_s2_completed',
  'trigoverse_s2_circuit_doors',
] as const;

const clearStorageKeys = (keys: readonly string[]) => {
  try {
    keys.forEach((key) => localStorage.removeItem(key));
  } catch {}
};

const readStorageStep = (key: string, maxLength: number): number => {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return 0;
    const parsed = Number(raw);
    if (Number.isInteger(parsed) && parsed >= 0 && parsed < maxLength) {
      return parsed;
    }
  } catch {}
  return 0;
};

const readStorageJson = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
};

const writeStorageValue = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {}
};

const buildAllOkStatus = <T extends Record<string, string>>(fields: T): Record<keyof T, 'ok'> => {
  const status = {} as Record<keyof T, 'ok'>;
  (Object.keys(fields) as Array<keyof T>).forEach((key) => {
    status[key] = 'ok';
  });
  return status;
};

// ============================================================================
// PETA KEMAJUAN MISI (/map)
// ============================================================================

export const LevelMap: React.FC = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState<number>(1);

  useEffect(() => {
    playBgm('/assets/bgm-exploration.mp3');
    const savedProgress = localStorage.getItem('trigoverse_progress');
    if (savedProgress) setProgress(Number(savedProgress));
  }, []);

  const resetProgress = () => {
    playSfx('ui-click');
    localStorage.setItem('trigoverse_progress', '1');
    clearStorageKeys(SECTOR1_STORAGE_KEYS);
    clearStorageKeys(SECTOR2_STORAGE_KEYS);
    setProgress(1);
  };

  const nodes = [
    { id: 1, route: '/story/1', title: 'RADAR SUDUT ISTIMEWA', icon: Target, isBoss: false, code: 'SEC-01' },
    { id: 2, route: '/story/2', title: 'KODE IDENTITAS', icon: ScanFace, isBoss: false, code: 'SEC-02' },
    { id: 3, route: '/story/3', title: 'JEBAKAN TRIGONOMETRI', icon: LineChart, isBoss: false, code: 'SEC-03' },
    { id: 4, route: '/boss', title: 'AMBIL ALIH KILANG!', icon: Factory, isBoss: true, code: 'CORE-X' },
  ];

  const handleNodeClick = (nodeId: number, route: string) => {
    if (nodeId <= progress) {
      playSfx('ui-click');
      playBgm('/assets/bgm-exploration.mp3');
      navigate(route);
    }
  };

  return (
    <div className="w-full h-[100dvh] space-nebula-bg relative overflow-y-auto overflow-x-hidden lg:overflow-hidden select-none flex flex-col justify-between font-body text-[#FFFFFF]">
      <SpaceCyberStyles />
      <SpaceBackground imageSrc="/assets/bg-kabin-radar1.jpg" />

      <div className="relative z-20 shrink-0 w-full px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-2 lg:px-8 lg:pt-6 flex justify-between items-start gap-2">
        <div className="flex flex-col gap-1.5">
          <button 
            onClick={() => {
              playSfx('ui-click');
              navigate('/confirmation');
            }}
            className="space-btn px-3 py-1.5 lg:px-4 lg:py-2 bg-[#111D32]/95 border border-[#48DFFF]/50 text-[#48DFFF] hover:bg-[#48DFFF] hover:text-[#070E1C] text-[11px] lg:text-xs font-bold font-ui tracking-widest flex items-center gap-1.5 lg:gap-2 backdrop-blur-md cursor-pointer w-fit"
          >
            <ArrowLeft className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
            <span>KEMBALI KE ARAHAN MISI</span>
          </button>
          <div>
            <button onClick={resetProgress} className="space-btn px-2.5 py-1 bg-[#111D32]/90 border border-[#D946EF]/50 text-[#E2E8F0] hover:text-white hover:border-[#D946EF] text-[10px] lg:text-[11px] font-tech cursor-pointer">
              [DEV: ATUR ULANG KEMAJUAN]
            </button>
          </div>
        </div>

        <div className="flex items-start gap-3 shrink-0">
          <div className="text-right hidden sm:flex flex-col items-end gap-1">
            <div className="flex gap-4 font-tech text-xs text-[#CBD5E1] tracking-widest">
              <span>NAVIGASI SEKTOR</span>
              <span>KOORDINAT 23.918</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-[1px] w-16 bg-[#48DFFF]/50"></div>
              <span className="font-heading font-bold text-[#48DFFF] text-sm tracking-widest">PETA TAKTIS OCEANIC</span>
            </div>
          </div>
          <AudioToggleButton />
        </div>
      </div>

      <div className="flex-1 relative z-10 flex flex-col items-center justify-center w-full px-4 py-4 lg:px-12">
        <div className="relative w-full max-w-6xl p-5 sm:p-8 lg:p-12 bg-[#0B1426]/90 backdrop-blur-lg border border-[#48DFFF]/40 holo-shell shadow-[0_0_40px_rgba(7,14,28,0.85)] overflow-hidden">
          <div className="pointer-events-none absolute inset-0 space-grid-overlay opacity-20" />
          <HudCorners color="cyan" size="md" />

          <div className="absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-[#1E293B] -translate-y-1/2 z-0 hidden sm:block">
            <div 
              className="h-full bg-gradient-to-r from-[#3978F6] to-[#48DFFF] shadow-[0_0_12px_rgba(72,223,255,0.5)] transition-all duration-700 ease-out relative" 
              style={{ width: `${((progress - 1) / 3) * 100}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-[#FFFFFF] rounded-full shadow-[0_0_10px_#48DFFF]"></div>
            </div>
          </div>

          <div className="w-full grid grid-cols-2 sm:flex sm:flex-row items-center justify-between gap-6 sm:gap-2 relative z-10">
            {nodes.map((node) => {
              const isUnlocked = node.id <= progress;
              const isCurrent = node.id === progress;
              const NodeIcon = isUnlocked ? node.icon : ShieldAlert; 
              
              const baseColor = !isUnlocked 
                ? 'border-[#64748B]/50 text-[#94A3B8] bg-[#111D32]/90' 
                : (node.isBoss 
                    ? 'border-[#D946EF] text-[#FFFFFF] bg-[#2D123B] shadow-[0_0_24px_rgba(217,70,239,0.32)]' 
                    : 'border-[#48DFFF] text-[#FFFFFF] bg-[#11284B] shadow-[0_0_24px_rgba(72,223,255,0.25)]');

              return (
                <div key={node.id} className="relative flex flex-col items-center flex-1">
                  <div className={`font-tech text-[11px] sm:text-xs mb-2 tracking-widest font-bold ${isUnlocked ? (node.isBoss ? 'text-[#F5D0FE]' : 'text-[#48DFFF]') : 'text-[#94A3B8]'}`}>
                    [{node.code}]
                  </div>
                  <button
                    onClick={() => handleNodeClick(node.id, node.route)}
                    disabled={!isUnlocked}
                    className={`relative group flex flex-col items-center justify-center outline-none transition-transform active:scale-95 ${!isUnlocked ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                  >
                    {isUnlocked && (
                      <div className={`absolute -inset-1.5 sm:-inset-2 rounded-full border border-dashed opacity-55 animate-[spin_12s_linear_infinite] ${node.isBoss ? 'border-[#D946EF]' : 'border-[#48DFFF]'}`}></div>
                    )}
                    <div className={`
                      relative w-16 h-16 sm:w-20 sm:h-20 aspect-square shrink-0 rounded-full border-2 flex items-center justify-center transition-all duration-300 z-10
                      ${baseColor}
                      ${isUnlocked ? 'group-hover:scale-105' : ''}
                    `}>
                      <NodeIcon className={`w-7 h-7 lg:w-9 lg:h-9 ${isCurrent ? 'animate-pulse' : ''}`} strokeWidth={1.7} />
                    </div>
                  </button>
                  <div className={`mt-3 font-ui font-bold text-center text-[11px] sm:text-xs lg:text-sm max-w-[145px] lg:max-w-[180px] tracking-wide leading-snug
                    ${isUnlocked && node.isBoss ? 'text-[#F5D0FE]' : (isUnlocked ? 'text-[#FFFFFF]' : 'text-[#94A3B8]')}
                  `}>
                    {node.title}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
      <div className="relative z-20 shrink-0 w-full px-4 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:p-5 flex flex-col sm:flex-row justify-between items-stretch sm:items-end gap-2">
        <div className="flex flex-col gap-1 sm:w-1/3">
           <div className="h-1.5 w-full bg-[#111D32] rounded-full overflow-hidden">
             <div className="h-full bg-gradient-to-r from-[#3978F6] to-[#48DFFF] transition-all duration-700" style={{ width: `${(progress / 4) * 100}%` }}></div>
           </div>
           <span className="font-tech text-[11px] lg:text-xs text-[#CBD5E1] tracking-widest">KEMAJUAN DEKRIPSI SEKTOR</span>
        </div>

        <div className={`relative font-tech text-[11px] lg:text-xs px-3 py-1.5 lg:px-4 lg:py-2 border holo-card backdrop-blur-md text-center sm:text-right
          ${progress === 4 ? 'bg-[#D946EF]/20 border-[#D946EF]/60 text-[#F5D0FE]' : 'bg-[#111D32]/95 border-[#48DFFF]/50 text-[#48DFFF]'}
        `}>
          <HudCorners color={progress === 4 ? 'magenta' : 'cyan'} />
          {progress === 4 ? 'SINYAL INTI KASTOLAN TERDETEKSI' : 'STATUS: MENUNGGU PENYELESAIAN SEKTOR'}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// LAYAR SEKTOR DALAM PROSES PENGEMBANGAN (/story/2, /story/3, DST.)
// ============================================================================

const WIP_SECTORS: Record<string, {
  code: string;
  title: string;
  subtitle: string;
  nextProgress: number;
  nextRoute: string;
  nextLabel: string;
}> = {
  '2': {
    code: 'SEC-02',
    title: 'KODE IDENTITAS',
    subtitle: 'Dekripsi Identitas Dasar & Manipulasi Trigonometri',
    nextProgress: 3,
    nextRoute: '/story/3',
    nextLabel: 'SKIP KE SEKTOR 03 (JEBAKAN TRIGONOMETRI)',
  },
  '3': {
    code: 'SEC-03',
    title: 'JEBAKAN TRIGONOMETRI',
    subtitle: 'Deteksi Anomali & Analisis Kesalahan Konseptual',
    nextProgress: 4,
    nextRoute: '/boss',
    nextLabel: 'SKIP KE AMBIL ALIH KILANG!',
  },
};

const SectorInProgress: React.FC<{ sectorId: string }> = ({ sectorId }) => {
  const navigate = useNavigate();

  useEffect(() => {
    playBgm('/assets/bgm-exploration.mp3');
  }, []);

  const sectorInfo = WIP_SECTORS[sectorId] ?? {
    code: `SEC-0${sectorId}`,
    title: 'SEKTOR MISI',
    subtitle: 'Modul Skenario Interaktif Trigoverse',
    nextProgress: 4,
    nextRoute: '/boss',
    nextLabel: 'SKIP KE AMBIL ALIH KILANG!',
  };

  const handleSkipSector = () => {
    playSfx('ui-click');
    const saved = Number(localStorage.getItem('trigoverse_progress')) || 1;
    if (saved < sectorInfo.nextProgress) {
      localStorage.setItem('trigoverse_progress', String(sectorInfo.nextProgress));
    }
    navigate(sectorInfo.nextRoute);
  };

  return (
    <div className="w-full h-[100dvh] space-nebula-bg text-[#FFFFFF] flex flex-col justify-between p-4 sm:p-5 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] select-none relative overflow-y-auto overflow-x-hidden">
      <SpaceCyberStyles />
      <SpaceBackground imageSrc="/assets/bg-kabin-hologram1.jpg" />

      <header className="relative z-10 shrink-0 flex items-center justify-between gap-2 border-b border-[#48DFFF]/30 pb-3">
        <button
          type="button"
          onClick={() => {
            playSfx('ui-click');
            navigate('/map');
          }}
          className="space-btn cursor-pointer px-3 py-1.5 lg:px-4 lg:py-2 bg-[#111D32]/95 border border-[#48DFFF]/50 text-[#48DFFF] hover:bg-[#48DFFF] hover:text-[#070E1C] text-xs font-bold font-ui tracking-wider flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>PETA SEKTOR</span>
        </button>

        <AudioToggleButton />
      </header>

      <main className="relative z-10 max-w-xl mx-auto w-full my-auto py-4">
        <div className="bg-[#0B1426]/90 border border-[#48DFFF]/45 holo-shell p-5 sm:p-7 lg:p-9 backdrop-blur-xl shadow-[0_0_45px_rgba(7,14,28,0.9)] text-center relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 space-grid-overlay opacity-20" />
          <HudCorners color="cyan" size="md" />
          <div className="pointer-events-none absolute top-0 left-10 right-10 h-[1.5px] bg-gradient-to-r from-[#3978F6] via-[#48DFFF] to-[#D946EF]" />

          <div className="relative z-10 inline-flex items-center gap-2 px-3 py-1 bg-[#D946EF]/20 border border-[#D946EF]/60 text-[#F5D0FE] font-tech text-xs tracking-[0.2em] mb-4 holo-card">
            <Terminal className="w-3.5 h-3.5" />
            <span>[{sectorInfo.code}] // DALAM PROSES</span>
          </div>

          <h1 className="relative z-10 font-heading font-extrabold text-xl sm:text-2xl lg:text-3xl text-[#FFFFFF] tracking-wider uppercase mb-1.5">
            {sectorInfo.title}
          </h1>
          <p className="relative z-10 font-ui text-xs sm:text-sm text-[#48DFFF] font-semibold mb-5">
            {sectorInfo.subtitle}
          </p>

          <div className="relative z-10 bg-[#070F1F]/95 border border-[#48DFFF]/35 holo-card p-4 sm:p-5 mb-6">
            <HudCorners color="cyan" />
            <div className="flex items-center justify-between font-tech text-[10px] text-[#94A3B8] border-b border-[#48DFFF]/20 pb-1.5 mb-2.5">
              <span>LOG SISTEM // STATUS MODUL</span>
              <span className="text-[#48DFFF]">PENDING</span>
            </div>
            <p className="font-body text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
              Bagian ini masih dalam proses penyusunan skenario. Kamu dapat langsung melewati sektor ini untuk melanjutkan perjalanan ke tahap berikutnya.
            </p>
          </div>

          <div className="relative z-10 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={handleSkipSector}
              className="space-btn cursor-pointer w-full py-3.5 px-5 bg-[#48DFFF] hover:bg-[#FFFFFF] text-[#070E1C] font-ui font-bold text-xs sm:text-sm tracking-wider shadow-[0_0_22px_rgba(72,223,255,0.35)] flex items-center justify-center gap-2"
            >
              <span>{sectorInfo.nextLabel}</span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => {
                playSfx('ui-click');
                navigate('/map');
              }}
              className="space-btn cursor-pointer w-full py-2.5 px-4 bg-[#111D32] hover:bg-[#3978F6]/25 border border-[#48DFFF]/40 text-[#E2E8F0] hover:text-[#FFFFFF] font-ui font-semibold text-xs tracking-wider"
            >
              KEMBALI KE PETA SEKTOR
            </button>
          </div>
        </div>
      </main>

      <footer className="relative z-10 shrink-0 text-center text-[11px] font-tech text-[#CBD5E1]">
        TRIGOVERSE // MODULE STATUS: UNDER CONSTRUCTION
      </footer>
    </div>
  );
};

// ============================================================================
// TIPE DATA & URUTAN ADEGAN SEKTOR 1
// ============================================================================

type SceneType = {
  type: 'dialogue' | 'simulation' | 'materi';
  bg?: string;
  char?: string;
  speaker?: string;
  tail?: 'left' | 'right';
  text?: string;
  materiType?: 'segitiga45' | 'segitiga3060_split' | 'segitiga3060_values' | 'tabel' | 'cheatcode' | 'kuadran';
};

type Segitiga45Fields = {
  miring: string;
  sinDen1: string;
  sinDen2: string;
  sinRatNum: string;
  sinRatDen: string;
  sinFinalNum: string;
  sinFinalDen: string;
  cosDen1: string;
  cosDen2: string;
  cosRatNum: string;
  cosRatDen: string;
  cosFinalNum: string;
  cosFinalDen: string;
};

type Segitiga3060Fields = {
  sin60Num1: string;
  sin60FracNum: string;
  sin60FracDen: string;
  sin60CoefRad: string;
  cos30Num1: string;
  cos30Den1: string;
  cos30FracNum: string;
  cos30FracDen: string;
  cos30CoefRad: string;
  cos60Num: string;
  cos60Den: string;
};

type WrongScanMarker = {
  angle: number;
  mode: 'SIN' | 'COS';
  timestamp: number;
};

const sektor1Sequence: SceneType[] = [
  { type: 'dialogue', bg: '/assets/bg-kabin-radar1.jpg', char: '/assets/mikael-terbang.png', speaker: 'MIKAEL', tail: 'left', text: 'Misi kita sangat penting untuk pasokan energi negara kita. Ada apa, El? Kenapa radarnya tiba-tiba berbunyi?' },
  { type: 'dialogue', bg: '/assets/bg-kabin-radar1.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: 'Radar kita mendeteksi ada ranjau yang tersebar. Tapi, kita belum tahu di kedalaman seberapa ranjau itu berada. Kita harus memanfaatkan radar sudut istimewa. Radar ini berbentuk grafik sin θ dan grafik cos θ. Kita harus memasukkan sudutnya secara manual supaya kita bisa mengetahui kedalaman pasti ranjau itu berada.' },
  
  { type: 'simulation', bg: '/assets/bg-kabin-hologram1.jpg' },
  
  { type: 'dialogue', bg: '/assets/bg-kabin-radar.jpg', char: '/assets/mikael-terbang.png', speaker: 'MIKAEL', tail: 'left', text: 'Fiuh, untung kita berhasil mendeteksi setiap ranjau yang tersebar di berbagai kedalaman. Tapi, kenapa ya kok radar kita baru bisa mendeteksinya secara manual dengan menyesuaikan sudutnya?' },
  { type: 'dialogue', bg: '/assets/bg-kabin-radar.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: 'Itu karena radar kita menggunakan grafik fungsi trigonometri untuk mendeteksi di kedalaman tertentu. Grafik itu akan berubah menyesuaikan sudut yang kita masukkan.' },
  { type: 'dialogue', bg: '/assets/bg-kabin-radar.jpg', char: '/assets/mikael-terbang.png', speaker: 'MIKAEL', tail: 'left', text: 'Tapi kenapa mereka hanya meletakkan ranjau itu di kedalaman yang sesuai dengan sudut tertentu? Ada apa dengan sudut-sudut tersebut?' },
  { type: 'dialogue', bg: '/assets/bg-kabin-radar.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: `Sudut-sudut tersebut adalah Sudut Istimewa. Kenapa disebut begitu? Soalnya nilai sin θ dan cos θ dari sudut-sudut tersebut bukan angka desimal acak seperti sudut-sudut lainnya. Misalnya, nilai sin 30° adalah ${HALF_FRACTION_TOKEN}. Berbeda dengan nilai sin 25° yang nilainya ≈ 0,42261...` },
  { type: 'dialogue', bg: '/assets/bg-kabin-radar.jpg', char: '/assets/mikael-terbang.png', speaker: 'MIKAEL', tail: 'left', text: 'Ohh, begitu. Emang, dari mana nilai sin dan cos dari sudut istimewa tersebut?' },
  { type: 'dialogue', bg: '/assets/bg-kabin-radar.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: 'Coba lihat layar hologram ini, Kel. Misalnya kita punya sebuah segitiga siku-siku sama kaki dengan salah satu sudutnya 45° dan panjang dua sisi siku-sikunya masing-masing 1. Dengan Teorema Pythagoras, kita bisa mencari panjang sisi miringnya terlebih dahulu, lalu menentukan nilai sin(45°) dan cos(45°). Ayo lengkapi perhitungannya!' },
  
  { type: 'materi', bg: '/assets/bg-kabin-hologram1.jpg', materiType: 'segitiga45' },

  { type: 'dialogue', bg: '/assets/bg-kabin-hologram.jpg', char: '/assets/mikael-terbang.png', speaker: 'MIKAEL', tail: 'left', text: 'Mantap! Sekarang nilai untuk sudut 45° sudah ketemu. Lalu, dari mana kita mendapatkan nilai sudut istimewa 30° dan 60°, El?' },
  { type: 'dialogue', bg: '/assets/bg-kabin-hologram.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: 'Untuk sudut 30° dan 60°, kita mulai dari sebuah segitiga sama sisi yang panjang setiap sisinya 2, lalu kita bagi dua tepat di tengah sehingga terbentuk dua segitiga siku-siku dengan alas masing-masing 1. Coba perhatikan hologram ini, Kel! Menggunakan Teorema Pythagoras, berapakah panjang sisi tegaknya?' },
  
  { type: 'materi', bg: '/assets/bg-kabin-hologram1.jpg', materiType: 'segitiga3060_split' },

  { type: 'dialogue', bg: '/assets/bg-kabin-hologram.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: `Tepat sekali! Panjang sisi tegaknya adalah ${SQRT_3_TOKEN}. Sekarang perhatikan salah satu segitiga siku-siku hasil pembagian tadi yang memiliki sudut 30° dan 60°. Ayo lengkapi perbandingan nilai sin(60°), cos(30°), dan cos(60°) pada layar hologram ini!` },

  { type: 'materi', bg: '/assets/bg-kabin-hologram1.jpg', materiType: 'segitiga3060_values' },

  { type: 'dialogue', bg: '/assets/bg-kabin-hologram1.jpg', char: '/assets/mikael-terbang.png', speaker: 'MIKAEL', tail: 'left', text: 'Lihat layar hologramku, El! Apakah rangkuman nilai-nilai sudut istimewa itu seperti ini?' },
  { type: 'materi', bg: '/assets/bg-kabin-hologram1.jpg', materiType: 'tabel' },
  { type: 'dialogue', bg: '/assets/bg-kabin-hologram2.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: 'Bagus, Kel! Ada cara yang lebih cepat untuk mengingat polanya. Lihat layar hologram ini!' },
  { type: 'materi', bg: '/assets/bg-kabin-hologram1.jpg', materiType: 'cheatcode' },
  { type: 'dialogue', bg: '/assets/bg-kabin-hologram3.jpg', char: '/assets/mikael-terbang.png', speaker: 'MIKAEL', tail: 'left', text: 'Oh, aku paham! Dengan pola ini, kita bisa mencari nilai sin θ dan cos θ dengan lebih mudah. Lalu, bagaimana cara mencari nilai tan θ?' },
  { type: 'dialogue', bg: '/assets/bg-kabin-hologram4.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: `Nah, kalo nilai tan, mudah aja. Karena nilai tan didapatkan dari ${SIN_OVER_COS_TOKEN}, kita bisa langsung membagi n milik sin dengan n milik cos, jadi tan θ = ${TAN_N_FORMULA_TOKEN} (dengan syarat cos θ ≠ 0).` },
  { type: 'dialogue', bg: '/assets/bg-kabin-hologram5.jpg', char: '/assets/mikael-terbang.png', speaker: 'MIKAEL', tail: 'left', text: 'Tabel tadi memuat sudut dari 0° sampai 90°. Bagaimana menentukan nilai fungsi trigonometri untuk sudut yang sisi akhirnya berada di kuadran lain?' },
  { type: 'dialogue', bg: '/assets/bg-kabin-hologram5.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: 'Bidang koordinat dibagi oleh sumbu x dan sumbu y menjadi empat kuadran. Sudut standar diukur dari sumbu x positif berlawanan arah jarum jam. Sudut acuan α adalah sudut lancip antara sisi akhir sudut dan sumbu x. Besar sudut acuan dan tanda fungsi trigonometri bergantung pada kuadrannya. Mari lihat diagramnya!' },
  { type: 'materi', bg: '/assets/bg-kabin-hologram1.jpg', materiType: 'kuadran' },
  { type: 'dialogue', bg: '/assets/bg-kabin-hologram6.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: `Contohnya, 150° berada di Kuadran II dan sudut acuannya 180° − 150° = 30°. Sinus bernilai positif di Kuadran II, sehingga sin 150° = sin 30° = ${HALF_FRACTION_TOKEN}.` },
  { type: 'dialogue', bg: '/assets/bg-kabin-hologram7.jpg', char: '/assets/mikael-terbang.png', speaker: 'MIKAEL', tail: 'left', text: 'Oh, sekarang aku paham. Terima kasih, El, sudah menjelaskannya kepadaku.' },
  { type: 'dialogue', bg: '/assets/bg-kabin-hologram7.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: 'Sama-sama, Kel. Ayo sekarang kita fokus lagi ke misi. Kilang Ultra Oceanic-X udah dekat. Kita harus mempersiapkan diri untuk menghadapi apapun di sana.' },
  { type: 'dialogue', bg: '/assets/bg-kabin-hologram7.jpg', char: '/assets/mikael-terbang.png', speaker: 'MIKAEL', tail: 'left', text: 'Baik, El. Ayo bersiap!' }
];

const CHEATCODE_ANGLES = [
  { deg: '0°', sinN: 0, cosN: 4 },
  { deg: '30°', sinN: 1, cosN: 3 },
  { deg: '45°', sinN: 2, cosN: 2 },
  { deg: '60°', sinN: 3, cosN: 1 },
  { deg: '90°', sinN: 4, cosN: 0 },
];

const renderExactFromN = (n: number): React.ReactNode => {
  if (n === 0) return '0';
  if (n === 1) return <MathFraction top="1" bottom="2" lineClassName="border-current" />;
  if (n === 2) return <MathFraction top={<MathSqrt>2</MathSqrt>} bottom="2" lineClassName="border-current" />;
  if (n === 3) return <MathFraction top={<MathSqrt>3</MathSqrt>} bottom="2" lineClassName="border-current" />;
  return '1';
};

const measureCanvasMathTextWidth = (ctx: CanvasRenderingContext2D, text: string): number => {
  const parts = text.split(HALF_FRACTION_TOKEN);
  const fontSize = Number(ctx.font.match(/(\d+(?:\.\d+)?)px/)?.[1] ?? 12);
  let width = 0;
  parts.forEach((part, index) => {
    width += ctx.measureText(part).width;
    if (index < parts.length - 1) {
      const fractionWidth = Math.max(ctx.measureText('1').width, ctx.measureText('2').width) + 4;
      width += fractionWidth + fontSize * 0.15;
    }
  });
  return width;
};

const drawCanvasMathText = (ctx: CanvasRenderingContext2D, text: string, x: number, y: number) => {
  const parts = text.split(HALF_FRACTION_TOKEN);
  const fontSize = Number(ctx.font.match(/(\d+(?:\.\d+)?)px/)?.[1] ?? 12);
  let cursorX = x;

  parts.forEach((part, index) => {
    ctx.fillText(part, cursorX, y);
    cursorX += ctx.measureText(part).width;

    if (index < parts.length - 1) {
      const fractionWidth = Math.max(ctx.measureText('1').width, ctx.measureText('2').width) + 4;
      const centerX = cursorX + fractionWidth / 2;
      const textColor = typeof ctx.fillStyle === 'string' ? ctx.fillStyle : '#FFFFFF';
      ctx.fillText('1', centerX - ctx.measureText('1').width / 2, y - fontSize * 0.42);
      ctx.beginPath();
      ctx.moveTo(cursorX + 1, y - fontSize * 0.12);
      ctx.lineTo(cursorX + fractionWidth - 1, y - fontSize * 0.12);
      ctx.strokeStyle = textColor;
      ctx.lineWidth = 1.3;
      ctx.stroke();
      ctx.fillText('2', centerX - ctx.measureText('2').width / 2, y + fontSize * 0.68);
      cursorX += fractionWidth + fontSize * 0.15;
    }
  });
};

const formatTrigValue = (mode: 'SIN' | 'COS', degree: number): string => {
  const radians = (degree * Math.PI) / 180;
  const value = mode === 'SIN' ? Math.sin(radians) : Math.cos(radians);
  const absoluteValue = Math.abs(value);
  const sign = value < 0 ? '−' : '';

  if (absoluteValue < 1e-10) return '0';
  if (Math.abs(absoluteValue - 0.5) < 1e-10) return `${sign}${HALF_FRACTION_TOKEN}`;
  if (Math.abs(absoluteValue - 1) < 1e-10) return `${sign}1`;

  return `≈ ${sign}${absoluteValue.toFixed(3).replace('.', ',')}`;
};

const initialSegitiga45Answers: Segitiga45Fields = {
  miring: '',
  sinDen1: '',
  sinDen2: '',
  sinRatNum: '',
  sinRatDen: '',
  sinFinalNum: '',
  sinFinalDen: '',
  cosDen1: '',
  cosDen2: '',
  cosRatNum: '',
  cosRatDen: '',
  cosFinalNum: '',
  cosFinalDen: '',
};

const initialSegitiga3060Answers: Segitiga3060Fields = {
  sin60Num1: '',
  sin60FracNum: '',
  sin60FracDen: '',
  sin60CoefRad: '',
  cos30Num1: '',
  cos30Den1: '',
  cos30FracNum: '',
  cos30FracDen: '',
  cos30CoefRad: '',
  cos60Num: '',
  cos60Den: '',
};


// ============================================================================
// DATA ADEGAN & KOMPONEN UTAMA SEKTOR 2: KODE IDENTITAS (/story/2)
// ============================================================================

type Sector2ModuleId =
  | 'ar-book-tan'
  | 'ar-book-cot'
  | 'ar-book-pythagoras'
  | 'simulator-sinyal-sirkuit';

type Sector2Scene = {
  type: 'dialogue' | 'module' | 'image';
  bg: string;
  char?: string;
  speaker?: string;
  tail?: 'left' | 'right';
  text?: string;
  moduleId?: Sector2ModuleId;
  moduleTitle?: string;
  moduleCode?: string;
  moduleHint?: string;
};

const sektor2Sequence: Sector2Scene[] = [
  // Halaman 1 - Tampak jauh kompleks luar kilang minyak Ultra Oceanic-X
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-kilang-luar.jpg',
    char: '/assets/mikael-terbang.png',
    speaker: 'MIKAEL',
    tail: 'left',
    text: 'Kita sampai, El. Sistem pertahanan luarnya sepi, tapi aku yakin ada sistem pertahanan lain yang lebih kuat dari pusat kilang.',
  },
  // Halaman 2 - Tampak depan bangunan pusat kendali energi DEEP-X1
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-bangunan-utama.jpg',
    char: '/assets/kaela-terbang.png',
    speaker: 'KAELA',
    tail: 'right',
    text: 'Benar, Kel. Pusat kilang ada di bangunan di depan kita. Para teroris pasti berada di sana. Di sanalah mereka bisa mengontrol semua energi yang dihasilkan oleh kilang minyak raksasa ini.',
  },
  // Halaman 3 - Pintu gerbang terkunci (AKSES DITOLAK: MASUKKAN KODE IDENTITAS TRIGONOMETRI)
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-pintu-terkunci-1.jpg',
    char: '/assets/mikael-terbang.png',
    speaker: 'MIKAEL',
    tail: 'left',
    text: 'Waduh, terkunci! El, kita harus paham tentang identitas trigonometri. Apakah kamu paham? Terus, apa kamu tahu maksud dari kode-kode baru ini?',
  },
  // Halaman 4 - Panel keamanan tingkat lanjut (PERINGATAN: GAGAL MEMPROSES DATA)
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-pintu-terkunci-2.jpg',
    char: '/assets/kaela-terbang.png',
    speaker: 'KAELA',
    tail: 'right',
    text: 'Ini kode tingkat lanjut milik Ultra Oceanic-X. Kita harus mencari petunjuk untuk memecahkannya.',
  },
  // Halaman 5 - Tampak luar bangunan tua Gudang Arsip & Logistik Sektor B
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-gudang-luar.jpg',
    char: '/assets/mikael-terbang.png',
    speaker: 'MIKAEL',
    tail: 'left',
    text: 'Lihat itu, El. Sepertinya itu gudang lama. Kita bisa mencari informasi di sana.',
  },
  // Halaman 6 - Area pintu masuk bagian dalam gudang menuju meja kerja di sudut ruangan
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-gudang-pintu-masuk.jpg',
    char: '/assets/mikael-terbang.png',
    speaker: 'MIKAEL',
    tail: 'left',
    text: 'Tidak ada kunci digital di pintu ini. Aku buka sekarang. Siaga, El!',
  },
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-gudang-pintu-masuk.jpg',
    char: '/assets/kaela-terbang.png',
    speaker: 'KAELA',
    tail: 'right',
    text: 'Aman, tidak ada penjaga di dalam. Coba periksa area meja kerja di sudut ruangan itu, Kel!',
  },
  // Halaman 7 - Meja kerja dengan buku catatan terbuka dan pulpen bertutup terbuka
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-meja-buku.jpg',
    char: '/assets/mikael-terbang.png',
    speaker: 'MIKAEL',
    tail: 'left',
    text: 'El, lihat ini! Bukankah itu sebuah buku? Bagaimana bisa benda ini ada di tempat secanggih ini? Dan sepertinya, buku itu baru saja ditulisi sesuatu, karena tutup pulpennya terbuka.',
  },
  // Halaman 8 - Meja kerja dengan buku catatan terbuka (sama seperti Hal. 7)
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-meja-buku.jpg',
    char: '/assets/kaela-terbang.png',
    speaker: 'KAELA',
    tail: 'right',
    text: 'Bisa jadi, di buku inilah misteri sandi itu tersimpan. Ayo kita buka buku ini, Kel.',
  },
  // Tampilan gambar buku kuno tanpa dialog
  {
    type: 'image',
    bg: '/assets/bg-s2-buku-kuno.jpg',
  },
  // Halaman 9 - Lembaran buku kuno bertuliskan aksara kuno Profesor Sean
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-buku-kuno.jpg',
    char: '/assets/kaela-terbang.png',
    speaker: 'KAELA',
    tail: 'right',
    text: 'Aduh, ini tulisan apa ya? Aku sama sekali tidak tahu arti dari tulisan ini.',
  },
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-buku-kuno.jpg',
    char: '/assets/mikael-terbang.png',
    speaker: 'MIKAEL',
    tail: 'left',
    text: 'Wah, aku tahu tulisan ini, El. Orang tuaku punya banyak buku dengan huruf seperti ini. Ini adalah huruf kuno yang digunakan oleh bangsa kita dulu. Sekarang sudah punah sih karena digantikan oleh teknologi.',
  },
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-buku-kuno.jpg',
    char: '/assets/kaela-terbang.png',
    speaker: 'KAELA',
    tail: 'right',
    text: 'Sayang sekali, ya. Harusnya teknologi bisa membantu melestarikan budaya, bukan malah menghilangkannya. Emang, apa tulisannya, Kel?',
  },
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-buku-kuno.jpg',
    char: '/assets/mikael-terbang.png',
    speaker: 'MIKAEL',
    tail: 'left',
    text: '“Aku adalah Profesor Sean, kepala kilang ini. Aku menulis menggunakan aksara kuno, berharap para teroris tidak bisa membacanya. Mereka telah mengganti kode masuk menggunakan identitas trigonometri. Bagi siapa pun yang bisa membaca tulisan ini, selain para teroris, pahami apa yang saya tuliskan di bawah ini supaya kalian bisa membuka pintu masuk bangunan utama.”',
  },
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-buku-kuno.jpg',
    char: '/assets/kaela-terbang.png',
    speaker: 'KAELA',
    tail: 'right',
    text: 'Ini adalah kunci jawaban kita, El. Ayo segera kita pelajari. Kita harus bisa segera membuka pintu bangunan utama.',
  },
  // Halaman 10 - Lembaran buku kuno: Penurunan Identitas Kebalikan (Kosekan)
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-buku-kuno.jpg',
    char: '/assets/mikael-terbang.png',
    speaker: 'MIKAEL',
    tail: 'left',
    text: `Yang pertama adalah Identitas Kebalikan. Di sini, kita akan mengenal sekan, kosekan, dan kotangen. Kosekan adalah kebalikan dari sin θ. Karena rumus sin θ = ${DEPAN_OVER_MIRING_TOKEN}, maka rumus csc θ = ${MIRING_OVER_DEPAN_TOKEN}, sehingga diperoleh csc θ = ${ONE_OVER_SIN_TOKEN} dan sin θ = ${ONE_OVER_CSC_TOKEN}.`,
  },
  // Halaman 11 - Lembaran buku kuno: Penurunan Identitas Kebalikan (Sekan & Kotangen)
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-buku-kuno.jpg',
    char: '/assets/mikael-terbang.png',
    speaker: 'MIKAEL',
    tail: 'left',
    text: `Lalu, sekan adalah kebalikan dari cos θ. Karena rumus cos θ = ${SAMPING_OVER_MIRING_TOKEN}, maka rumus sec θ = ${MIRING_OVER_SAMPING_TOKEN}, sehingga rumus akhirnya adalah sec θ = ${ONE_OVER_COS_TOKEN}. Dan terakhir, kotangen adalah kebalikan dari tan θ: karena tan θ = ${DEPAN_OVER_SAMPING_TOKEN}, maka cot θ = ${SAMPING_OVER_DEPAN_TOKEN}, sehingga rumus akhirnya adalah cot θ = ${ONE_OVER_TAN_TOKEN}.`,
  },
  // Halaman 12 - Interior ruang arsip saat membahas alat penerjemah aksara kuno
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-gudang-dalam.jpg',
    char: '/assets/kaela-terbang.png',
    speaker: 'KAELA',
    tail: 'right',
    text: 'Ohh, aku paham bentuk identitas kebalikan ini. Terima kasih, Kel.',
  },
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-gudang-dalam.jpg',
    char: '/assets/mikael-terbang.png',
    speaker: 'MIKAEL',
    tail: 'left',
    text: 'Masih ada lagi, El. Yang berikutnya namanya Identitas Perbandingan. Identitas ini digunakan untuk mengubah bentuk tan dan kotangen menjadi bentuk sinus dan kosinus. Buku ini menyebutkan asal usul rumus itu, tapi kita membutuhkan alat khusus untuk membaca huruf kuno ini.',
  },
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-gudang-dalam.jpg',
    char: '/assets/kaela-terbang.png',
    speaker: 'KAELA',
    tail: 'right',
    text: 'Waduh, apakah kamu punya, Kel? Aku nggak punya alat kayak gitu.',
  },
  // Halaman 13 - Interior ruang arsip (sama seperti Hal. 12)
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-gudang-dalam.jpg',
    char: '/assets/mikael-terbang.png',
    speaker: 'MIKAEL',
    tail: 'left',
    text: 'Tenang saja, aku punya. Keluargaku sangat menghargai budaya dan sering membuat alat untuk melestarikan budaya negeri ini. Karena itu aku masuk ke agensi ini supaya bisa diam-diam melestarikan budaya melalui teknologi buatanku sendiri.',
  },
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-gudang-dalam.jpg',
    char: '/assets/kaela-terbang.png',
    speaker: 'KAELA',
    tail: 'right',
    text: 'Wah, kamu hebat, Kel. Aku akan mendukungmu untuk melestarikan budaya bangsa kita. Kalau begitu, ayo kita pecahkan kode ini dan selesaikan misi kita secepatnya.',
  },
  // Halaman 14 - Lembaran buku kuno: Identitas Perbandingan tan θ & cot θ + Modul Interaktif
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-buku-kuno.jpg',
    char: '/assets/mikael-terbang.png',
    speaker: 'MIKAEL',
    tail: 'left',
    text: `Nah, di buku ini dijelaskan kalau asal rumus tan θ = ${SIN_OVER_COS_TOKEN} itu menggunakan aturan samping, depan, dan miring kayak sebelumnya. Karena tan θ = ${DEPAN_OVER_SAMPING_TOKEN}, maka kita bagi depan dan samping dengan miring. Ayo aktifkan AR Book Decoder untuk memindai penurunannya!`,
  },
  {
    type: 'module',
    bg: '/assets/bg-s2-buku-kuno.jpg',
    moduleId: 'ar-book-tan',
    moduleTitle: 'AR BOOK DECODER // IDENTITAS PERBANDINGAN (TAN θ)',
    moduleCode: 'AR-DEC-01',
    moduleHint: 'Klik [ ÷ MIRING ] lalu ketuk tiap pecahan untuk menerjemahkannya menjadi sin(θ) dan cos(θ).',
  },
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-buku-kuno.jpg',
    char: '/assets/mikael-terbang.png',
    speaker: 'MIKAEL',
    tail: 'left',
    text: `Menggunakan logika yang sama, kita juga bisa mengubah kotangen menjadi bentuk seperti itu, El. Karena kita tadi udah tahu kalo rumus cot θ = ${ONE_OVER_TAN_TOKEN}, maka kita ganti tan-nya menjadi rumus baru tadi. Ayo pindai halaman kotangen ini!`,
  },
  {
    type: 'module',
    bg: '/assets/bg-s2-buku-kuno.jpg',
    moduleId: 'ar-book-cot',
    moduleTitle: 'AR BOOK DECODER // IDENTITAS KOTANGEN (COT θ)',
    moduleCode: 'AR-DEC-02',
    moduleHint: 'Ketuk penyebut tan(θ) untuk mensubstitusinya, lalu ubah pembagian pecahan menjadi perkalian.',
  },
  // Halaman 15 - Lembaran berikutnya pada buku dengan ilustrasi lingkaran & teks terjemahan Identitas Pythagoras
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-buku-lingkaran-intro.jpg',
    char: '/assets/kaela-terbang.png',
    speaker: 'KAELA',
    tail: 'right',
    text: 'Kel, lihat ini. Ada gambar lingkaran di lembar berikutnya pada buku ini. Apakah kamu bisa mengetahui apa arti tulisan ini?',
  },
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-buku-lingkaran-intro.jpg',
    char: '/assets/mikael-terbang.png',
    speaker: 'MIKAEL',
    tail: 'left',
    text: 'Hmm, ini sepertinya membahas tentang rumus Identitas Pythagoras. Sebentar, El, aku cek di alatku dulu buat memastikan arti dari tulisan ini. Nah, bener dugaanku! Halaman ini membahas tentang Identitas Pythagoras di Trigonometri.',
  },
  // Tampilan gambar halaman buku lingkaran satuan & identitas trigonometri tanpa dialog
  {
    type: 'image',
    bg: '/assets/buku-s2-lingkaran-satuan.jpg',
  },
  // Halaman 16 - Tampilan halaman buku Lingkaran Satuan
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-buku-lingkaran-intro.jpg',
    char: '/assets/kaela-terbang.png',
    speaker: 'KAELA',
    tail: 'right',
    text: 'Ohh, itu aku tahu. Kita bisa pakai segitiga di dalam lingkaran ini kan? Kita punya lingkaran yang jari-jarinya 1, lalu kita gambar segitiga siku-siku di dalamnya persis kayak di buku ini.',
  },
  // Halaman 17 - Pembuktian Pythagoras: Sisi miring & sisi alas (cos θ)
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-pembuktian-pythagoras.jpg',
    char: '/assets/mikael-terbang.png',
    speaker: 'MIKAEL',
    tail: 'left',
    text: `Panjang sisi miring segitiganya itu 1. Lalu alas segitiga letaknya berada di samping sudut θ, jadi dia sisi sampingnya. Pakai aturan cos θ = ${SAMPING_OVER_MIRING_TOKEN}, karena sisi miringnya 1, berarti sisi samping nilainya cos θ!`,
  },
  // Halaman 18 - Pembuktian Pythagoras: Sisi tegak (sin θ)
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-pembuktian-pythagoras.jpg',
    char: '/assets/mikael-terbang.png',
    speaker: 'MIKAEL',
    tail: 'left',
    text: `Sisi tegak adalah sisi depan dari sudut θ. Aturan yang memuat sisi depan dan sisi miring adalah sin θ = ${DEPAN_OVER_MIRING_TOKEN}. Karena sisi miring bernilai 1, berarti sisi depan nilainya sin θ!`,
  },
  // Halaman 19 - Pembuktian Pythagoras: sin²θ + cos²θ = 1 & penurunan bentuk lain
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-pembuktian-pythagoras.jpg',
    char: '/assets/mikael-terbang.png',
    speaker: 'MIKAEL',
    tail: 'left',
    text: 'Jika kita gabungkan dengan Teorema Pythagoras a² + b² = c², maka bentuk Identitas Pythagoras paling dasar adalah sin²θ + cos²θ = 1!',
  },
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-pembuktian-pythagoras.jpg',
    char: '/assets/kaela-terbang.png',
    speaker: 'KAELA',
    tail: 'right',
    text: 'Nah, dari bentuk dasar itu, kita bisa membaginya dengan cos²θ atau sin²θ untuk menghasilkan bentuk lain dari Identitas Pythagoras. Ayo kita pindai dengan alatmu, Kel!',
  },
  {
    type: 'module',
    bg: '/assets/bg-s2-pembuktian-pythagoras.jpg',
    moduleId: 'ar-book-pythagoras',
    moduleTitle: 'AR BOOK DECODER // IDENTITAS PYTHAGORAS TURUNAN',
    moduleCode: 'AR-DEC-03',
    moduleHint: 'Pilih operasi [ ÷ cos²θ ] dan [ ÷ sin²θ ], lalu sederhanakan ketiga suku pecahannya.',
  },
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-pembuktian-pythagoras.jpg',
    char: '/assets/mikael-terbang.png',
    speaker: 'MIKAEL',
    tail: 'left',
    text: 'Wah, kita sudah memahami semua tentang Identitas Trigonometri. Dengan begini, kita siap membuka pintu bangunan utama. Apa kamu siap, El?',
  },
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-pembuktian-pythagoras.jpg',
    char: '/assets/kaela-terbang.png',
    speaker: 'KAELA',
    tail: 'right',
    text: 'Tentu saja siap. Ayo kita selamatkan kilang ini dari ancaman teroris.',
  },
  // Halaman 20 - Gerbang utama dengan indikator 3 lapisan keamanan sebelum masuk ke simulator
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-pintu-lapis-tiga.jpg',
    char: '/assets/mikael-terbang.png',
    speaker: 'MIKAEL',
    tail: 'left',
    text: 'Menurut buku tadi, ada 3 lapisan keamanan di pintu ini. Di lapis pertama dan kedua, kita harus mencari persamaan yang hasil akhirnya tetap di angka 1, sedangkan di lapis ketiga, kita harus mencari persamaan yang nilainya selalu sama atau ekuivalen!',
  },
  // Halaman 21–23 - Kanvas Interaktif Simulator Sinyal Sirkuit (3 Pintu) di atas latar hologram HUD
  {
    type: 'module',
    bg: '/assets/bg-s2-pintu-lapis-tiga.jpg',
    moduleId: 'simulator-sinyal-sirkuit',
    moduleTitle: 'SIMULATOR SINYAL SIRKUIT // 3 LAPISAN KEAMANAN GERBANG',
    moduleCode: 'CIRCUIT-LOCK-03',
    moduleHint: 'Pasang chip identitas pada Pintu 1, Pintu 2, dan Pintu 3 lalu jalankan Uji Sapuan Otomatis (0°–360°).',
  },
  // Halaman 24 - Pintu gerbang baja utama kilang yang sudah terbuka lebar
  {
    type: 'dialogue',
    bg: '/assets/bg-s2-pintu-terbuka.jpg',
    char: '/assets/kaela-terbang.png',
    speaker: 'KAELA',
    tail: 'right',
    text: 'Fiuh, syukurlah kita berhasil. Kita harus segera masuk. Hati-hati, Kel, kita tidak tahu ada apa di dalam sana.',
  },
];

// ============================================================================
// MODUL 1 NATIVE REACT: AR BOOK DECODER — IDENTITAS PERBANDINGAN tan(θ)
// ============================================================================

const ArBookTanModule: React.FC<{
  onComplete: () => void;
  onContinue?: () => void;
  initialCompleted?: boolean;
}> = ({ onComplete, onContinue, initialCompleted = false }) => {
  const [stage, setStage] = useState<1 | 2 | 3>(initialCompleted ? 3 : 1);
  const [topDone, setTopDone] = useState(initialCompleted);
  const [bottomDone, setBottomDone] = useState(initialCompleted);
  const [selectedPart, setSelectedPart] = useState<'TOP' | 'BOTTOM' | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showRef, setShowRef] = useState(false);

  const handleApplyMiring = () => {
    playSfx('holo-open');
    setStage(2);
    setSelectedPart('TOP');
    setErrorMsg(null);
  };

  const handleTranslateChoice = (choice: 'SIN' | 'COS') => {
    if (!selectedPart) return;
    const isCorrect =
      (selectedPart === 'TOP' && choice === 'SIN') ||
      (selectedPart === 'BOTTOM' && choice === 'COS');

    if (!isCorrect) {
      playSfx('quiz-wrong');
      setErrorMsg(
        selectedPart === 'TOP'
          ? 'Belum tepat! Depan / Miring adalah definisi sin(θ), bukan cos(θ).'
          : 'Belum tepat! Samping / Miring adalah definisi cos(θ), bukan sin(θ).'
      );
      return;
    }

    playSfx('ui-click');
    setErrorMsg(null);
    const nextTop = selectedPart === 'TOP' ? true : topDone;
    const nextBottom = selectedPart === 'BOTTOM' ? true : bottomDone;
    setTopDone(nextTop);
    setBottomDone(nextBottom);

    if (!nextTop) {
      setSelectedPart('TOP');
    } else if (!nextBottom) {
      setSelectedPart('BOTTOM');
    } else {
      setSelectedPart(null);
      setStage(3);
      playSfx('quiz-success');
      onComplete();
    }
  };

  const handleReset = () => {
    playSfx('ui-click');
    setStage(1);
    setTopDone(false);
    setBottomDone(false);
    setSelectedPart(null);
    setErrorMsg(null);
  };

  return (
    <div className="w-full h-full flex flex-col justify-between p-3 sm:p-5 overflow-y-auto bg-[#070E1C]/85 relative">
      {/* Header Status & Tombol Referensi */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#48DFFF]/25">
        <div className="flex items-center gap-2 font-tech text-[11px] sm:text-xs">
          <span
            className={`px-2 py-1 border ${
              stage === 1
                ? 'border-[#48DFFF] bg-[#48DFFF]/20 text-[#FFFFFF]'
                : 'border-emerald-400/60 bg-emerald-500/20 text-emerald-200'
            }`}
          >
            1. BAGI MIRING
          </span>
          <span
            className={`px-2 py-1 border ${
              stage === 2
                ? 'border-[#48DFFF] bg-[#48DFFF]/20 text-[#FFFFFF]'
                : stage === 3
                  ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-200'
                  : 'border-[#48DFFF]/30 bg-[#0B1426] text-[#CBD5E1]'
            }`}
          >
            2. KONVERSI SIN/COS
          </span>
          <span
            className={`px-2 py-1 border ${
              stage === 3
                ? 'border-emerald-400 bg-emerald-500/25 text-emerald-200'
                : 'border-[#48DFFF]/30 bg-[#0B1426] text-[#CBD5E1]'
            }`}
          >
            3. TERBUKA
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowRef((v) => !v)}
            className="space-btn px-2.5 py-1 bg-[#111D32] border border-[#48DFFF]/50 text-[#7DD3FC] font-tech text-[11px] cursor-pointer hover:bg-[#48DFFF] hover:text-[#070E1C]"
          >
            {showRef ? 'TUTUP MEMORI' : 'MEMORI SEGITIGA'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="space-btn px-2.5 py-1 bg-[#111D32] border border-[#48DFFF]/40 text-[#E2E8F0] font-tech text-[11px] cursor-pointer hover:border-white hover:text-white"
          >
            ↺ ULANG
          </button>
        </div>
      </div>

      {/* Popover Memori Segitiga Siku-Siku */}
      {showRef && (
        <div className="relative z-10 my-2 p-3 bg-[#09152B] border border-[#48DFFF]/60 holo-card flex flex-wrap items-center justify-around gap-3 text-xs font-body">
          <span className="text-[#48DFFF] font-bold">
            sin(θ) = <MathFraction top="Depan" bottom="Miring" lineClassName="border-current" />
          </span>
          <span className="text-[#F5D0FE] font-bold">
            cos(θ) = <MathFraction top="Samping" bottom="Miring" lineClassName="border-current" />
          </span>
          <span className="text-amber-300 font-bold">
            tan(θ) = <MathFraction top="Depan" bottom="Samping" lineClassName="border-current" />
          </span>
        </div>
      )}

      {/* Kanvas Hologram Kitab Kuno */}
      <div className="relative z-10 my-auto py-4 flex flex-col items-center justify-center">
        <div
          className={`w-full max-w-xl p-5 sm:p-7 holo-card border-2 transition-all relative overflow-hidden ${
            stage === 3
              ? 'bg-emerald-950/45 border-emerald-400 shadow-[0_0_32px_rgba(16,185,129,0.3)]'
              : 'bg-[#091326]/95 border-[#48DFFF]/60 shadow-[0_0_30px_rgba(72,223,255,0.22)]'
          }`}
        >
          <HoloPanelFX accent={stage === 3 ? 'emerald' : 'magenta'} />
          <HudCorners color={stage === 3 ? 'emerald' : 'magenta'} size="md" />
          <div className="relative z-10 flex items-center justify-between text-[10px] font-tech text-[#BAE6FD] border-b border-[#48DFFF]/25 pb-2 mb-5">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#48DFFF] animate-pulse" />
              KITAB PROFESOR SEAN // BAB PERBANDINGAN
            </span>
            <span className={stage === 3 ? 'text-emerald-300 font-bold' : 'text-amber-200 font-bold'}>
              {stage === 3 ? 'SANDI TERBUKA ✓' : 'PROYEKSI AR AKTIF'}
            </span>
          </div>

          {/* Tahap 1: tan(θ) = Depan / Samping */}
          {stage === 1 && (
            <div className="relative z-10 flex flex-col items-center gap-5">
              <div className="flex items-center justify-center gap-4 text-2xl sm:text-3xl font-heading font-bold">
                <span className="text-amber-200">tan(θ)</span>
                <span className="text-[#F1F5F9]">=</span>
                <div className="inline-flex flex-col items-center px-5 py-2.5 bg-[#060C18] border border-dashed border-amber-300/80 text-lg sm:text-xl">
                  <span className="text-[#48DFFF]">Depan</span>
                  <span className="w-full h-[2px] bg-white/85 my-1.5" />
                  <span className="text-[#F5D0FE]">Samping</span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleApplyMiring}
                className="space-btn px-6 py-2.5 bg-[#48DFFF] hover:bg-white text-[#070E1C] font-heading font-bold text-xs sm:text-sm tracking-wider cursor-pointer shadow-[0_0_20px_rgba(72,223,255,0.45)]"
              >
                ⚡ SISIPKAN PEMBAGI [ ÷ MIRING ]
              </button>
            </div>
          )}

          {/* Tahap 2: Konversi Depan/Miring & Samping/Miring */}
          {stage === 2 && (
            <div className="relative z-10 flex flex-col items-center gap-4">
              <div className="flex items-center justify-center gap-4 text-2xl sm:text-3xl font-heading font-bold">
                <span className="text-amber-200">tan(θ)</span>
                <span className="text-[#F1F5F9]">=</span>
                <div className="inline-flex flex-col items-center gap-2">
                  {topDone ? (
                    <span className="px-5 py-1.5 bg-[#48DFFF]/20 border border-[#48DFFF] text-[#48DFFF] text-xl">
                      sin(θ)
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPart('TOP');
                        setErrorMsg(null);
                      }}
                      className={`px-5 py-1.5 border-2 text-sm sm:text-base font-body cursor-pointer transition-all ${
                        selectedPart === 'TOP'
                          ? 'border-amber-300 bg-amber-400/20 scale-105'
                          : 'border-[#48DFFF]/70 bg-[#060C18]'
                      }`}
                    >
                      <div className="text-[#48DFFF] font-bold">Depan</div>
                      <div className="w-full h-[1.5px] bg-[#48DFFF] my-0.5" />
                      <div className="text-amber-300 font-bold">Miring</div>
                    </button>
                  )}

                  <div className="w-36 h-[2.5px] bg-white rounded-full" />

                  {bottomDone ? (
                    <span className="px-5 py-1.5 bg-[#D946EF]/20 border border-[#D946EF] text-[#F5D0FE] text-xl">
                      cos(θ)
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPart('BOTTOM');
                        setErrorMsg(null);
                      }}
                      className={`px-5 py-1.5 border-2 text-sm sm:text-base font-body cursor-pointer transition-all ${
                        selectedPart === 'BOTTOM'
                          ? 'border-amber-300 bg-amber-400/20 scale-105'
                          : 'border-[#D946EF]/70 bg-[#060C18]'
                      }`}
                    >
                      <div className="text-[#F5D0FE] font-bold">Samping</div>
                      <div className="w-full h-[1.5px] bg-[#D946EF] my-0.5" />
                      <div className="text-amber-300 font-bold">Miring</div>
                    </button>
                  )}
                </div>
              </div>

              {selectedPart && (
                <div className="w-full pt-3 border-t border-white/10 flex flex-col items-center gap-2">
                  <span className="font-tech text-xs text-amber-300">
                    UBAH {selectedPart === 'TOP' ? 'DEPAN / MIRING' : 'SAMPING / MIRING'} MENJADI:
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleTranslateChoice('SIN')}
                      className="space-btn px-5 py-2 bg-[#0B1426] hover:bg-[#48DFFF] text-[#48DFFF] hover:text-[#070E1C] border border-[#48DFFF] font-heading font-bold text-sm cursor-pointer"
                    >
                      sin(θ)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleTranslateChoice('COS')}
                      className="space-btn px-5 py-2 bg-[#0B1426] hover:bg-[#D946EF] text-[#F5D0FE] hover:text-white border border-[#D946EF] font-heading font-bold text-sm cursor-pointer"
                    >
                      cos(θ)
                    </button>
                  </div>
                </div>
              )}

              {errorMsg && (
                <p className="text-xs font-body text-rose-300 bg-rose-950/70 border border-rose-500/60 px-3 py-1.5 text-center">
                  {errorMsg}
                </p>
              )}
            </div>
          )}

          {/* Tahap 3: Terverifikasi */}
          {stage === 3 && (
            <div className="relative z-10 flex flex-col items-center gap-3.5 text-center">
              <div className="flex items-center gap-4 text-2xl sm:text-3xl font-heading font-bold px-6 py-3 bg-emerald-500/15 border border-emerald-400/70">
                <span className="text-amber-200">tan(θ)</span>
                <span className="text-white">=</span>
                <div className="inline-flex flex-col items-center text-xl sm:text-2xl">
                  <span className="text-[#48DFFF]">sin(θ)</span>
                  <span className="w-full h-[2px] bg-emerald-300 my-1" />
                  <span className="text-[#F5D0FE]">cos(θ)</span>
                </div>
              </div>
              <p className="text-xs sm:text-sm font-body text-emerald-200">
                Identitas perbandingan berhasil didekripsi! Klik tombol <strong>LANJUTKAN CERITA</strong> untuk meneruskan.
              </p>
              {onContinue && (
                <button
                  type="button"
                  onClick={() => {
                    playSfx('ui-click');
                    onContinue();
                  }}
                  className="space-btn px-6 py-2.5 bg-emerald-400 hover:bg-white text-[#070E1C] font-heading font-bold text-xs sm:text-sm tracking-wider cursor-pointer shadow-[0_0_20px_rgba(52,211,153,0.45)] flex items-center gap-1.5"
                >
                  LANJUTKAN CERITA <ChevronRight className="w-4 h-4" />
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
// MODUL 2 NATIVE REACT: AR BOOK DECODER — IDENTITAS KOTANGEN cot(θ)
// ============================================================================

const ArBookCotModule: React.FC<{
  onComplete: () => void;
  onContinue?: () => void;
  initialCompleted?: boolean;
}> = ({ onComplete, onContinue, initialCompleted = false }) => {
  const [step, setStep] = useState<0 | 1 | 2 | 3>(initialCompleted ? 3 : 0);
  const [showChoices, setShowChoices] = useState(false);
  const [wrongChoice, setWrongChoice] = useState(false);

  const handleChooseTan = (isCorrect: boolean) => {
    if (!isCorrect) {
      playSfx('quiz-wrong');
      setWrongChoice(true);
      return;
    }
    playSfx('holo-open');
    setWrongChoice(false);
    setShowChoices(false);
    setStep(1);
  };

  const handleFlipMultiply = () => {
    playSfx('ui-click');
    setStep(2);
  };

  const handleSimplifyOne = () => {
    playSfx('quiz-success');
    setStep(3);
    onComplete();
  };

  const handleReset = () => {
    playSfx('ui-click');
    setStep(0);
    setShowChoices(false);
    setWrongChoice(false);
  };

  return (
    <div className="w-full h-full flex flex-col justify-between p-3 sm:p-5 overflow-y-auto bg-[#070E1C]/85 relative">
      <div className="relative z-10 flex items-center justify-between gap-2 pb-3 border-b border-[#48DFFF]/25">
        <span className="font-tech text-xs text-[#7DD3FC]">
          DERIVASI IDENTITAS KOTANGEN // LANGKAH {step + 1} DARI 4
        </span>
        <button
          type="button"
          onClick={handleReset}
          className="space-btn px-2.5 py-1 bg-[#111D32] border border-[#48DFFF]/40 text-[#E2E8F0] font-tech text-[11px] cursor-pointer hover:border-white hover:text-white"
        >
          ↺ ULANG
        </button>
      </div>

      <div className="relative z-10 my-auto py-4 flex flex-col items-center justify-center">
        <div
          className={`w-full max-w-xl p-5 sm:p-7 holo-card border-2 relative overflow-hidden transition-all ${
            step === 3
              ? 'bg-emerald-950/45 border-emerald-400 shadow-[0_0_32px_rgba(16,185,129,0.3)]'
              : 'bg-[#091326]/95 border-[#48DFFF]/60 shadow-[0_0_28px_rgba(72,223,255,0.2)]'
          }`}
        >
          <HoloPanelFX accent={step === 3 ? 'emerald' : 'cyan'} />
          <HudCorners color={step === 3 ? 'emerald' : 'cyan'} size="md" />
          <div className="relative z-10 flex items-center justify-between text-[10px] font-tech text-[#BAE6FD] border-b border-[#48DFFF]/25 pb-2 mb-5">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#48DFFF] animate-pulse" />
              AR BOOK DECODER // KOTANGEN
            </span>
            <span className={step === 3 ? 'text-emerald-300 font-bold' : 'text-amber-200 font-bold'}>
              {step === 3 ? 'TERKUNCI ✓' : 'PROYEKSI AR AKTIF'}
            </span>
          </div>

          {/* Langkah 0: cot(θ) = 1 / tan(θ) */}
          {step === 0 && (
            <div className="relative z-10 flex flex-col items-center gap-4">
              <div className="flex items-center justify-center gap-4 text-2xl sm:text-3xl font-heading font-bold">
                <span className="text-amber-200">cot(θ)</span>
                <span className="text-[#F1F5F9]">=</span>
                <div className="inline-flex flex-col items-center">
                  <span className="text-white px-4">1</span>
                  <span className="w-28 h-[2px] bg-[#48DFFF] my-1.5" />
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('ui-click');
                      setShowChoices((v) => !v);
                    }}
                    className="px-4 py-1 bg-[#48DFFF]/20 hover:bg-[#48DFFF]/35 border border-[#48DFFF] text-[#FFFFFF] text-xl cursor-pointer animate-pulse"
                  >
                    tan(θ)
                  </button>
                </div>
              </div>

              <p className="text-xs font-tech text-[#E2E8F0] text-center">
                KETUK PENYEBUT <span className="text-[#7DD3FC] font-bold">tan(θ)</span> UNTUK MENSUBSTITUSINYA
              </p>

              {showChoices && (
                <div className="w-full pt-3 border-t border-white/15 flex flex-col items-center gap-2.5">
                  <span className="text-xs font-tech text-amber-200">GANTI tan(θ) DENGAN:</span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleChooseTan(true)}
                      className="space-btn px-5 py-2 bg-[#0B1426] hover:bg-[#48DFFF]/20 border border-[#48DFFF] text-white font-body font-bold text-sm cursor-pointer"
                    >
                      <MathFraction top="sin(θ)" bottom="cos(θ)" lineClassName="border-current" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleChooseTan(false)}
                      className="space-btn px-5 py-2 bg-[#0B1426] hover:bg-rose-500/20 border border-[#48DFFF]/45 text-white font-body font-bold text-sm cursor-pointer"
                    >
                      <MathFraction top="cos(θ)" bottom="sin(θ)" lineClassName="border-current" />
                    </button>
                  </div>
                  {wrongChoice && (
                    <span className="text-xs font-body text-rose-200">
                      Belum tepat! Ingat hasil dekripsi sebelumnya: tan(θ) = sin(θ) / cos(θ).
                    </span>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Langkah 1: Pecahan Bertumpuk 1 / (sin(θ)/cos(θ)) */}
          {step === 1 && (
            <div className="relative z-10 flex flex-col items-center gap-5">
              <div className="flex items-center justify-center gap-4 text-2xl sm:text-3xl font-heading font-bold">
                <span className="text-amber-200">cot(θ)</span>
                <span className="text-[#F1F5F9]">=</span>
                <div className="inline-flex flex-col items-center">
                  <span className="text-white">1</span>
                  <span className="w-36 h-[2px] bg-[#48DFFF] my-2" />
                  <div className="px-4 py-1.5 bg-[#060C18] border border-[#48DFFF]/45 text-lg text-white">
                    <MathFraction top="sin(θ)" bottom="cos(θ)" lineClassName="border-[#48DFFF]" />
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleFlipMultiply}
                className="space-btn px-5 py-2 bg-[#48DFFF] hover:bg-white text-[#070E1C] font-heading font-bold text-xs sm:text-sm cursor-pointer"
              >
                UBAH PEMBAGIAN KE PERKALIAN (BALIK PECAHAN)
              </button>
            </div>
          )}

          {/* Langkah 2: 1 × (cos(θ)/sin(θ)) */}
          {step === 2 && (
            <div className="relative z-10 flex flex-col items-center gap-5">
              <div className="flex items-center justify-center gap-3 text-2xl sm:text-3xl font-heading font-bold">
                <span className="text-amber-200">cot(θ)</span>
                <span className="text-[#F1F5F9]">=</span>
                <span className="px-2.5 py-1 bg-amber-400/20 border border-amber-300 text-amber-200 text-xl">
                  1 ×
                </span>
                <div className="px-4 py-1.5 bg-[#060C18] border border-[#48DFFF]/50 text-xl text-white">
                  <MathFraction top="cos(θ)" bottom="sin(θ)" lineClassName="border-[#48DFFF]" />
                </div>
              </div>
              <button
                type="button"
                onClick={handleSimplifyOne}
                className="space-btn px-5 py-2 bg-amber-300 hover:bg-white text-[#070E1C] font-heading font-bold text-xs sm:text-sm cursor-pointer"
              >
                SEDERHANAKAN PERKALIAN 1 ×
              </button>
            </div>
          )}

          {/* Langkah 3: Terverifikasi */}
          {step === 3 && (
            <div className="relative z-10 flex flex-col items-center gap-3.5 text-center">
              <div className="flex items-center gap-4 text-2xl sm:text-3xl font-heading font-bold px-6 py-3 bg-emerald-500/15 border border-emerald-400/70">
                <span className="text-amber-200">cot(θ)</span>
                <span className="text-white">=</span>
                <div className="inline-flex flex-col items-center text-xl sm:text-2xl">
                  <span className="text-[#F5D0FE]">cos(θ)</span>
                  <span className="w-full h-[2px] bg-emerald-300 my-1" />
                  <span className="text-[#48DFFF]">sin(θ)</span>
                </div>
              </div>
              <p className="text-xs sm:text-sm font-body text-emerald-200">
                Identitas kotangen terkunci! Klik tombol <strong>LANJUTKAN CERITA</strong> untuk meneruskan.
              </p>
              {onContinue && (
                <button
                  type="button"
                  onClick={() => {
                    playSfx('ui-click');
                    onContinue();
                  }}
                  className="space-btn px-6 py-2.5 bg-emerald-400 hover:bg-white text-[#070E1C] font-heading font-bold text-xs sm:text-sm tracking-wider cursor-pointer shadow-[0_0_20px_rgba(52,211,153,0.45)] flex items-center gap-1.5"
                >
                  LANJUTKAN CERITA <ChevronRight className="w-4 h-4" />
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
// MODUL 3 NATIVE REACT: AR BOOK DECODER — IDENTITAS PYTHAGORAS TURUNAN
// ============================================================================

const ArBookPythagorasModule: React.FC<{
  onComplete: () => void;
  onContinue?: () => void;
  initialCompleted?: boolean;
}> = ({ onComplete, onContinue, initialCompleted = false }) => {
  const [branch, setBranch] = useState<'BASE' | 'DIV_COS2' | 'DIV_SIN2'>('BASE');
  const [activeTerm, setActiveTerm] = useState<number | null>(null);
  const [solved, setSolved] = useState<boolean[]>([false, false, false]);
  const [doneBranches, setDoneBranches] = useState<{ DIV_COS2: boolean; DIV_SIN2: boolean }>({
    DIV_COS2: initialCompleted,
    DIV_SIN2: initialCompleted,
  });
  const [errHint, setErrHint] = useState<string | null>(null);

  const branchTerms =
    branch === 'DIV_COS2'
      ? [
          {
            top: 'sin²θ',
            bot: 'cos²θ',
            ans: 'tan²θ',
            opts: ['tan²θ', 'cot²θ', 'sec²θ'],
            hint: 'Ingat identitas perbandingan: sin²θ / cos²θ = tan²θ.',
          },
          {
            top: 'cos²θ',
            bot: 'cos²θ',
            ans: '1',
            opts: ['1', '0', 'cos²θ'],
            hint: 'Suku yang sama dibagi dirinya sendiri bernilai 1.',
          },
          {
            top: '1',
            bot: 'cos²θ',
            ans: 'sec²θ',
            opts: ['sec²θ', 'csc²θ', 'tan²θ'],
            hint: 'Kebalikan dari cos²θ adalah sec²θ.',
          },
        ]
      : [
          {
            top: 'sin²θ',
            bot: 'sin²θ',
            ans: '1',
            opts: ['1', '0', 'sin²θ'],
            hint: 'Suku yang sama dibagi dirinya sendiri bernilai 1.',
          },
          {
            top: 'cos²θ',
            bot: 'sin²θ',
            ans: 'cot²θ',
            opts: ['cot²θ', 'tan²θ', 'csc²θ'],
            hint: 'Ingat identitas perbandingan: cos²θ / sin²θ = cot²θ.',
          },
          {
            top: '1',
            bot: 'sin²θ',
            ans: 'csc²θ',
            opts: ['csc²θ', 'sec²θ', 'cot²θ'],
            hint: 'Kebalikan dari sin²θ adalah csc²θ.',
          },
        ];

  const startBranch = (target: 'DIV_COS2' | 'DIV_SIN2') => {
    playSfx('holo-open');
    setBranch(target);
    setSolved([false, false, false]);
    setActiveTerm(0);
    setErrHint(null);
  };

  const handleSelectOption = (opt: string) => {
    if (activeTerm === null || branch === 'BASE') return;
    const current = branchTerms[activeTerm];
    if (opt !== current.ans) {
      playSfx('quiz-wrong');
      setErrHint(current.hint);
      return;
    }

    playSfx('ui-click');
    setErrHint(null);
    const nextSolved = [...solved];
    nextSolved[activeTerm] = true;
    setSolved(nextSolved);

    const nextIdx = nextSolved.findIndex((s) => !s);
    if (nextIdx !== -1) {
      setActiveTerm(nextIdx);
    } else {
      setActiveTerm(null);
      const updated = { ...doneBranches, [branch]: true };
      setDoneBranches(updated);
      playSfx('quiz-success');
      if (updated.DIV_COS2 && updated.DIV_SIN2) {
        onComplete();
      }
    }
  };

  const isBranchFinished = solved.every(Boolean);

  return (
    <div className="w-full h-full flex flex-col justify-between p-3 sm:p-5 overflow-y-auto bg-[#070E1C]/85 relative">
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#48DFFF]/25">
        <span className="font-tech text-xs text-[#7DD3FC]">
          IDENTITAS PYTHAGORAS TURUNAN // CABANG SELESAI:{' '}
          {(doneBranches.DIV_COS2 ? 1 : 0) + (doneBranches.DIV_SIN2 ? 1 : 0)}/2
        </span>
        <button
          type="button"
          onClick={() => {
            playSfx('ui-click');
            setBranch('BASE');
            setActiveTerm(null);
            setErrHint(null);
          }}
          className="space-btn px-2.5 py-1 bg-[#111D32] border border-[#48DFFF]/50 text-[#7DD3FC] hover:text-white font-tech text-[11px] cursor-pointer"
        >
          ↺ BENTUK DASAR
        </button>
      </div>

      <div className="relative z-10 my-auto py-4 flex flex-col items-center justify-center">
        <div className="w-full max-w-2xl p-5 sm:p-7 holo-card border-2 border-[#48DFFF]/60 bg-[#091326]/95 relative overflow-hidden shadow-[0_0_28px_rgba(72,223,255,0.2)]">
          <HoloPanelFX accent="cyan" />
          <HudCorners color="cyan" size="md" />
          <div className="relative z-10 flex items-center justify-between text-[10px] font-tech text-[#BAE6FD] border-b border-[#48DFFF]/25 pb-2 mb-5">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#48DFFF] animate-pulse" />
              AR BOOK DECODER // TURUNAN PYTHAGORAS
            </span>
            <span className="text-[#48DFFF] font-bold">
              {branch === 'BASE' ? 'MODUL DASAR' : branch === 'DIV_COS2' ? 'CABANG ÷ COS²θ' : 'CABANG ÷ SIN²θ'}
            </span>
          </div>

          {branch === 'BASE' ? (
            <div className="relative z-10 flex flex-col items-center gap-5 text-center">
              <span className="font-tech text-[11px] text-[#7DD3FC] tracking-widest">
                IDENTITAS DASAR PYTHAGORAS
              </span>
              <div className="px-6 py-3 bg-[#060C18] border border-[#48DFFF]/45 font-heading font-bold text-2xl sm:text-3xl text-white">
                <span className="text-[#48DFFF]">sin²θ</span> +{' '}
                <span className="text-amber-200">cos²θ</span> = 1
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => startBranch('DIV_COS2')}
                  className="space-btn px-5 py-2.5 bg-[#111D32] hover:bg-[#48DFFF] text-[#7DD3FC] hover:text-[#070E1C] border border-[#48DFFF] font-heading font-bold text-xs sm:text-sm cursor-pointer"
                >
                  [ ÷ cos²θ ] {doneBranches.DIV_COS2 ? '✓' : ''}
                </button>
                <button
                  type="button"
                  onClick={() => startBranch('DIV_SIN2')}
                  className="space-btn px-5 py-2.5 bg-[#111D32] hover:bg-amber-300 text-amber-200 hover:text-[#070E1C] border border-amber-300 font-heading font-bold text-xs sm:text-sm cursor-pointer"
                >
                  [ ÷ sin²θ ] {doneBranches.DIV_SIN2 ? '✓' : ''}
                </button>
              </div>

              {(doneBranches.DIV_COS2 || doneBranches.DIV_SIN2) && (
                <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-tech text-emerald-200">
                  {doneBranches.DIV_COS2 && (
                    <span className="px-3 py-1 bg-emerald-500/20 border border-emerald-400/60">
                      ✓ tan²θ + 1 = sec²θ
                    </span>
                  )}
                  {doneBranches.DIV_SIN2 && (
                    <span className="px-3 py-1 bg-emerald-500/20 border border-emerald-400/60">
                      ✓ 1 + cot²θ = csc²θ
                    </span>
                  )}
                </div>
              )}

              {doneBranches.DIV_COS2 && doneBranches.DIV_SIN2 && onContinue && (
                <button
                  type="button"
                  onClick={() => {
                    playSfx('ui-click');
                    onContinue();
                  }}
                  className="space-btn px-6 py-2.5 bg-emerald-400 hover:bg-white text-[#070E1C] font-heading font-bold text-xs sm:text-sm tracking-wider cursor-pointer shadow-[0_0_20px_rgba(52,211,153,0.45)] flex items-center gap-1.5"
                >
                  LANJUTKAN CERITA <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          ) : (
            <div className="relative z-10 flex flex-col items-center gap-4">
              <span className="font-tech text-xs text-amber-200 font-bold">
                DIBAGI DENGAN {branch === 'DIV_COS2' ? 'cos²θ' : 'sin²θ'}
              </span>

              <div className="flex flex-wrap items-center justify-center gap-3 text-lg sm:text-2xl font-heading font-bold">
                {branchTerms.map((term, idx) => (
                  <React.Fragment key={idx}>
                    {idx === 1 && <span className="text-[#F1F5F9]">+</span>}
                    {idx === 2 && <span className="text-[#F1F5F9]">=</span>}
                    {solved[idx] ? (
                      <span className="px-4 py-2 bg-emerald-500/20 border border-emerald-400 text-emerald-200">
                        {term.ans}
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTerm(idx);
                          setErrHint(null);
                        }}
                        className={`px-3.5 py-1.5 border-2 font-body text-sm sm:text-base cursor-pointer ${
                          activeTerm === idx
                            ? 'border-amber-300 bg-amber-400/20 scale-105'
                            : 'border-[#48DFFF]/60 bg-[#060C18]'
                        }`}
                      >
                        <div className="text-white">{term.top}</div>
                        <div className="w-full h-[1.5px] bg-[#48DFFF] my-0.5" />
                        <div className="text-amber-200">{term.bot}</div>
                      </button>
                    )}
                  </React.Fragment>
                ))}
              </div>

              {!isBranchFinished && activeTerm !== null && (
                <div className="w-full pt-3 border-t border-white/15 flex flex-col items-center gap-2">
                  <span className="font-tech text-xs text-[#E2E8F0]">
                    SEDERHANAKAN SUKU KE-{activeTerm + 1}:
                  </span>
                  <div className="flex items-center gap-2.5">
                    {branchTerms[activeTerm].opts.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleSelectOption(opt)}
                        className="space-btn px-4 py-2 bg-[#0B1426] hover:bg-[#48DFFF] text-[#7DD3FC] hover:text-[#070E1C] border border-[#48DFFF] font-heading font-bold text-sm cursor-pointer"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {errHint && (
                <p className="text-xs font-body text-rose-300 bg-rose-950/70 border border-rose-500/60 px-3 py-1.5 text-center">
                  {errHint}
                </p>
              )}

              {isBranchFinished && (
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setBranch('BASE')}
                    className="space-btn px-4 py-2 bg-[#48DFFF] text-[#070E1C] font-heading font-bold text-xs cursor-pointer"
                  >
                    KEMBALI KE BENTUK DASAR
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      startBranch(branch === 'DIV_COS2' ? 'DIV_SIN2' : 'DIV_COS2')
                    }
                    className="space-btn px-4 py-2 bg-amber-300 text-[#070E1C] font-heading font-bold text-xs cursor-pointer"
                  >
                    UJI CABANG {branch === 'DIV_COS2' ? '[ ÷ sin²θ ]' : '[ ÷ cos²θ ]'}
                  </button>
                  {doneBranches.DIV_COS2 && doneBranches.DIV_SIN2 && onContinue && (
                    <button
                      type="button"
                      onClick={() => {
                        playSfx('ui-click');
                        onContinue();
                      }}
                      className="space-btn px-5 py-2 bg-emerald-400 hover:bg-white text-[#070E1C] font-heading font-bold text-xs cursor-pointer flex items-center gap-1"
                    >
                      LANJUTKAN CERITA <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// MODUL 4 NATIVE REACT: SIMULATOR SINYAL SIRKUIT (3 PINTU KEAMANAN KILANG)
// ============================================================================

const SimulatorSinyalSirkuitModule: React.FC<{
  onComplete: () => void;
  onContinue?: () => void;
  initialCompleted?: boolean;
}> = ({ onComplete, onContinue, initialCompleted = false }) => {
  const doors = [
    {
      id: 0,
      title: 'Pintu 1: Pythagoras',
      subtitle: 'IDENTITAS PYTHAGORAS',
      leftLabel: 'sin²(θ)',
      op: '+',
      rightLabel: '1.00',
      correctChip: 'cos2',
      unlockedFormula: 'sin²(θ) + cos²(θ) = 1.00',
      chips: [
        { id: 'cos2', label: 'cos²(θ)' },
        { id: 'cos', label: 'cos(θ)' },
        { id: 'sin2', label: 'sin²(θ)' },
        { id: 'tan2', label: 'tan²(θ)' },
      ],
    },
    {
      id: 1,
      title: 'Pintu 2: Kebalikan',
      subtitle: 'IDENTITAS KEBALIKAN',
      leftLabel: 'sin(θ)',
      op: '×',
      rightLabel: '1.00',
      correctChip: 'csc',
      unlockedFormula: 'sin(θ) × csc(θ) = 1.00',
      chips: [
        { id: 'csc', label: 'csc(θ)' },
        { id: 'sec', label: 'sec(θ)' },
        { id: 'cos', label: 'cos(θ)' },
        { id: 'cot', label: 'cot(θ)' },
      ],
    },
    {
      id: 2,
      title: 'Pintu 3: Perbandingan',
      subtitle: 'IDENTITAS PERBANDINGAN',
      leftLabel: 'sin(θ)',
      op: '÷',
      rightLabel: 'tan(θ)',
      correctChip: 'cos',
      unlockedFormula: 'sin(θ) ÷ cos(θ) = tan(θ)',
      chips: [
        { id: 'cos', label: 'cos(θ)' },
        { id: 'sin', label: 'sin(θ)' },
        { id: 'sec', label: 'sec(θ)' },
        { id: 'cot', label: 'cot(θ)' },
      ],
    },
  ];

  const [doorIdx, setDoorIdx] = useState(0);
  const [selectedChip, setSelectedChip] = useState<string | null>(null);
  const [angle, setAngle] = useState(30);
  const [verifiedBuckets, setVerifiedBuckets] = useState<number[]>([]);
  const [doorDone, setDoorDone] = useState<boolean[]>(() => {
    if (initialCompleted) return [true, true, true];
    const saved = readStorageJson<boolean[]>('trigoverse_s2_circuit_doors', [false, false, false]);
    if (Array.isArray(saved) && saved.length === 3 && saved.every((v) => typeof v === 'boolean')) {
      return saved;
    }
    return [false, false, false];
  });
  const [isSweeping, setIsSweeping] = useState(false);
  const completedNotifiedRef = useRef(initialCompleted);

  const door = doors[doorIdx];
  const isCorrectChip = selectedChip === door.correctChip;

  // Evaluasi nilai trigonometri secara presisi
  const evalChipValue = (chipId: string, deg: number): number | null => {
    const rad = (deg * Math.PI) / 180;
    const s = Math.sin(rad);
    const c = Math.cos(rad);
    const EPS = 1e-7;
    switch (chipId) {
      case 'sin':
        return Math.abs(s) < EPS ? 0 : s;
      case 'cos':
        return Math.abs(c) < EPS ? 0 : c;
      case 'sin2':
        return s * s;
      case 'cos2':
        return c * c;
      case 'tan2':
        return Math.abs(c) < EPS ? null : (s * s) / (c * c);
      case 'cot':
        return Math.abs(s) < EPS ? null : c / s;
      case 'sec':
        return Math.abs(c) < EPS ? null : 1 / c;
      case 'csc':
        return Math.abs(s) < EPS ? null : 1 / s;
      default:
        return null;
    }
  };

  const rad = (angle * Math.PI) / 180;
  const sinVal = Math.sin(rad);
  const cosVal = Math.cos(rad);
  const tanVal = Math.abs(cosVal) < 1e-7 ? null : sinVal / cosVal;
  const chipVal = selectedChip ? evalChipValue(selectedChip, angle) : null;

  let outputVal: number | null = null;
  if (selectedChip && chipVal !== null) {
    if (door.id === 0) outputVal = sinVal * sinVal + chipVal;
    else if (door.id === 1) outputVal = sinVal * chipVal;
    else outputVal = Math.abs(chipVal) < 1e-7 ? null : sinVal / chipVal;
  }

  // Simpan progres per-pintu agar tetap aman saat pengguna keluar lalu melanjutkan
  useEffect(() => {
    writeStorageValue('trigoverse_s2_circuit_doors', JSON.stringify(doorDone));
  }, [doorDone]);

  // Rekam bucket sudut tiap 5 derajat saat chip benar terpasang
  useEffect(() => {
    if (!isCorrectChip) return;
    const bucket = Math.round(angle / 5) * 5;
    setVerifiedBuckets((prev) => (prev.includes(bucket) ? prev : [...prev, bucket]));
  }, [angle, isCorrectChip]);

  // Buka pintu ketika cakupan sapuan sudut terpenuhi
  useEffect(() => {
    if (!isCorrectChip || doorDone[doorIdx] || verifiedBuckets.length < 42) return;
    setDoorDone((prev) => {
      if (prev[doorIdx]) return prev;
      const updated = [...prev];
      updated[doorIdx] = true;
      return updated;
    });
    playSfx('quiz-success');
  }, [isCorrectChip, verifiedBuckets.length, doorIdx, doorDone]);

  // Beritahu induk hanya sekali ketika seluruh 3 pintu terbuka
  useEffect(() => {
    if (doorDone.every(Boolean) && !completedNotifiedRef.current) {
      completedNotifiedRef.current = true;
      onComplete();
    }
  }, [doorDone, onComplete]);

  // Sapuan otomatis 0°–360°
  useEffect(() => {
    if (!isSweeping) return;
    const timer = setInterval(() => {
      setAngle((prev) => {
        if (prev >= 360) {
          setIsSweeping(false);
          return 360;
        }
        return prev + 5;
      });
    }, 28);
    return () => clearInterval(timer);
  }, [isSweeping]);

  const progressPct = doorDone[doorIdx]
    ? 100
    : isCorrectChip
      ? Math.min(100, Math.round((verifiedBuckets.length / 42) * 100))
      : 0;

  const switchDoor = (idx: number) => {
    playSfx('ui-click');
    setIsSweeping(false);
    setDoorIdx(idx);
    setSelectedChip(null);
    setVerifiedBuckets([]);
    setAngle(idx === 2 ? 35 : 30);
  };

  // Koordinat titik pada Lingkaran Satuan SVG
  const cx = 90;
  const cy = 90;
  const r = 60;
  const px = cx + cosVal * r;
  const py = cy - sinVal * r;

  // Parameter diagram tabung vertikal untuk Pembacaan Output Sirkuit (-2.0 s.d. +2.0)
  const targetVal: number | null = door.id === 2 ? tanVal : 1.0;
  const SCALE_MAX = 2.0;
  const getTubeFillStyle = (val: number | null) => {
    if (val === null) return { heightPct: 0, bottomPct: 50, isNeg: false, isOverload: false };
    const isNeg = val < 0;
    const absClamped = Math.min(Math.abs(val), SCALE_MAX);
    const heightPct = (absClamped / SCALE_MAX) * 50;
    return {
      heightPct,
      bottomPct: isNeg ? 50 - heightPct : 50,
      isNeg,
      isOverload: Math.abs(val) > SCALE_MAX,
    };
  };
  const outputTube = getTubeFillStyle(outputVal);
  const targetTube = getTubeFillStyle(targetVal);
  const targetLineBottomPct =
    targetVal !== null
      ? 50 + (Math.max(-SCALE_MAX, Math.min(SCALE_MAX, targetVal)) / SCALE_MAX) * 50
      : null;

  return (
    <div className="w-full h-full flex flex-col justify-between p-3 sm:p-4 overflow-y-auto bg-[#070E1C]/88 gap-3 relative">
      {/* Navigasi Tab 3 Lapisan Pintu */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#48DFFF]/35">
        <div className="flex flex-wrap items-center gap-1.5">
          {doors.map((d, idx) => (
            <button
              key={d.id}
              type="button"
              onClick={() => switchDoor(idx)}
              className={`space-btn px-3 py-1.5 font-heading font-bold text-xs cursor-pointer border transition-all ${
                doorIdx === idx
                  ? 'bg-[#48DFFF] text-[#070E1C] border-[#FFFFFF] shadow-[0_0_16px_rgba(72,223,255,0.45)]'
                  : doorDone[idx]
                    ? 'bg-emerald-500/25 text-emerald-200 border-emerald-400/75'
                    : 'bg-[#111D32] text-[#E2E8F0] border-[#48DFFF]/35 hover:border-[#48DFFF] hover:text-white'
              }`}
            >
              {d.title} {doorDone[idx] ? '✓' : ''}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => switchDoor(doorIdx)}
          className="space-btn px-2.5 py-1 bg-[#111D32] border border-[#48DFFF]/45 text-[#E2E8F0] hover:border-[#48DFFF] hover:text-white font-tech text-[11px] cursor-pointer"
        >
          ↺ RESET PINTU
        </button>
      </div>

      {/* Grid Utama Simulator: Kiri (Sirkuit & Tuas Sudut) | Kanan (Lingkaran Satuan & Gerbang) */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-3 my-auto">
        {/* Kolom Kiri */}
        <div className="lg:col-span-6 relative overflow-hidden bg-[#091326]/95 border border-[#48DFFF]/50 holo-card p-3.5 flex flex-col justify-between gap-3 shadow-[0_0_26px_rgba(72,223,255,0.14)]">
          <HoloPanelFX accent={isCorrectChip ? 'emerald' : 'cyan'} />
          <HudCorners color={isCorrectChip ? 'emerald' : 'cyan'} size="md" />

          <div className="relative z-10">
            <div className="flex items-center justify-between text-[10px] font-tech text-[#BAE6FD] mb-2 border-b border-[#48DFFF]/20 pb-1.5">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#48DFFF] animate-pulse" />
                {door.subtitle}
              </span>
              <span className="text-emerald-300 font-bold">TARGET: {door.rightLabel}</span>
            </div>

            {/* Papan Persamaan Sirkuit */}
            <div className="relative p-3 bg-[#060C18]/95 border border-[#48DFFF]/40 holo-card flex flex-wrap items-center justify-center gap-2.5 font-heading font-bold text-lg sm:text-xl shadow-[inset_0_0_20px_rgba(72,223,255,0.08)]">
              <span className="text-[#48DFFF]">{door.leftLabel}</span>
              <span className="text-[#F1F5F9]">{door.op}</span>
              <button
                type="button"
                onClick={() => {
                  setSelectedChip(null);
                  setVerifiedBuckets([]);
                }}
                className={`px-3.5 py-1 border-2 font-tech text-sm sm:text-base cursor-pointer ${
                  selectedChip
                    ? 'border-amber-300 bg-amber-400/25 text-amber-200'
                    : 'border-dashed border-amber-300 text-amber-200 animate-pulse'
                }`}
              >
                {selectedChip
                  ? door.chips.find((c) => c.id === selectedChip)?.label
                  : '[ ? ]'}
              </button>
              <span className="text-[#F1F5F9]">=</span>
              <span className="text-emerald-300">{door.rightLabel}</span>
            </div>

            {/* Umpan Balik Hasil Uji Sinyal */}
            <p
              className={`mt-2 text-xs font-body font-medium ${
                !selectedChip
                  ? 'text-amber-200'
                  : isCorrectChip
                    ? 'text-emerald-300'
                    : 'text-rose-300'
              }`}
            >
              {!selectedChip
                ? '1. Pilih 1 chip rumus di bawah untuk mengisi slot [ ? ].'
                : isCorrectChip
                  ? `✓ Sinyal konsisten! (${
                      outputVal !== null ? outputVal.toFixed(2) : 'Asimtot'
                    }). Geser sudut θ hingga 100%.`
                  : `✗ Sinyal tidak cocok (${
                      outputVal !== null ? outputVal.toFixed(2) : 'Tak Terdefinisi'
                    }). Coba chip lain.`}
            </p>
          </div>

          {/* 4 Pilihan Chip Rumus */}
          <div className="relative z-10 grid grid-cols-2 gap-2">
            {door.chips.map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => {
                  playSfx('ui-click');
                  setSelectedChip(chip.id);
                  setVerifiedBuckets([]);
                }}
                className={`space-btn py-2 px-3 font-heading font-bold text-sm border cursor-pointer transition-all ${
                  selectedChip === chip.id
                    ? 'bg-amber-300 text-[#070E1C] border-white shadow-[0_0_14px_rgba(252,211,77,0.45)]'
                    : 'bg-[#0B1426] text-white border-[#48DFFF]/45 hover:border-[#48DFFF] hover:bg-[#112240]'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Kontrol Tuas Sudut θ */}
          <div className="relative z-10 p-3 bg-[#060C18]/95 border border-[#48DFFF]/40 holo-card flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs font-tech">
              <span className="text-[#BAE6FD] tracking-wider">TUAS SUDUT FASE (θ)</span>
              <span className="text-[#FFFFFF] bg-[#111D32] border border-[#48DFFF]/50 px-2 py-0.5 text-sm sm:text-base font-bold">
                {angle}°
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={360}
              value={angle}
              onChange={(e) => {
                setIsSweeping(false);
                setAngle(Number(e.target.value));
              }}
              className="w-full accent-[#48DFFF] cursor-pointer"
            />
            <button
              type="button"
              onClick={() => {
                if (!selectedChip) return;
                if (!isSweeping) {
                  setAngle(0);
                  setIsSweeping(true);
                } else {
                  setIsSweeping(false);
                }
              }}
              className="space-btn w-full py-2 bg-[#48DFFF]/25 hover:bg-[#48DFFF] text-[#FFFFFF] hover:text-[#070E1C] border border-[#48DFFF] font-heading font-bold text-xs cursor-pointer shadow-[0_0_14px_rgba(72,223,255,0.2)]"
            >
              {isSweeping ? '⏸ HENTIKAN SAPUAN' : '▶ UJI SAPUAN OTOMATIS (0°–360°)'}
            </button>
          </div>
        </div>

        {/* Kolom Kanan: Lingkaran Satuan + Pembacaan Tabung Output + Indikator 3 Selot Pintu */}
        <div className="lg:col-span-6 relative overflow-hidden bg-[#091326]/95 border border-[#48DFFF]/50 holo-card p-3.5 flex flex-col justify-between gap-3 shadow-[0_0_26px_rgba(72,223,255,0.14)]">
          <HoloPanelFX accent={doorDone[doorIdx] ? 'emerald' : 'cyan'} />
          <HudCorners color={doorDone[doorIdx] ? 'emerald' : 'cyan'} size="md" />

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3 items-stretch">
            {/* SVG Lingkaran Satuan */}
            <div className="relative p-2.5 bg-[#060C18]/95 border border-[#48DFFF]/35 holo-card flex flex-col items-center justify-between">
              <HudCorners color="cyan" />
              <div className="w-full flex items-center justify-between font-tech text-[10px] text-[#BAE6FD] mb-1 border-b border-[#48DFFF]/20 pb-1">
                <span>LINGKARAN SATUAN (r = 1)</span>
                <span className="text-[#48DFFF]">UNIT-O</span>
              </div>
              <svg viewBox="0 0 180 180" className="w-36 h-36">
                <defs>
                  <radialGradient id="unitHoloBg" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#48DFFF" stopOpacity="0.14" />
                    <stop offset="100%" stopColor="#060C18" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx={cx} cy={cy} r={r + 12} fill="url(#unitHoloBg)" />
                <circle cx={cx} cy={cy} r={r + 10} fill="none" stroke="#48DFFF" strokeOpacity="0.2" strokeDasharray="3 4" strokeWidth="1" />
                <circle cx={cx} cy={cy} r={r * 0.5} fill="none" stroke="#3978F6" strokeOpacity="0.25" strokeDasharray="2 3" strokeWidth="1" />
                <line x1="12" y1={cy} x2="168" y2={cy} stroke="#48DFFF" strokeOpacity="0.32" strokeWidth="1" />
                <line x1={cx} y1="12" x2={cx} y2="168" stroke="#48DFFF" strokeOpacity="0.32" strokeWidth="1" />
                {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
                  const radTick = (deg * Math.PI) / 180;
                  const x1 = cx + (r - 3) * Math.cos(radTick);
                  const y1 = cy - (r - 3) * Math.sin(radTick);
                  const x2 = cx + (r + 3) * Math.cos(radTick);
                  const y2 = cy - (r + 3) * Math.sin(radTick);
                  return (
                    <line
                      key={deg}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="#48DFFF"
                      strokeOpacity={deg % 90 === 0 ? '0.85' : '0.35'}
                      strokeWidth={deg % 90 === 0 ? '1.6' : '1'}
                    />
                  );
                })}
                <polygon
                  points={`${cx},${cy} ${px},${cy} ${px},${py}`}
                  fill="rgba(72, 223, 255, 0.14)"
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill="none"
                  stroke="#48DFFF"
                  strokeOpacity="0.65"
                  strokeWidth="1.6"
                />
                <text x="163" y={cy - 4} textAnchor="end" fill="#E2E8F0" fontSize="8" fontFamily="Share Tech Mono, monospace">0°</text>
                <text x={cx + 4} y="20" fill="#E2E8F0" fontSize="8" fontFamily="Share Tech Mono, monospace">90°</text>
                <text x="16" y={cy - 4} fill="#E2E8F0" fontSize="8" fontFamily="Share Tech Mono, monospace">180°</text>
                <text x={cx + 4} y="166" fill="#E2E8F0" fontSize="8" fontFamily="Share Tech Mono, monospace">270°</text>

                <line x1={cx} y1={cy} x2={px} y2={cy} stroke="#FBBF24" strokeWidth="2.6" />
                <line x1={px} y1={cy} x2={px} y2={py} stroke="#48DFFF" strokeWidth="2.6" />
                <line x1={cx} y1={cy} x2={px} y2={py} stroke="#FFFFFF" strokeWidth="1.6" />
                <circle cx={cx} cy={cy} r="2.8" fill="#FFFFFF" />
                <circle cx={px} cy={py} r="4.5" fill="#48DFFF" stroke="#FFFFFF" strokeWidth="1.4" />
              </svg>
              <div className="text-[11px] font-tech text-center space-y-0.5 w-full pt-1 border-t border-[#48DFFF]/20">
                <div className="text-[#7DD3FC] font-bold">sin({angle}°) = {sinVal.toFixed(2)}</div>
                <div className="text-amber-200 font-bold">cos({angle}°) = {cosVal.toFixed(2)}</div>
              </div>
            </div>

            {/* Pembacaan Sinyal Output: Diagram Tabung / Batang Naik Turun */}
            <div className="relative p-2.5 bg-[#060C18]/95 border border-[#48DFFF]/35 holo-card flex flex-col justify-between gap-2">
              <HudCorners color={isCorrectChip ? 'emerald' : 'cyan'} />
              <div className="flex items-center justify-between gap-1 border-b border-[#48DFFF]/20 pb-1">
                <span className="font-tech text-[10px] text-[#BAE6FD]">
                  PEMBACAAN OUTPUT SIRKUIT
                </span>
                <span
                  className={`font-tech text-[9px] px-1.5 py-0.5 border ${
                    !selectedChip
                      ? 'border-[#48DFFF]/50 bg-[#48DFFF]/15 text-[#7DD3FC]'
                      : isCorrectChip
                        ? 'border-emerald-400/70 bg-emerald-500/20 text-emerald-200'
                        : 'border-amber-400/70 bg-amber-500/20 text-amber-200'
                  }`}
                >
                  {!selectedChip ? 'STANDBY' : isCorrectChip ? 'SINKRON' : 'TIDAK COCOK'}
                </span>
              </div>

              {/* Kontainer Diagram Tabung Hologram */}
              <div className="relative h-[156px] sm:h-auto sm:flex-1 sm:min-h-[156px] flex items-stretch gap-2 px-1.5 py-2 bg-[#040914] border border-[#48DFFF]/25 rounded">
                {/* Skala Vertikal +2 s.d. -2 */}
                <div className="flex flex-col justify-between items-end pr-1 font-tech text-[9px] text-[#E2E8F0] select-none w-7 shrink-0 leading-none">
                  <span>+2</span>
                  <span>+1</span>
                  <span className="text-[#48DFFF] font-bold">0</span>
                  <span>−1</span>
                  <span>−2</span>
                </div>

                {/* Area 2 Tabung Vertikal */}
                <div className="relative flex-1 grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-3 px-2 h-full">
                  {/* Garis Referensi Nol (0) */}
                  <div className="pointer-events-none absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[1px] bg-[#48DFFF]/45" />
                  {/* Garis Referensi +1 dan -1 */}
                  <div className="pointer-events-none absolute left-0 right-0 top-1/4 h-[1px] bg-[#48DFFF]/18" />
                  <div className="pointer-events-none absolute left-0 right-0 top-3/4 h-[1px] bg-[#48DFFF]/18" />

                  {/* Garis Level Target Putus-putus */}
                  {targetLineBottomPct !== null && (
                    <div
                      className="pointer-events-none absolute left-0 right-0 border-t border-dashed border-emerald-300/85 transition-all duration-100 z-20"
                      style={{ bottom: `${targetLineBottomPct}%` }}
                    />
                  )}

                  {/* TABUNG 1: NILAI RANGKAIAN (OUTPUT) */}
                  <div className="relative h-full flex flex-col items-center">
                    <div className="relative w-full max-w-[44px] h-full rounded-md border border-[#48DFFF]/50 bg-[#081226] overflow-hidden shadow-[inset_0_0_12px_rgba(72,223,255,0.16)]">
                      {/* Segmen garis ukur tabung */}
                      <div className="pointer-events-none absolute inset-0 holo-tube-stripes opacity-45 z-10" />
                      {/* Kilau kaca sisi kiri */}
                      <div className="pointer-events-none absolute top-1 bottom-1 left-1 w-1 rounded-full bg-white/15 z-10" />

                      {/* Isi Cairan/Energi Tabung Output */}
                      {selectedChip && outputVal === null ? (
                        <div className="absolute inset-x-1 top-1 bottom-1 bg-gradient-to-t from-rose-500/70 via-fuchsia-400/70 to-amber-300/80 animate-pulse rounded-sm" />
                      ) : (
                        <div
                          className={`absolute inset-x-1 rounded-sm transition-all duration-100 ${
                            isCorrectChip
                              ? 'bg-gradient-to-t from-emerald-500 via-emerald-400 to-[#6EE7B7] shadow-[0_0_14px_rgba(52,211,153,0.7)]'
                              : 'bg-gradient-to-t from-amber-500 via-amber-400 to-yellow-200 shadow-[0_0_12px_rgba(251,191,36,0.6)]'
                          }`}
                          style={{
                            bottom: `${outputTube.bottomPct}%`,
                            height: `${outputTube.heightPct}%`,
                          }}
                        >
                          {outputTube.heightPct > 0 && (
                            <div
                              className={`absolute inset-x-0 ${outputTube.isNeg ? 'bottom-0' : 'top-0'} h-[3px] bg-white/90 shadow-[0_0_8px_#FFFFFF]`}
                            />
                          )}
                        </div>
                      )}

                      {outputTube.isOverload && (
                        <span
                          className={`absolute inset-x-0 ${outputTube.isNeg ? 'bottom-1' : 'top-1'} text-center font-tech text-[8px] text-white bg-rose-600/85 z-20`}
                        >
                          MAX
                        </span>
                      )}
                    </div>
                  </div>

                  {/* TABUNG 2: TARGET */}
                  <div className="relative h-full flex flex-col items-center">
                    <div className="relative w-full max-w-[44px] h-full rounded-md border border-emerald-400/50 bg-[#081226] overflow-hidden shadow-[inset_0_0_12px_rgba(16,185,129,0.16)]">
                      <div className="pointer-events-none absolute inset-0 holo-tube-stripes opacity-45 z-10" />
                      <div className="pointer-events-none absolute top-1 bottom-1 left-1 w-1 rounded-full bg-white/15 z-10" />

                      {targetVal === null ? (
                        <div className="absolute inset-x-1 top-1 bottom-1 bg-gradient-to-t from-[#3978F6]/70 via-[#48DFFF]/70 to-emerald-300/80 animate-pulse rounded-sm" />
                      ) : (
                        <div
                          className="absolute inset-x-1 rounded-sm transition-all duration-100 bg-gradient-to-t from-[#2563EB] via-[#48DFFF] to-[#A5F3FC] shadow-[0_0_12px_rgba(72,223,255,0.6)]"
                          style={{
                            bottom: `${targetTube.bottomPct}%`,
                            height: `${targetTube.heightPct}%`,
                          }}
                        >
                          {targetTube.heightPct > 0 && (
                            <div
                              className={`absolute inset-x-0 ${targetTube.isNeg ? 'bottom-0' : 'top-0'} h-[3px] bg-white/90 shadow-[0_0_8px_#FFFFFF]`}
                            />
                          )}
                        </div>
                      )}

                      {targetTube.isOverload && (
                        <span
                          className={`absolute inset-x-0 ${targetTube.isNeg ? 'bottom-1' : 'top-1'} text-center font-tech text-[8px] text-white bg-[#0284C7]/90 z-20`}
                        >
                          MAX
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Pembacaan Numerik Output vs Target di Bawah Tabung */}
              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-[#48DFFF]/20 text-center">
                <div className="bg-[#0B1426] border border-[#48DFFF]/30 px-1.5 py-1 rounded">
                  <div className="font-tech text-[9px] text-[#BAE6FD]">OUTPUT</div>
                  <div
                    className={`font-heading font-bold text-sm sm:text-base leading-tight ${
                      !selectedChip
                        ? 'text-[#E2E8F0]'
                        : isCorrectChip
                          ? 'text-emerald-300'
                          : 'text-amber-200'
                    }`}
                  >
                    {outputVal !== null ? outputVal.toFixed(2) : selectedChip ? '±∞' : '—'}
                  </div>
                </div>
                <div className="bg-[#0B1426] border border-emerald-400/35 px-1.5 py-1 rounded">
                  <div className="font-tech text-[9px] text-emerald-200">TARGET</div>
                  <div className="font-heading font-bold text-sm sm:text-base leading-tight text-[#7DD3FC]">
                    {targetVal !== null ? targetVal.toFixed(2) : '±∞'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Status 3 Selot & Progress Pembukaan Pintu */}
          <div className="relative z-10 p-3 bg-[#060C18]/95 border border-[#48DFFF]/35 holo-card flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs font-tech">
              <span className="text-amber-200 font-bold">STATUS LAPISAN KEAMANAN {doorIdx + 1}/3</span>
              <span
                className={
                  doorDone[doorIdx] ? 'text-emerald-300 font-bold' : 'text-rose-300 font-bold'
                }
              >
                {doorDone[doorIdx] ? 'TERBUKA 🔓' : `TERKUNCI (${progressPct}%)`}
              </span>
            </div>

            <div className="w-full h-2.5 bg-[#0B172D] border border-[#48DFFF]/25 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#48DFFF] to-emerald-400 transition-all duration-150"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="grid grid-cols-3 gap-2 text-[10px] font-tech text-center pt-1">
              <div
                className={`py-1 border ${
                  progressPct >= 33
                    ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200 font-bold'
                    : 'border-[#48DFFF]/35 bg-[#0B1426] text-[#E2E8F0]'
                }`}
              >
                SELOT 1 {progressPct >= 33 ? '✓' : '🔒'}
              </div>
              <div
                className={`py-1 border ${
                  progressPct >= 66
                    ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200 font-bold'
                    : 'border-[#48DFFF]/35 bg-[#0B1426] text-[#E2E8F0]'
                }`}
              >
                SELOT 2 {progressPct >= 66 ? '✓' : '🔒'}
              </div>
              <div
                className={`py-1 border ${
                  doorDone[doorIdx]
                    ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200 font-bold'
                    : 'border-[#48DFFF]/35 bg-[#0B1426] text-[#E2E8F0]'
                }`}
              >
                SELOT 3 {doorDone[doorIdx] ? '✓' : '🔒'}
              </div>
            </div>

            {doorDone[doorIdx] && doorIdx < 2 && !doorDone.every(Boolean) && (
              <button
                type="button"
                onClick={() => switchDoor(doorIdx + 1)}
                className="space-btn mt-1 w-full py-2 bg-emerald-400 hover:bg-white text-[#070E1C] font-heading font-bold text-xs cursor-pointer"
              >
                LANJUT KE PINTU {doorIdx + 2} →
              </button>
            )}

            {doorDone.every(Boolean) && (
              <div className="flex flex-col items-center gap-2 pt-1">
                <p className="text-xs font-body text-emerald-200 text-center">
                  🔓 Ketiga lapisan gerbang baja terbuka! Klik <strong>LANJUTKAN CERITA</strong> untuk masuk ke kilang.
                </p>
                {onContinue && (
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('ui-click');
                      onContinue();
                    }}
                    className="space-btn w-full py-2 bg-emerald-400 hover:bg-white text-[#070E1C] font-heading font-bold text-xs tracking-wider cursor-pointer shadow-[0_0_18px_rgba(52,211,153,0.45)] flex items-center justify-center gap-1.5"
                  >
                    LANJUTKAN CERITA <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// KOMPONEN UTAMA CERITA & MODUL SEKTOR 2 (/story/2)
// ============================================================================

const SectorTwoStory: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<number>(() =>
    readStorageStep('trigoverse_s2_step', sektor2Sequence.length)
  );
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [completedModules, setCompletedModules] = useState<Record<string, boolean>>(() =>
    readStorageJson<Record<string, boolean>>('trigoverse_s2_completed', {})
  );
  const typewriterRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scene = sektor2Sequence[currentStep];

  useEffect(() => {
    playBgm('/assets/bgm-exploration.mp3');
  }, []);

  useEffect(() => {
    writeStorageValue('trigoverse_s2_step', String(currentStep));
  }, [currentStep]);

  useEffect(() => {
    writeStorageValue('trigoverse_s2_completed', JSON.stringify(completedModules));
  }, [completedModules]);

  useEffect(() => {
    if (scene.type === 'module') {
      playSfx('holo-open');
      return;
    }
    if (scene.type === 'image') {
      playSfx('holo-open');
      setIsTyping(false);
      return;
    }

    setIsTyping(true);
    setDisplayedText('');
    let idx = 0;
    let tick = 0;
    const fullText = scene.text || '';

    const typeNext = () => {
      if (idx < fullText.length) {
        const specialToken = MATH_TOKEN_LIST.find((token) => fullText.startsWith(token, idx));
        idx += specialToken?.length ?? 1;
        tick += 1;
        if (tick % 3 === 1) playSfx('typewriter');
        setDisplayedText(fullText.slice(0, idx));
        typewriterRef.current = setTimeout(typeNext, 20);
      } else {
        setIsTyping(false);
      }
    };

    typewriterRef.current = setTimeout(typeNext, 20);
    return () => {
      if (typewriterRef.current) clearTimeout(typewriterRef.current);
    };
  }, [currentStep, scene]);

  const markModuleCompleted = (moduleId: Sector2ModuleId) => {
    setCompletedModules((prev) => ({ ...prev, [moduleId]: true }));
  };

  const advanceSector2 = () => {
    if (currentStep < sektor2Sequence.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      const saved = Number(localStorage.getItem('trigoverse_progress')) || 1;
      if (saved < 3) localStorage.setItem('trigoverse_progress', '3');
      clearStorageKeys(SECTOR2_STORAGE_KEYS);
      navigate('/map');
    }
  };

  const handleDialogueClick = () => {
    playBgm('/assets/bgm-exploration.mp3');
    if (scene.type === 'image') {
      playSfx('dialogue-next');
      advanceSector2();
      return;
    }
    if (scene.type !== 'dialogue') return;
    playSfx('dialogue-next');
    if (isTyping) {
      if (typewriterRef.current) clearTimeout(typewriterRef.current);
      setDisplayedText(scene.text || '');
      setIsTyping(false);
    } else {
      advanceSector2();
    }
  };

  // ==========================================================================
  // TAMPILAN GAMBAR PENUH TANPA DIALOG (BUKU KUNO / LINGKARAN SATUAN)
  // ==========================================================================
  if (scene.type === 'image') {
    return (
      <div
        onClick={handleDialogueClick}
        className="w-full h-[100dvh] relative bg-[#070E1C] text-[#FFFFFF] flex flex-col justify-between select-none overflow-hidden cursor-pointer"
      >
        <SpaceCyberStyles />

        {/* HEADER ATAS */}
        <div className="relative z-50 shrink-0 w-full px-3 pt-[max(0.65rem,env(safe-area-inset-top))] pb-2 lg:px-5 lg:pt-4 flex items-center justify-between pointer-events-none">
          <button
            onClick={(e) => {
              e.stopPropagation();
              playSfx('ui-click');
              navigate('/map');
            }}
            className="pointer-events-auto space-btn px-3 py-1.5 lg:px-4 lg:py-2 bg-[#111D32]/95 border border-[#48DFFF]/50 text-[#48DFFF] text-xs font-bold font-ui tracking-wider flex items-center gap-1.5 lg:gap-2 hover:bg-[#48DFFF] hover:text-[#070E1C] cursor-pointer backdrop-blur-md"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>PETA SEKTOR</span>
          </button>

          <div className="pointer-events-auto flex items-center gap-2">
            <span className="hidden sm:inline-block px-2.5 py-1 bg-[#0B1426]/90 border border-[#48DFFF]/40 font-tech text-[11px] text-[#48DFFF] holo-card">
              SEC-02 // {currentStep + 1}/{sektor2Sequence.length}
            </span>
            <AudioToggleButton />
          </div>
        </div>

        {/* GAMBAR BUKU PENUH TANPA DIALOG */}
        <div className="relative z-10 flex-1 w-full min-h-0 flex items-center justify-center px-2 sm:px-6 pb-2">
          <img
            src={scene.bg}
            alt="Lembaran Buku Kuno Sektor 2"
            className="max-w-full max-h-full w-auto h-auto object-contain rounded border border-[#48DFFF]/45 shadow-[0_0_40px_rgba(72,223,255,0.2)]"
          />
        </div>

        <div className="relative z-40 shrink-0 pb-[max(0.65rem,env(safe-area-inset-bottom))] lg:pb-4 pt-1 flex justify-center pointer-events-none">
          <span className="text-white/95 bg-[#070E1C]/90 border border-[#48DFFF]/45 px-4 py-1 holo-card text-[10px] lg:text-xs font-tech tracking-widest animate-pulse">
            KLIK LAYAR UNTUK MELANJUTKAN
          </span>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // TAMPILAN MODUL INTERAKTIF NATIVE REACT (TANPA IFRAME)
  // ==========================================================================
  if (scene.type === 'module' && scene.moduleId) {
    const isCurrentModuleDone = Boolean(completedModules[scene.moduleId]);

    return (
      <div className="w-full h-[100dvh] bg-[#070E1C] text-[#FFFFFF] flex flex-col justify-between overflow-hidden select-none relative">
        <SpaceCyberStyles />
        <SpaceBackground imageSrc={scene.bg} />

        {/* TOP HUD BAR */}
        <header className="relative z-20 shrink-0 w-full px-3 py-2 lg:px-5 lg:py-2.5 bg-[#0B1426]/95 border-b border-[#48DFFF]/40 backdrop-blur-md flex items-center justify-between gap-2 pt-[max(0.5rem,env(safe-area-inset-top))]">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => {
                playSfx('ui-click');
                navigate('/map');
              }}
              className="space-btn shrink-0 px-2.5 py-1.5 bg-[#111D32] border border-[#48DFFF]/50 text-[#48DFFF] hover:bg-[#48DFFF] hover:text-[#070E1C] text-xs font-bold font-ui flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">PETA</span>
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-tech text-[10px] text-[#48DFFF] tracking-widest">
                  [{scene.moduleCode}] // SEKTOR 02
                </span>
                {isCurrentModuleDone && (
                  <span className="px-1.5 py-0.5 bg-emerald-500/20 border border-emerald-400/60 text-emerald-300 font-tech text-[9px] tracking-wider">
                    DEKRIPSI TERVERIFIKASI ✓
                  </span>
                )}
              </div>
              <h2 className="font-heading font-bold text-xs sm:text-sm text-white truncate">
                {scene.moduleTitle}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <AudioToggleButton />
            {isCurrentModuleDone && (
              <button
                type="button"
                onClick={() => {
                  playSfx('quiz-success');
                  advanceSector2();
                }}
                className="space-btn px-3.5 py-1.5 font-ui font-bold text-xs tracking-wider flex items-center gap-1 cursor-pointer transition-all bg-emerald-400 hover:bg-white text-[#070E1C] shadow-[0_0_20px_rgba(52,211,153,0.55)] animate-pulse"
              >
                <span>LANJUTKAN CERITA</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </header>

        {/* HINT STRIP RINGKAS */}
        {scene.moduleHint && (
          <div className="relative z-20 shrink-0 px-3 py-1 bg-[#09152B]/90 border-b border-[#48DFFF]/25 flex items-center justify-between gap-2 text-[11px] font-body text-[#F1F5F9]">
            <span className="truncate">
              <strong className="text-[#48DFFF] font-tech mr-1.5">[INSTRUKSI]:</strong>
              {scene.moduleHint}
            </span>
            <span className="shrink-0 font-tech text-[10px] text-[#BAE6FD]">
              {currentStep + 1}/{sektor2Sequence.length}
            </span>
          </div>
        )}

        {/* AREA MODUL INTERAKTIF NATIVE REACT */}
        <main className="relative z-10 flex-1 w-full h-full p-1.5 sm:p-2.5 overflow-hidden">
          <div className="w-full h-full holo-shell border border-[#48DFFF]/55 bg-[#070E1C]/85 overflow-hidden relative shadow-[0_0_34px_rgba(72,223,255,0.14)]">
            <HoloPanelFX accent={isCurrentModuleDone ? 'emerald' : 'cyan'} />
            <HudCorners color={isCurrentModuleDone ? 'emerald' : 'cyan'} size="md" />
            {scene.moduleId === 'ar-book-tan' && (
              <ArBookTanModule
                onComplete={() => markModuleCompleted('ar-book-tan')}
                onContinue={advanceSector2}
                initialCompleted={isCurrentModuleDone}
              />
            )}
            {scene.moduleId === 'ar-book-cot' && (
              <ArBookCotModule
                onComplete={() => markModuleCompleted('ar-book-cot')}
                onContinue={advanceSector2}
                initialCompleted={isCurrentModuleDone}
              />
            )}
            {scene.moduleId === 'ar-book-pythagoras' && (
              <ArBookPythagorasModule
                onComplete={() => markModuleCompleted('ar-book-pythagoras')}
                onContinue={advanceSector2}
                initialCompleted={isCurrentModuleDone}
              />
            )}
            {scene.moduleId === 'simulator-sinyal-sirkuit' && (
              <SimulatorSinyalSirkuitModule
                onComplete={() => markModuleCompleted('simulator-sinyal-sirkuit')}
                onContinue={advanceSector2}
                initialCompleted={isCurrentModuleDone}
              />
            )}
          </div>
        </main>
      </div>
    );
  }

  // ==========================================================================
  // TAMPILAN DIALOG CERITA SEKTOR 2
  // ==========================================================================
  const isLeft = scene.tail === 'left';
  return (
    <div
      onClick={handleDialogueClick}
      className="w-full h-[100dvh] relative bg-[#070E1C] text-[#FFFFFF] flex flex-col justify-between select-none overflow-hidden cursor-pointer"
    >
      <SpaceCyberStyles />
      <img
        src={scene.bg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-60 pointer-events-none transition-all duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#070E1C] via-[#070E1C]/35 to-transparent pointer-events-none" />

      {/* HEADER ATAS */}
      <div className="relative z-50 shrink-0 w-full px-3 pt-[max(0.65rem,env(safe-area-inset-top))] pb-1 lg:px-5 lg:pt-5 flex items-center justify-between pointer-events-none">
        <button
          onClick={(e) => {
            e.stopPropagation();
            playSfx('ui-click');
            navigate('/map');
          }}
          className="pointer-events-auto space-btn px-3 py-1.5 lg:px-4 lg:py-2 bg-[#111D32]/95 border border-[#48DFFF]/50 text-[#48DFFF] text-xs font-bold font-ui tracking-wider flex items-center gap-1.5 lg:gap-2 hover:bg-[#48DFFF] hover:text-[#070E1C] cursor-pointer backdrop-blur-md"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>PETA SEKTOR</span>
        </button>

        <div className="pointer-events-auto flex items-center gap-2">
          <span className="hidden sm:inline-block px-2.5 py-1 bg-[#0B1426]/90 border border-[#48DFFF]/40 font-tech text-[11px] text-[#48DFFF] holo-card">
            SEC-02 // {currentStep + 1}/{sektor2Sequence.length}
          </span>
          <AudioToggleButton />
        </div>
      </div>

      {/* PANEL DIALOG BAWAH */}
      <div className="relative z-30 mt-auto w-[95%] max-w-4xl mx-auto flex items-end gap-3 lg:gap-4 pb-1.5">
        {isLeft && (
          <img
            src={scene.char || '/assets/mikael-terbang.png'}
            alt={scene.speaker}
            className="hidden lg:block w-28 h-28 holo-card border-2 border-[#48DFFF] bg-[#0B1426] object-cover object-top shadow-[0_0_24px_rgba(72,223,255,0.3)] flex-shrink-0"
          />
        )}

        <div
          className={`flex-1 bg-[#091326]/95 backdrop-blur-md text-[#FFFFFF] p-3.5 sm:p-5 lg:p-6 holo-card border relative pointer-events-auto shadow-[0_12px_36px_rgba(7,14,28,0.85)] max-h-[45dvh] overflow-y-auto ${
            isLeft ? 'border-[#48DFFF]/55' : 'border-[#D946EF]/55'
          }`}
        >
          <HudCorners color={isLeft ? 'cyan' : 'magenta'} />
          <div className="flex items-center justify-between gap-2 border-b border-[#FFFFFF]/15 pb-1.5 mb-2">
            <div className="flex items-center gap-2.5">
              <img
                src={scene.char || ''}
                alt={scene.speaker}
                className={`lg:hidden w-9 h-9 sm:w-11 sm:h-11 holo-card border bg-[#070E1C] object-cover object-top shrink-0 ${
                  isLeft ? 'border-[#48DFFF]' : 'border-[#D946EF]'
                }`}
              />
              <span
                className={`font-heading font-bold text-xs sm:text-sm lg:text-base tracking-wider uppercase ${
                  isLeft ? 'text-[#48DFFF]' : 'text-[#F5D0FE]'
                }`}
              >
                {scene.speaker}
              </span>
            </div>
            <span className="font-tech text-[10px] sm:text-xs text-[#CBD5E1] shrink-0 tracking-widest">
              COMM-LINK // {isLeft ? 'CH-01' : 'CH-02'}
            </span>
          </div>
          <div className="font-body text-[13px] sm:text-sm lg:text-base leading-relaxed text-[#FFFFFF] min-h-[44px]">
            <MathText text={displayedText} />
            {isTyping && (
              <span className="inline-block w-1.5 sm:w-2 h-3.5 sm:h-4 ml-1 bg-[#48DFFF] animate-pulse align-middle" />
            )}
          </div>
        </div>

        {!isLeft && (
          <img
            src={scene.char || '/assets/kaela-terbang.png'}
            alt={scene.speaker}
            className="hidden lg:block w-28 h-28 holo-card border-2 border-[#D946EF] bg-[#0B1426] object-cover object-top shadow-[0_0_24px_rgba(217,70,239,0.3)] flex-shrink-0"
          />
        )}
      </div>

      <div className="relative z-40 shrink-0 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:pb-4 pt-1 flex justify-center pointer-events-none">
        <span className="text-white/85 bg-[#070E1C]/80 border border-[#48DFFF]/30 px-3.5 py-0.5 holo-card text-[10px] lg:text-xs font-tech tracking-widest animate-pulse">
          {isTyping ? 'KLIK LAYAR UNTUK PERCEPAT TEKS' : 'KLIK LAYAR UNTUK MELANJUTKAN'}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// KOMPONEN UTAMA CERITA & MATERI (/story/:id)
// ============================================================================

type Sector1CompletedMap = {
  segitiga45?: boolean;
  segitiga3060_split?: boolean;
  segitiga3060_values?: boolean;
};

export const StoryLevel: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const [currentStep, setCurrentStep] = useState<number>(() =>
    readStorageStep('trigoverse_s1_step', sektor1Sequence.length)
  );
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const typewriterTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Status penyelesaian modul interaktif Sektor 1 agar tersimpan & tampilkan tombol LANJUTKAN
  const [s1MateriDone, setS1MateriDone] = useState<Sector1CompletedMap>(() =>
    readStorageJson<Sector1CompletedMap>('trigoverse_s1_completed', {})
  );

  // Permainan radar
  const [angle, setAngle] = useState<number>(120);
  const [mode, setMode] = useState<'SIN' | 'COS'>('SIN');
  const [scanStatusMsg, setScanStatusMsg] = useState<string>('Atur fungsi dan sudut θ, lalu tekan Pindai Sinyal.');
  const [scanHintMsg, setScanHintMsg] = useState<string | null>(null);
  const [scanStatusAlert, setScanStatusAlert] = useState<boolean>(false);
  const [scanShakeKey, setScanShakeKey] = useState<number>(0);
  const [wrongScanMarker, setWrongScanMarker] = useState<WrongScanMarker | null>(null);
  
  const initialTargets = [
    { mode: 'SIN' as const, k: 0.5, kText: HALF_FRACTION_TOKEN, mathText: `sin(θ) = ${HALF_FRACTION_TOKEN}`, found: false, name: 'ALPHA' },
    { mode: 'COS' as const, k: 0.5, kText: HALF_FRACTION_TOKEN, mathText: `cos(θ) = ${HALF_FRACTION_TOKEN}`, found: false, name: 'BETA' },
    { mode: 'SIN' as const, k: 1.0, kText: '1', mathText: 'sin(θ) = 1', found: false, name: 'GAMMA' },
  ];
  const [radarTargets, setRadarTargets] = useState(() => {
    const savedFound = readStorageJson<boolean[]>('trigoverse_s1_radar_targets', []);
    return initialTargets.map((target, idx) => ({
      ...target,
      found: Array.isArray(savedFound) && typeof savedFound[idx] === 'boolean' ? savedFound[idx] : false,
    }));
  });
  const currentTargetIndex = radarTargets.findIndex(t => !t.found);
  const currentTarget = currentTargetIndex !== -1 ? radarTargets[currentTargetIndex] : null;
  const isSimulationComplete = currentTargetIndex === -1;

  // Refs stabil untuk animasi kanvas 60fps tanpa reset saat slider digeser
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const angleRef = useRef<number>(angle);
  const modeRef = useRef<'SIN' | 'COS'>(mode);
  const currentTargetRef = useRef(currentTarget);
  const wrongScanMarkerRef = useRef<WrongScanMarker | null>(wrongScanMarker);

  angleRef.current = angle;
  modeRef.current = mode;
  currentTargetRef.current = currentTarget;
  wrongScanMarkerRef.current = wrongScanMarker;

  // State Hologram Segitiga 1 (45°-45°-90°)
  const [s45Answers, setS45Answers] = useState<Segitiga45Fields>(() => {
    const saved = readStorageJson<Partial<Segitiga45Fields>>('trigoverse_s1_s45_answers', {});
    return { ...initialSegitiga45Answers, ...saved };
  });
  const [s45Status, setS45Status] = useState<Partial<Record<keyof Segitiga45Fields, 'ok' | 'err'>>>(() =>
    s1MateriDone.segitiga45 ? buildAllOkStatus(initialSegitiga45Answers) : {}
  );
  const [activeS45Field, setActiveS45Field] = useState<keyof Segitiga45Fields>('miring');
  const [s45Hint, setS45Hint] = useState<string | null>(null);
  const [s45ShakeKey, setS45ShakeKey] = useState<number>(0);
  const s45InputRefs = useRef<Partial<Record<keyof Segitiga45Fields, HTMLInputElement | null>>>({});

  // State Hologram Segitiga 2 — Tahap 1
  const [splitInput, setSplitInput] = useState<string>(() => {
    try {
      return localStorage.getItem('trigoverse_s1_split_input') ?? '';
    } catch {
      return '';
    }
  });
  const [splitStatus, setSplitStatus] = useState<'ok' | 'err' | undefined>(() =>
    s1MateriDone.segitiga3060_split ? 'ok' : undefined
  );
  const [splitHint, setSplitHint] = useState<string | null>(null);
  const [splitShakeKey, setSplitShakeKey] = useState<number>(0);
  const splitInputRef = useRef<HTMLInputElement | null>(null);

  // State Hologram Segitiga 2 — Tahap 2
  const [s3060Answers, setS3060Answers] = useState<Segitiga3060Fields>(() => {
    const saved = readStorageJson<Partial<Segitiga3060Fields>>('trigoverse_s1_s3060_answers', {});
    return { ...initialSegitiga3060Answers, ...saved };
  });
  const [s3060Status, setS3060Status] = useState<Partial<Record<keyof Segitiga3060Fields, 'ok' | 'err'>>>(() =>
    s1MateriDone.segitiga3060_values ? buildAllOkStatus(initialSegitiga3060Answers) : {}
  );
  const [activeS3060Field, setActiveS3060Field] = useState<keyof Segitiga3060Fields>('sin60Num1');
  const [s3060Hint, setS3060Hint] = useState<string | null>(null);
  const [s3060ShakeKey, setS3060ShakeKey] = useState<number>(0);
  const s3060InputRefs = useRef<Partial<Record<keyof Segitiga3060Fields, HTMLInputElement | null>>>({});

  // State inspeksi interaktif Pola Cepat (cheatcode)
  const [selectedCheatIdx, setSelectedCheatIdx] = useState<number | null>(null);

  const isSectorOne = !id || id === '1';
  const currentScene = sektor1Sequence[currentStep];

  useEffect(() => {
    playBgm('/assets/bgm-exploration.mp3');
  }, []);

  useEffect(() => {
    if (!isSectorOne) return;
    writeStorageValue('trigoverse_s1_step', String(currentStep));
  }, [isSectorOne, currentStep]);

  useEffect(() => {
    if (!isSectorOne) return;
    writeStorageValue('trigoverse_s1_completed', JSON.stringify(s1MateriDone));
  }, [isSectorOne, s1MateriDone]);

  useEffect(() => {
    if (!isSectorOne) return;
    writeStorageValue('trigoverse_s1_radar_targets', JSON.stringify(radarTargets.map((t) => t.found)));
  }, [isSectorOne, radarTargets]);

  useEffect(() => {
    if (!isSectorOne) return;
    writeStorageValue('trigoverse_s1_s45_answers', JSON.stringify(s45Answers));
  }, [isSectorOne, s45Answers]);

  useEffect(() => {
    if (!isSectorOne) return;
    writeStorageValue('trigoverse_s1_split_input', splitInput);
  }, [isSectorOne, splitInput]);

  useEffect(() => {
    if (!isSectorOne) return;
    writeStorageValue('trigoverse_s1_s3060_answers', JSON.stringify(s3060Answers));
  }, [isSectorOne, s3060Answers]);

  useEffect(() => {
    if (!isSectorOne) return;
    if (currentScene.type === 'materi') {
      playSfx('holo-open');
    } else if (currentScene.type === 'simulation') {
      playSfx('comm-open');
    }
  }, [isSectorOne, currentStep, currentScene.type]);

  useEffect(() => {
    if (!isSectorOne || currentScene.type !== 'dialogue') return;
    setIsTyping(true);
    setDisplayedText('');
    let charIndex = 0;
    let tickStep = 0;
    const speed = 20; 
    const fullText = currentScene.text || '';

    const typeNextChar = () => {
      if (charIndex < fullText.length) {
        const specialToken = MATH_TOKEN_LIST.find(token =>
          fullText.startsWith(token, charIndex)
        );
        charIndex += specialToken?.length ?? 1;
        tickStep++;
        if (tickStep % 3 === 1) {
          playSfx('typewriter');
        }
        setDisplayedText(fullText.slice(0, charIndex));
        typewriterTimeoutRef.current = setTimeout(typeNextChar, speed);
      } else {
        setIsTyping(false);
      }
    };

    typewriterTimeoutRef.current = setTimeout(typeNextChar, speed);
    return () => {
      if (typewriterTimeoutRef.current) clearTimeout(typewriterTimeoutRef.current);
    };
  }, [isSectorOne, currentStep, currentScene]);

  const advanceStory = () => {
    if (currentStep < sektor1Sequence.length - 1) {
      setCurrentStep(prev => prev + 1);
      setS45Status({});
      setS45Hint(null);
      setActiveS45Field('miring');
      setSplitStatus(undefined);
      setSplitHint(null);
      setS3060Status({});
      setS3060Hint(null);
      setActiveS3060Field('sin60Num1');
      setSelectedCheatIdx(null);
    } else {
      const saved = Number(localStorage.getItem('trigoverse_progress')) || 1;
      if (saved < 2) localStorage.setItem('trigoverse_progress', '2');
      clearStorageKeys(SECTOR1_STORAGE_KEYS);
      navigate('/map');
    }
  };

  const handleScreenClick = () => {
    playBgm('/assets/bgm-exploration.mp3');
    if (currentScene.type === 'dialogue') {
      playSfx('dialogue-next');
      if (isTyping) {
        if (typewriterTimeoutRef.current) clearTimeout(typewriterTimeoutRef.current);
        setDisplayedText(currentScene.text || '');
        setIsTyping(false);
      } else {
        advanceStory();
      }
    }
  };

  const adjustAngle = (delta: number) => {
    setAngle(prev => Math.min(360, Math.max(0, prev + delta)));
    playSfx('angle-tick');
    if (scanStatusAlert) setScanStatusAlert(false);
  };

  // === HANDLER SEGITIGA 45° ===
  const updateS45Field = (field: keyof Segitiga45Fields, value: string) => {
    setS45Answers(prev => ({ ...prev, [field]: value }));
    if (s45Status[field]) setS45Status(prev => ({ ...prev, [field]: undefined }));
    if (s45Hint) setS45Hint(null);
    if (s1MateriDone.segitiga45) {
      setS1MateriDone(prev => ({ ...prev, segitiga45: false }));
    }
  };

  const toggleRootS45 = () => {
    playSfx('symbol-tap');
    const cur = s45Answers[activeS45Field];
    const next = cur.startsWith('√') ? cur.slice(1) : '√' + cur;
    updateS45Field(activeS45Field, next);
    setTimeout(() => s45InputRefs.current[activeS45Field]?.focus(), 10);
  };

  const handleS45Submit = () => {
    const isRoot2 = (val: string) => val.replace(/\s+/g, '') === '√2';
    const nextStatus: Record<keyof Segitiga45Fields, 'ok' | 'err'> = {
      miring: isRoot2(s45Answers.miring) ? 'ok' : 'err',
      sinDen1: isRoot2(s45Answers.sinDen1) ? 'ok' : 'err',
      sinDen2: isRoot2(s45Answers.sinDen2) ? 'ok' : 'err',
      sinRatNum: isRoot2(s45Answers.sinRatNum) ? 'ok' : 'err',
      sinRatDen: isRoot2(s45Answers.sinRatDen) ? 'ok' : 'err',
      sinFinalNum: isRoot2(s45Answers.sinFinalNum) ? 'ok' : 'err',
      sinFinalDen: s45Answers.sinFinalDen.replace(/\s+/g, '') === '2' ? 'ok' : 'err',
      cosDen1: isRoot2(s45Answers.cosDen1) ? 'ok' : 'err',
      cosDen2: isRoot2(s45Answers.cosDen2) ? 'ok' : 'err',
      cosRatNum: isRoot2(s45Answers.cosRatNum) ? 'ok' : 'err',
      cosRatDen: isRoot2(s45Answers.cosRatDen) ? 'ok' : 'err',
      cosFinalNum: isRoot2(s45Answers.cosFinalNum) ? 'ok' : 'err',
      cosFinalDen: s45Answers.cosFinalDen.replace(/\s+/g, '') === '2' ? 'ok' : 'err',
    };

    setS45Status(nextStatus);
    if (!Object.values(nextStatus).includes('err')) {
      playSfx('quiz-success');
      setS45Hint(null);
      setS1MateriDone(prev => ({ ...prev, segitiga45: true }));
      return;
    }

    playSfx('error');
    setS1MateriDone(prev => ({ ...prev, segitiga45: false }));
    setS45ShakeKey(prev => prev + 1);
    if (nextStatus.miring === 'err') {
      setS45Hint('Bantuan: Gunakan Teorema Pythagoras c² = a² + b² dengan kedua sisi siku-siku a = 1 dan b = 1, lalu tarik akarnya.');
    } else if (
      nextStatus.sinDen1 === 'err' ||
      nextStatus.sinDen2 === 'err' ||
      nextStatus.cosDen1 === 'err' ||
      nextStatus.cosDen2 === 'err'
    ) {
      setS45Hint('Bantuan: Substitusikan panjang sisi Depan = 1, Samping = 1, dan Miring = panjang sisi miring yang baru kamu temukan.');
    } else if (
      nextStatus.sinRatNum === 'err' ||
      nextStatus.sinRatDen === 'err' ||
      nextStatus.cosRatNum === 'err' ||
      nextStatus.cosRatDen === 'err'
    ) {
      setS45Hint('Bantuan: Untuk merasionalkan penyebut berbentuk akar, kalikan pecahan dengan penyebut dibagi dirinya sendiri agar nilainya tetap 1.');
    } else {
      setS45Hint('Bantuan: Kalikan pembilang dengan pembilang (1 × bentuk akar), dan ingat bahwa perkalian dua akar kembar menghilangkan tanda akarnya.');
    }
  };

  // === HANDLER SEGITIGA 30°-60°-90° TAHAP 1 ===
  const toggleRootSplit = () => {
    playSfx('symbol-tap');
    const next = splitInput.startsWith('√') ? splitInput.slice(1) : '√' + splitInput;
    setSplitInput(next);
    if (splitStatus) setSplitStatus(undefined);
    if (splitHint) setSplitHint(null);
    if (s1MateriDone.segitiga3060_split) {
      setS1MateriDone(prev => ({ ...prev, segitiga3060_split: false }));
    }
    setTimeout(() => splitInputRef.current?.focus(), 10);
  };

  const handleSplitSubmit = () => {
    if (splitInput.replace(/\s+/g, '') === '√3') {
      setSplitStatus('ok');
      setSplitHint(null);
      playSfx('quiz-success');
      setS1MateriDone(prev => ({ ...prev, segitiga3060_split: true }));
    } else {
      playSfx('error');
      setSplitStatus('err');
      setS1MateriDone(prev => ({ ...prev, segitiga3060_split: false }));
      setSplitShakeKey(prev => prev + 1);
      setSplitHint('Bantuan: Perhatikan salah satu segitiga siku-siku hasil pembagian—sisi miringnya = 2 dan alasnya = 1. Gunakan Teorema Pythagoras (sisi miring² = alas² + sisi tegak²).');
    }
  };

  // === HANDLER SEGITIGA 30°-60°-90° TAHAP 2 ===
  const updateS3060Field = (field: keyof Segitiga3060Fields, value: string) => {
    setS3060Answers(prev => ({ ...prev, [field]: value }));
    if (s3060Status[field]) setS3060Status(prev => ({ ...prev, [field]: undefined }));
    if (s3060Hint) setS3060Hint(null);
    if (s1MateriDone.segitiga3060_values) {
      setS1MateriDone(prev => ({ ...prev, segitiga3060_values: false }));
    }
  };

  const toggleRootS3060 = () => {
    playSfx('symbol-tap');
    const cur = s3060Answers[activeS3060Field];
    const next = cur.startsWith('√') ? cur.slice(1) : '√' + cur;
    updateS3060Field(activeS3060Field, next);
    setTimeout(() => s3060InputRefs.current[activeS3060Field]?.focus(), 10);
  };

  const handleS3060Submit = () => {
    const clean = (v: string) => v.replace(/\s+/g, '');
    const isRoot3 = (v: string) => clean(v) === '√3';

    const nextStatus: Record<keyof Segitiga3060Fields, 'ok' | 'err'> = {
      sin60Num1: isRoot3(s3060Answers.sin60Num1) ? 'ok' : 'err',
      sin60FracNum: clean(s3060Answers.sin60FracNum) === '1' ? 'ok' : 'err',
      sin60FracDen: clean(s3060Answers.sin60FracDen) === '2' ? 'ok' : 'err',
      sin60CoefRad: isRoot3(s3060Answers.sin60CoefRad) ? 'ok' : 'err',
      cos30Num1: isRoot3(s3060Answers.cos30Num1) ? 'ok' : 'err',
      cos30Den1: clean(s3060Answers.cos30Den1) === '2' ? 'ok' : 'err',
      cos30FracNum: clean(s3060Answers.cos30FracNum) === '1' ? 'ok' : 'err',
      cos30FracDen: clean(s3060Answers.cos30FracDen) === '2' ? 'ok' : 'err',
      cos30CoefRad: isRoot3(s3060Answers.cos30CoefRad) ? 'ok' : 'err',
      cos60Num: clean(s3060Answers.cos60Num) === '1' ? 'ok' : 'err',
      cos60Den: clean(s3060Answers.cos60Den) === '2' ? 'ok' : 'err',
    };

    setS3060Status(nextStatus);
    if (!Object.values(nextStatus).includes('err')) {
      playSfx('quiz-success');
      setS3060Hint(null);
      setS1MateriDone(prev => ({ ...prev, segitiga3060_values: true }));
      return;
    }

    playSfx('error');
    setS1MateriDone(prev => ({ ...prev, segitiga3060_values: false }));
    setS3060ShakeKey(prev => prev + 1);
    if (
      nextStatus.sin60Num1 === 'err' ||
      nextStatus.sin60FracNum === 'err' ||
      nextStatus.sin60FracDen === 'err' ||
      nextStatus.sin60CoefRad === 'err'
    ) {
      setS3060Hint('Bantuan: Fokus pada sudut 60° di kiri bawah. Sisi "Depan" adalah sisi tegak (√3) di seberang sudut 60°, lalu pisahkan pecahan menjadi (1/penyebut) × pembilang.');
    } else if (
      nextStatus.cos30Num1 === 'err' ||
      nextStatus.cos30Den1 === 'err' ||
      nextStatus.cos30FracNum === 'err' ||
      nextStatus.cos30FracDen === 'err' ||
      nextStatus.cos30CoefRad === 'err'
    ) {
      setS3060Hint('Bantuan: Fokus pada sudut 30° di kanan atas. Sisi "Samping" adalah sisi tegak (√3) yang mengapit sudut 30° (bukan sisi miring 2), lalu tuliskan bentuk koefisien pecahannya.');
    } else {
      setS3060Hint('Bantuan: Fokus pada sudut 60° di kiri bawah. Bandingkan panjang sisi "Samping" yang mengapit sudut 60° dengan panjang sisi "Miring".');
    }
  };

  // ==========================================================================
  // KANVAS GRAFIK RADAR (60FPS STABIL UNTUK HP MAUPUN LAPTOP)
  // ==========================================================================
  useEffect(() => {
    if (!isSectorOne || currentScene.type !== 'simulation') return;
    let rafId = 0;
    
    const renderGraph = () => {
      const canvas = canvasRef.current;
      if (!canvas) {
        rafId = requestAnimationFrame(renderGraph);
        return;
      }

      const rect = canvas.getBoundingClientRect();
      const w = Math.max(180, Math.floor(rect.width || canvas.clientWidth || 320));
      const h = Math.max(180, Math.floor(rect.height || canvas.clientHeight || 255));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.floor(w * dpr);
      const targetH = Math.floor(h * dpr);

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        rafId = requestAnimationFrame(renderGraph);
        return;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isNarrow = w < 380;
      const padLeft = isNarrow ? 28 : 40;
      const padRight = isNarrow ? 12 : 22;
      const padTop = 26;
      const padBottom = 24;
      const plotW = Math.max(20, w - padLeft - padRight);
      const plotH = Math.max(20, h - padTop - padBottom);
      const midY = padTop + plotH / 2;
      
      const time = Date.now();
      const pulse = (Math.sin(time / 260) + 1) / 2;
      const activeMode = modeRef.current;
      const activeAngle = angleRef.current;
      const activeTarget = currentTargetRef.current;

      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(72, 223, 255, 0.12)';
      ctx.lineWidth = 1;
      [0, 90, 180, 270, 360].forEach(deg => {
        const gx = padLeft + (deg / 360) * plotW;
        ctx.beginPath();
        ctx.moveTo(gx, padTop);
        ctx.lineTo(gx, h - padBottom);
        ctx.stroke();
      });
      [-1, -0.5, 0, 0.5, 1].forEach(val => {
        const gy = midY - val * (plotH / 2);
        ctx.beginPath();
        ctx.moveTo(padLeft, gy);
        ctx.lineTo(w - padRight, gy);
        ctx.stroke();
      });

      ctx.beginPath();
      ctx.moveTo(padLeft, padTop);
      ctx.lineTo(padLeft, h - padBottom);
      ctx.moveTo(padLeft, midY);
      ctx.lineTo(w - padRight, midY);
      ctx.strokeStyle = 'rgba(72, 223, 255, 0.55)';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = `600 ${isNarrow ? 9 : 10}px "Share Tech Mono", monospace`;
      ctx.textBaseline = 'middle';

      ctx.textAlign = 'right';
      ctx.fillText('1', padLeft - 5, padTop);
      ctx.fillText('0', padLeft - 5, midY);
      ctx.fillText('−1', padLeft - 5, h - padBottom);

      ctx.textBaseline = 'top';
      [0, 90, 180, 270, 360].forEach(deg => {
        const gx = padLeft + (deg / 360) * plotW;
        ctx.textAlign = deg === 0 ? 'left' : deg === 360 ? 'right' : 'center';
        ctx.fillText(`${deg}°`, gx, midY + 5);
      });

      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';

      const curveColor = activeMode === 'SIN' ? '#48DFFF' : '#D946EF';
      ctx.beginPath();
      for (let x = 0; x <= 360; x += 2) {
        const rad = (x * Math.PI) / 180;
        const val = activeMode === 'SIN' ? Math.sin(rad) : Math.cos(rad);
        const plotX = padLeft + (x / 360) * plotW;
        const plotY = midY - val * (plotH / 2);
        if (x === 0) ctx.moveTo(plotX, plotY);
        else ctx.lineTo(plotX, plotY);
      }
      ctx.strokeStyle = curveColor;
      ctx.lineWidth = 2.6;
      ctx.shadowBlur = 8;
      ctx.shadowColor = curveColor;
      ctx.stroke();
      ctx.shadowBlur = 0;

      if (activeTarget) {
        const targetY = midY - activeTarget.k * (plotH / 2);
        const glowAlpha = 0.25 + pulse * 0.75;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(padLeft, targetY);
        ctx.lineTo(w - padRight, targetY);
        ctx.strokeStyle = `rgba(255, 24, 67, ${0.15 + pulse * 0.35})`;
        ctx.lineWidth = 5 + pulse * 4;
        ctx.shadowBlur = 8 + pulse * 16;
        ctx.shadowColor = '#FF1843';
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(padLeft, targetY);
        ctx.lineTo(w - padRight, targetY);
        ctx.strokeStyle = `rgba(255, 45, 85, ${glowAlpha})`;
        ctx.lineWidth = 2.2 + pulse * 0.8;
        ctx.shadowBlur = 8 + pulse * 14;
        ctx.shadowColor = '#FF1843';
        ctx.stroke();

        const sweepRatio = ((time % 2400) / 2400);
        const sweepX = padLeft + sweepRatio * plotW;
        ctx.beginPath();
        ctx.arc(sweepX, targetY, 3 + pulse * 1.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 215, 225, ${0.45 + pulse * 0.55})`;
        ctx.fill();
        ctx.restore();

        const targetLabel = isNarrow
          ? `TARGET: y = ${activeTarget.kText}`
          : `SASARAN (${activeTarget.mode.toLowerCase()}): y = ${activeTarget.kText}`;
        ctx.font = `600 ${isNarrow ? 9 : 10}px "Inter", sans-serif`;
        const targetLabelW = measureCanvasMathTextWidth(ctx, targetLabel);
        const targetBadgeY = targetY - 22 < 4 ? targetY + 6 : targetY - 22;
        ctx.fillStyle = 'rgba(7, 14, 28, 0.94)';
        ctx.fillRect(padLeft + 5, targetBadgeY, targetLabelW + 10, 19);
        ctx.strokeStyle = `rgba(255, 45, 85, ${0.55 + pulse * 0.45})`;
        ctx.lineWidth = 1.2;
        ctx.strokeRect(padLeft + 5, targetBadgeY, targetLabelW + 10, 19);

        ctx.fillStyle = '#FFFFFF';
        drawCanvasMathText(ctx, targetLabel, padLeft + 10, targetBadgeY + 13);
      }

      const wrongMarker = wrongScanMarkerRef.current;
      if (wrongMarker && wrongMarker.mode === activeMode) {
        const elapsed = time - wrongMarker.timestamp;
        if (elapsed < 3000) {
          const fade = Math.max(0, 1 - elapsed / 3000);
          const wRad = (wrongMarker.angle * Math.PI) / 180;
          const wVal = wrongMarker.mode === 'SIN' ? Math.sin(wRad) : Math.cos(wRad);
          const wx = padLeft + (wrongMarker.angle / 360) * plotW;
          const wy = midY - wVal * (plotH / 2);

          ctx.beginPath();
          ctx.arc(wx, wy, 11 + (1 - fade) * 7, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 45, 85, ${fade * 0.9})`;
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(wx - 5, wy - 5);
          ctx.lineTo(wx + 5, wy + 5);
          ctx.moveTo(wx + 5, wy - 5);
          ctx.lineTo(wx - 5, wy + 5);
          ctx.strokeStyle = `rgba(255, 255, 255, ${fade})`;
          ctx.lineWidth = 2.2;
          ctx.stroke();
        }
      }

      const currentRad = (activeAngle * Math.PI) / 180;
      const currentVal = activeMode === 'SIN' ? Math.sin(currentRad) : Math.cos(currentRad);
      const pointX = padLeft + (activeAngle / 360) * plotW;
      const pointY = midY - currentVal * (plotH / 2);

      ctx.beginPath();
      ctx.moveTo(pointX, midY);
      ctx.lineTo(pointX, pointY);
      ctx.strokeStyle = activeMode === 'SIN' ? 'rgba(72, 223, 255, 0.5)' : 'rgba(217, 70, 239, 0.5)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const isHit = Boolean(
        activeTarget &&
        activeMode === activeTarget.mode &&
        Math.abs(currentVal - activeTarget.k) < 1e-9
      );

      ctx.beginPath();
      ctx.arc(pointX, pointY, isHit ? 6.5 : 5, 0, Math.PI * 2);
      ctx.fillStyle = isHit ? '#48DFFF' : curveColor;
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.3;
      ctx.stroke();

      const pointLabel = `${activeMode.toLowerCase()}(${activeAngle}°) = ${formatTrigValue(activeMode, activeAngle)}`;
      ctx.font = `600 ${isNarrow ? 9 : 10}px "Inter", sans-serif`;
      const labelW = measureCanvasMathTextWidth(ctx, pointLabel) + 10;
      const labelH = 19;
      const labelX = pointX + 8 + labelW > w - 4 ? Math.max(4, pointX - 8 - labelW) : pointX + 8;
      const labelY = pointY - labelH - 6 < 4 ? Math.min(h - labelH - 4, pointY + 8) : pointY - labelH - 6;

      ctx.fillStyle = 'rgba(7, 14, 28, 0.94)';
      ctx.fillRect(labelX, labelY, labelW, labelH);
      ctx.strokeStyle = isHit ? '#48DFFF' : 'rgba(72, 223, 255, 0.6)';
      ctx.lineWidth = 1;
      ctx.strokeRect(labelX, labelY, labelW, labelH);

      ctx.fillStyle = '#FFFFFF';
      drawCanvasMathText(ctx, pointLabel, labelX + 5, labelY + 13);

      rafId = requestAnimationFrame(renderGraph);
    };

    rafId = requestAnimationFrame(renderGraph);
    return () => cancelAnimationFrame(rafId);
  }, [isSectorOne, currentScene.type]);

  if (id === '2') {
    return <SectorTwoStory />;
  }

  if (!isSectorOne && id) {
    return <SectorInProgress sectorId={id} />;
  }

  const triggerWrongScanFeedback = (message: string, hint: string) => {
    playSfx('error');
    setScanStatusAlert(true);
    setScanStatusMsg(message);
    setScanHintMsg(hint);
    setScanShakeKey(prev => prev + 1);
    setWrongScanMarker({ angle, mode, timestamp: Date.now() });
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate([100, 50, 100]);
    }
  };

  const handleScan = () => {
    if (!currentTarget) return;
    playSfx('radar-scan');

    if (mode !== currentTarget.mode) {
      triggerWrongScanFeedback(
        `Fungsi aktif (${mode.toLowerCase()}) belum sesuai dengan target misi.`,
        `Bantuan: Perhatikan label misi di atas grafik. Aktifkan tombol ${currentTarget.mode.toLowerCase()}(θ) terlebih dahulu sebelum memindai.`
      );
      return;
    }

    const hitVal = mode === 'SIN' ? Math.sin((angle * Math.PI) / 180) : Math.cos((angle * Math.PI) / 180);
    
    if (Math.abs(hitVal - currentTarget.k) < 1e-9) {
      playSfx('target-locked');
      const newTargets = [...radarTargets];
      newTargets[currentTargetIndex].found = true;
      setRadarTargets(newTargets);
      setScanStatusAlert(false);
      setScanHintMsg(null);
      setWrongScanMarker(null);

      const remaining = newTargets.filter(t => !t.found).length;
      setScanStatusMsg(
        remaining === 0
          ? 'Semua sasaran ranjau berhasil dikunci!'
          : `Sasaran ${currentTarget.name} terkunci! Lanjutkan pemindaian target berikutnya.`
      );
    } else {
      const hintByTarget =
        currentTarget.mode === 'SIN' && currentTarget.k === 0.5
          ? 'Bantuan: Garis sasaran berada di y = 1/2 (positif). Amati bukit pertama gelombang sin(θ) pada 0°–180° (puncaknya di 90° bernilai 1); cari sudut istimewa saat ketinggian kurva tepat setengah puncak.'
          : currentTarget.mode === 'COS' && currentTarget.k === 0.5
            ? 'Bantuan: Kurva cos(θ) dimulai dari y = 1 saat 0° lalu turun ke y = 0 saat 90°. Cari sudut istimewa di kuadran I (atau simetrinya di kuadran IV) ketika ketinggian gelombang tepat setengah.'
            : 'Bantuan: Garis sasaran berada tepat di puncak tertinggi y = 1. Amati pada sudut istimewa berapa gelombang sin(θ) mencapai puncak tertingginya.';

      triggerWrongScanFeedback(
        `Sudut ${angle}° belum menyentuh garis sasaran merah.`,
        hintByTarget
      );
    }
  };

  // ==========================================================================
  // MENAMPILKAN DIALOG CERITA (RESPONSIF MOBILE + DESKTOP)
  // ==========================================================================
  if (currentScene.type === 'dialogue') {
    const isLeft = currentScene.tail === 'left';
    return (
      <div
        className="w-full h-[100dvh] relative bg-[#070E1C] text-[#FFFFFF] flex flex-col justify-between select-none overflow-hidden cursor-pointer"
        onClick={handleScreenClick}
      >
        <SpaceCyberStyles />
        <img src={currentScene.bg || ''} className="absolute inset-0 w-full h-full object-cover opacity-55 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070E1C] via-[#070E1C]/35 to-transparent pointer-events-none"></div>
        
        {/* HEADER ATAS */}
        <div className="relative z-50 shrink-0 w-full px-3 pt-[max(0.65rem,env(safe-area-inset-top))] pb-1 lg:px-5 lg:pt-5 flex items-center justify-between pointer-events-none">
          <button
            onClick={(e) => {
              e.stopPropagation();
              playSfx('ui-click');
              navigate('/map');
            }}
            className="pointer-events-auto space-btn px-3 py-1.5 lg:px-4 lg:py-2 bg-[#111D32]/95 border border-[#48DFFF]/50 text-[#48DFFF] text-xs font-bold font-ui tracking-wider flex items-center gap-1.5 lg:gap-2 hover:bg-[#48DFFF] hover:text-[#070E1C] cursor-pointer backdrop-blur-md"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>PETA SEKTOR</span>
          </button>

          <div className="pointer-events-auto">
            <AudioToggleButton />
          </div>
        </div>

        {/* PANEL DIALOG BAWAH */}
        <div className="relative z-30 mt-auto w-[95%] max-w-4xl mx-auto flex items-end gap-3 lg:gap-4 pb-1.5">
          {isLeft && (
            <img
              src={currentScene.char || ''}
              className="hidden lg:block w-28 h-28 holo-card border-2 border-[#48DFFF] bg-[#0B1426] object-cover object-top shadow-[0_0_24px_rgba(72,223,255,0.3)] flex-shrink-0"
            />
          )}
          
          <div className={`flex-1 bg-[#091326]/95 backdrop-blur-md text-[#FFFFFF] p-3.5 sm:p-5 lg:p-6 holo-card border relative pointer-events-auto shadow-[0_12px_36px_rgba(7,14,28,0.85)] max-h-[45dvh] overflow-y-auto ${
            isLeft ? 'border-[#48DFFF]/55' : 'border-[#D946EF]/55'
          }`}>
            <HudCorners color={isLeft ? 'cyan' : 'magenta'} />
            <div className="flex items-center justify-between gap-2 border-b border-[#FFFFFF]/15 pb-1.5 mb-2">
              <div className="flex items-center gap-2.5">
                <img
                  src={currentScene.char || ''}
                  alt={currentScene.speaker}
                  className={`lg:hidden w-9 h-9 sm:w-11 sm:h-11 holo-card border bg-[#070E1C] object-cover object-top shrink-0 ${
                    isLeft ? 'border-[#48DFFF]' : 'border-[#D946EF]'
                  }`}
                />
                <span className={`font-heading font-bold text-xs sm:text-sm lg:text-base tracking-wider uppercase ${
                  isLeft ? 'text-[#48DFFF]' : 'text-[#F5D0FE]'
                }`}>
                  {currentScene.speaker}
                </span>
              </div>
              <span className="font-tech text-[10px] sm:text-xs text-[#CBD5E1] shrink-0 tracking-widest">
                COMM-LINK // {isLeft ? 'CH-01' : 'CH-02'}
              </span>
            </div>
            <div className="font-body text-[13px] sm:text-sm lg:text-base leading-relaxed text-[#FFFFFF] min-h-[44px]">
              <MathText text={displayedText} />
              {isTyping && <span className="inline-block w-1.5 sm:w-2 h-3.5 sm:h-4 ml-1 bg-[#48DFFF] animate-pulse align-middle" />}
            </div>
          </div>

          {!isLeft && (
            <img
              src={currentScene.char || ''}
              className="hidden lg:block w-28 h-28 holo-card border-2 border-[#D946EF] bg-[#0B1426] object-cover object-top shadow-[0_0_24px_rgba(217,70,239,0.3)] flex-shrink-0"
            />
          )}
        </div>

        <div className="relative z-40 shrink-0 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:pb-4 pt-1 flex justify-center pointer-events-none">
          <span className="text-white/85 bg-[#070E1C]/80 border border-[#48DFFF]/30 px-3.5 py-0.5 holo-card text-[10px] lg:text-xs font-tech tracking-widest animate-pulse">
            {isTyping ? 'KLIK LAYAR UNTUK PERCEPAT TEKS' : 'KLIK LAYAR UNTUK MELANJUTKAN'}
          </span>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // MENAMPILKAN MATERI & KUIS HOLOGRAM (RESPONSIF MOBILE + MUAT 1 LAYAR DESKTOP)
  // ==========================================================================
  if (currentScene.type === 'materi') {
    const activeShakeKey =
      currentScene.materiType === 'segitiga45'
        ? s45ShakeKey
        : currentScene.materiType === 'segitiga3060_split'
          ? splitShakeKey
          : s3060ShakeKey;

    const hasActiveHint =
      currentScene.materiType === 'segitiga45'
        ? Boolean(s45Hint)
        : currentScene.materiType === 'segitiga3060_split'
          ? Boolean(splitHint)
          : Boolean(s3060Hint);

    return (
      <div className="w-full h-[100dvh] relative space-nebula-bg text-[#FFFFFF] flex items-center justify-center p-2.5 sm:p-3 lg:p-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] select-none overflow-y-auto overflow-x-hidden lg:overflow-hidden">
        <SpaceCyberStyles />
        <SpaceBackground imageSrc={currentScene.bg || '/assets/bg-kabin-hologram1.jpg'} />

        <div
          key={activeShakeKey}
          className={`relative z-10 w-full max-w-6xl h-auto lg:h-full lg:max-h-[690px] my-auto lg:my-0 bg-[#0B1426]/92 backdrop-blur-xl border border-[#48DFFF]/50 p-3 sm:p-4 shadow-[0_0_50px_rgba(72,223,255,0.16)] flex flex-col justify-between overflow-visible lg:overflow-hidden holo-shell ${
            activeShakeKey > 0 && hasActiveHint ? 'trigoverse-shake' : ''
          }`}
        >
          <HoloPanelFX accent={hasActiveHint ? 'red' : 'cyan'} withGrid={false} />
          <HudCorners color="cyan" size="md" />

          {/* HEADER TELEMETRI KOMPAK */}
          <header className="relative z-10 w-full flex items-center justify-between gap-2 border-b border-[#48DFFF]/25 pb-2 mb-2 shrink-0">
            <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
              <div className="w-8 h-8 shrink-0 holo-card bg-[#111D32] border border-[#48DFFF]/50 flex items-center justify-center text-[#48DFFF]">
                <Compass className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-heading font-bold text-xs sm:text-sm lg:text-base tracking-wider text-[#FFFFFF] truncate">
                    AEGIS HOLO-DECK
                  </span>
                  <span className="hidden sm:inline-block px-2 py-0.5 bg-[#3978F6]/25 border border-[#3978F6]/60 text-[#48DFFF] font-tech text-[11px]">
                    SEKTOR 01
                  </span>
                </div>
                <p className="font-tech text-[10px] sm:text-[11px] tracking-wider text-[#CBD5E1] truncate">
                  MODUL ANALISIS TRIGONOMETRI SUDUT ISTIMEWA
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 bg-[#111D32] border border-[#48DFFF]/40 text-xs font-tech text-[#48DFFF]">
                <span className="w-2 h-2 rounded-full bg-[#48DFFF] animate-pulse"></span>
                AKTIF
              </div>
              <AudioToggleButton />
            </div>
          </header>

          <div className="relative z-10 w-full flex-1 flex flex-col items-center justify-center min-h-0 overflow-visible lg:overflow-y-auto">
            
            {/* ================================================================= */}
            {/* HOLOGRAM 1: SEGITIGA 45°-45°-90° (SCI-FI REGISTER HUD)            */}
            {/* ================================================================= */}
            {currentScene.materiType === 'segitiga45' && (
              <div className="w-full h-full flex flex-col justify-between gap-2.5 min-h-0">
                {/* Mission Brief Bar */}
                <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 shrink-0 bg-[#091326]/95 border border-[#48DFFF]/35 holo-card px-3.5 py-2 overflow-hidden">
                  <HudCorners color="cyan" />
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-tech text-[10px] tracking-[0.2em] text-[#48DFFF]">TASK-45 // PYTHAGORAS &amp; RASIONALISASI</span>
                    </div>
                    <h2 className="font-heading text-xs sm:text-sm lg:text-base text-[#FFFFFF] font-bold tracking-wide">
                      Segitiga Siku-Siku Sama Kaki (45°–45°–90°)
                    </h2>
                    <p className="font-body text-xs lg:text-sm text-[#E2E8F0]">
                      Tentukan panjang sisi miring menggunakan Teorema Pythagoras, lalu lengkapi rasionalisasi <span className="text-[#48DFFF] font-semibold">sin(45°)</span> dan <span className="text-[#F5D0FE] font-semibold">cos(45°)</span>.
                    </p>
                  </div>
                  <div className="font-tech text-[11px] sm:text-xs text-[#48DFFF] bg-[#060C18] border border-[#48DFFF]/45 px-2.5 py-1 shrink-0 self-start sm:self-center">
                    SLOT AKTIF: <strong className="uppercase">{activeS45Field}</strong>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 items-stretch flex-1 min-h-0">
                  {/* Viewport Diagram 01 */}
                  <div className="lg:col-span-4 flex flex-col items-center justify-between bg-[#091326]/95 border border-[#48DFFF]/35 p-3 relative holo-card gap-2 overflow-hidden">
                    <div className="pointer-events-none absolute inset-0 space-grid-overlay opacity-20" />
                    <HudCorners color="cyan" />
                    <div className="relative z-10 w-full flex items-center justify-between border-b border-[#48DFFF]/20 pb-1.5 font-tech text-[10px] sm:text-[11px] text-[#CBD5E1]">
                      <span>DIAGRAM 01 // Δ SIKU-SIKU</span>
                      <span className="text-[#48DFFF]">45°–45°–90°</span>
                    </div>

                    <div className="relative z-10 flex-1 flex items-center justify-center w-full min-h-0">
                      <svg viewBox="0 0 130 122" className="w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36">
                        <defs>
                          <linearGradient id="spaceTri45" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#3978F6" stopOpacity="0.34" />
                            <stop offset="100%" stopColor="#48DFFF" stopOpacity="0.16" />
                          </linearGradient>
                        </defs>
                        <polygon points="20,104 108,104 20,16" fill="url(#spaceTri45)" stroke="#48DFFF" strokeWidth="2"/>
                        <rect x="20" y="93" width="11" height="11" fill="none" stroke="#48DFFF" strokeWidth="1.4"/>
                        <path d="M 20 16 L 20 50 A 34 34 0 0 0 44 40 Z" fill="rgba(72,223,255,0.2)" stroke="#48DFFF" strokeWidth="1.5"/>
                        <text x="22.5" y="37" fill="#FFFFFF" fontSize="7.5" fontFamily="Inter, sans-serif" fontWeight="700">45°</text>
                        <text x="9" y="63" fill="#FFFFFF" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight="700">1</text>
                        <text x="62" y="117" fill="#FFFFFF" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight="700">1</text>
                        <line x1="66" y1="60" x2="88" y2="40" stroke="#D946EF" strokeWidth="1.3" strokeDasharray="2,2" />
                        <circle cx="66" cy="60" r="2.6" fill="#D946EF" />
                        <rect x="86" y="28" width="36" height="17" rx="2" fill="#070E1C" stroke="#D946EF" strokeWidth="1.2" />
                        <text x="104" y="39.5" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="Inter, sans-serif" fontWeight="700">c = ?</text>
                      </svg>
                    </div>

                    <div className="relative z-10 w-full flex items-center justify-between gap-2 bg-[#060C18] border border-[#3978F6]/55 holo-card px-3 py-1.5">
                      <span className="font-body text-xs lg:text-sm text-[#FFFFFF] font-semibold">Sisi miring (c):</span>
                      <RadicalInput
                        inputRef={(el) => { s45InputRefs.current.miring = el; }}
                        value={s45Answers.miring}
                        onFocus={() => setActiveS45Field('miring')}
                        onChange={(v) => updateS45Field('miring', v)}
                        isActive={activeS45Field === 'miring'}
                        status={s45Status.miring}
                        placeholder="?"
                        widthClass="w-16"
                      />
                    </div>
                  </div>

                  {/* Register Derivasi sin(45°) & cos(45°) */}
                  <div className="lg:col-span-8 flex flex-col justify-center gap-2.5 bg-[#091326]/95 border border-[#48DFFF]/35 p-3 lg:p-3.5 relative holo-card overflow-hidden">
                    <div className="pointer-events-none absolute inset-0 space-grid-overlay opacity-20" />
                    <HudCorners color="cyan" />

                    <div className="relative z-10 flex items-center justify-between font-tech text-[10px] sm:text-[11px] text-[#CBD5E1] border-b border-[#48DFFF]/20 pb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#48DFFF] animate-pulse" />
                        <span>DERIVATION-MATRIX // RASIONALISASI PENYEBUT</span>
                      </div>
                      <button
                        type="button"
                        onClick={toggleRootS45}
                        className="lg:hidden space-btn bg-[#3978F6]/30 text-[#FFFFFF] font-body font-bold text-[11px] px-2.5 py-1 border border-[#48DFFF]/70 cursor-pointer inline-flex items-center gap-1"
                      >
                        <span>+ Akar</span>
                        <MathSqrt>n</MathSqrt>
                      </button>
                    </div>

                    {/* MODUL REGISTER 01: sin(45°) */}
                    <div className="relative z-10 bg-[#070F1F]/95 border border-[#48DFFF]/40 holo-card p-2.5 sm:p-3">
                      <HudCorners color="cyan" />
                      <div className="flex items-center justify-between gap-2 pb-1.5 mb-2 border-b border-[#48DFFF]/20">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 bg-[#48DFFF]/15 border border-[#48DFFF]/50 text-[#48DFFF] font-heading font-bold text-xs sm:text-sm tracking-wider">
                            sin(45°)
                          </span>
                          <span className="font-tech text-[10px] text-[#BAE6FD] tracking-widest">
                            REG-01 // SINUS
                          </span>
                        </div>
                        <span className="font-tech text-[10px] text-[#48DFFF]">DEPAN / MIRING</span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-2.5 sm:gap-2 font-body text-xs lg:text-sm text-[#FFFFFF]">
                        <MathFraction top="Depan" bottom="Miring" lineClassName="border-[#FFFFFF]/80" />
                        <span className="text-[#E2E8F0]">=</span>

                        <div className="inline-flex flex-col items-center leading-none">
                          <span className="border-b-[1.5px] border-[#FFFFFF]/80 px-2 pb-1 font-bold">1</span>
                          <div className="mt-1">
                            <RadicalInput
                              inputRef={(el) => { s45InputRefs.current.sinDen1 = el; }}
                              value={s45Answers.sinDen1}
                              onFocus={() => setActiveS45Field('sinDen1')}
                              onChange={(v) => updateS45Field('sinDen1', v)}
                              isActive={activeS45Field === 'sinDen1'}
                              status={s45Status.sinDen1}
                            />
                          </div>
                        </div>

                        <span className="text-[#E2E8F0]">=</span>

                        <div className="inline-flex items-center gap-1.5">
                          <div className="inline-flex flex-col items-center leading-none">
                            <span className="border-b-[1.5px] border-[#FFFFFF]/80 px-2 pb-1 font-bold">1</span>
                            <div className="mt-1">
                              <RadicalInput
                                inputRef={(el) => { s45InputRefs.current.sinDen2 = el; }}
                                value={s45Answers.sinDen2}
                                onFocus={() => setActiveS45Field('sinDen2')}
                                onChange={(v) => updateS45Field('sinDen2', v)}
                                isActive={activeS45Field === 'sinDen2'}
                                status={s45Status.sinDen2}
                              />
                            </div>
                          </div>

                          <span className="text-[#48DFFF] font-bold">×</span>

                          <div className="inline-flex flex-col items-center leading-none gap-1">
                            <RadicalInput
                              inputRef={(el) => { s45InputRefs.current.sinRatNum = el; }}
                              value={s45Answers.sinRatNum}
                              onFocus={() => setActiveS45Field('sinRatNum')}
                              onChange={(v) => updateS45Field('sinRatNum', v)}
                              isActive={activeS45Field === 'sinRatNum'}
                              status={s45Status.sinRatNum}
                            />
                            <span className="w-full border-t-[1.5px] border-[#FFFFFF]/80"></span>
                            <RadicalInput
                              inputRef={(el) => { s45InputRefs.current.sinRatDen = el; }}
                              value={s45Answers.sinRatDen}
                              onFocus={() => setActiveS45Field('sinRatDen')}
                              onChange={(v) => updateS45Field('sinRatDen', v)}
                              isActive={activeS45Field === 'sinRatDen'}
                              status={s45Status.sinRatDen}
                            />
                          </div>
                        </div>

                        <span className="text-[#E2E8F0]">=</span>

                        <div className="inline-flex flex-col items-center leading-none gap-1 bg-[#48DFFF]/10 p-1 holo-card border border-[#48DFFF]/45">
                          <RadicalInput
                            inputRef={(el) => { s45InputRefs.current.sinFinalNum = el; }}
                            value={s45Answers.sinFinalNum}
                            onFocus={() => setActiveS45Field('sinFinalNum')}
                            onChange={(v) => updateS45Field('sinFinalNum', v)}
                            isActive={activeS45Field === 'sinFinalNum'}
                            status={s45Status.sinFinalNum}
                          />
                          <span className="w-full border-t-[1.5px] border-[#FFFFFF]/80"></span>
                          <RadicalInput
                            inputRef={(el) => { s45InputRefs.current.sinFinalDen = el; }}
                            value={s45Answers.sinFinalDen}
                            onFocus={() => setActiveS45Field('sinFinalDen')}
                            onChange={(v) => updateS45Field('sinFinalDen', v)}
                            isActive={activeS45Field === 'sinFinalDen'}
                            status={s45Status.sinFinalDen}
                          />
                        </div>
                      </div>
                    </div>

                    {/* MODUL REGISTER 02: cos(45°) */}
                    <div className="relative z-10 bg-[#070F1F]/95 border border-[#D946EF]/40 holo-card p-2.5 sm:p-3">
                      <HudCorners color="magenta" />
                      <div className="flex items-center justify-between gap-2 pb-1.5 mb-2 border-b border-[#D946EF]/20">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 bg-[#D946EF]/15 border border-[#D946EF]/50 text-[#F5D0FE] font-heading font-bold text-xs sm:text-sm tracking-wider">
                            cos(45°)
                          </span>
                          <span className="font-tech text-[10px] text-[#F5D0FE] tracking-widest">
                            REG-02 // KOSINUS
                          </span>
                        </div>
                        <span className="font-tech text-[10px] text-[#F5D0FE]">SAMPING / MIRING</span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-2.5 sm:gap-2 font-body text-xs lg:text-sm text-[#FFFFFF]">
                        <MathFraction top="Samping" bottom="Miring" lineClassName="border-[#FFFFFF]/80" />
                        <span className="text-[#E2E8F0]">=</span>

                        <div className="inline-flex flex-col items-center leading-none">
                          <span className="border-b-[1.5px] border-[#FFFFFF]/80 px-2 pb-1 font-bold">1</span>
                          <div className="mt-1">
                            <RadicalInput
                              inputRef={(el) => { s45InputRefs.current.cosDen1 = el; }}
                              value={s45Answers.cosDen1}
                              onFocus={() => setActiveS45Field('cosDen1')}
                              onChange={(v) => updateS45Field('cosDen1', v)}
                              isActive={activeS45Field === 'cosDen1'}
                              status={s45Status.cosDen1}
                            />
                          </div>
                        </div>

                        <span className="text-[#E2E8F0]">=</span>

                        <div className="inline-flex items-center gap-1.5">
                          <div className="inline-flex flex-col items-center leading-none">
                            <span className="border-b-[1.5px] border-[#FFFFFF]/80 px-2 pb-1 font-bold">1</span>
                            <div className="mt-1">
                              <RadicalInput
                                inputRef={(el) => { s45InputRefs.current.cosDen2 = el; }}
                                value={s45Answers.cosDen2}
                                onFocus={() => setActiveS45Field('cosDen2')}
                                onChange={(v) => updateS45Field('cosDen2', v)}
                                isActive={activeS45Field === 'cosDen2'}
                                status={s45Status.cosDen2}
                              />
                            </div>
                          </div>

                          <span className="text-[#F5D0FE] font-bold">×</span>

                          <div className="inline-flex flex-col items-center leading-none gap-1">
                            <RadicalInput
                              inputRef={(el) => { s45InputRefs.current.cosRatNum = el; }}
                              value={s45Answers.cosRatNum}
                              onFocus={() => setActiveS45Field('cosRatNum')}
                              onChange={(v) => updateS45Field('cosRatNum', v)}
                              isActive={activeS45Field === 'cosRatNum'}
                              status={s45Status.cosRatNum}
                            />
                            <span className="w-full border-t-[1.5px] border-[#FFFFFF]/80"></span>
                            <RadicalInput
                              inputRef={(el) => { s45InputRefs.current.cosRatDen = el; }}
                              value={s45Answers.cosRatDen}
                              onFocus={() => setActiveS45Field('cosRatDen')}
                              onChange={(v) => updateS45Field('cosRatDen', v)}
                              isActive={activeS45Field === 'cosRatDen'}
                              status={s45Status.cosRatDen}
                            />
                          </div>
                        </div>

                        <span className="text-[#E2E8F0]">=</span>

                        <div className="inline-flex flex-col items-center leading-none gap-1 bg-[#D946EF]/10 p-1 holo-card border border-[#D946EF]/45">
                          <RadicalInput
                            inputRef={(el) => { s45InputRefs.current.cosFinalNum = el; }}
                            value={s45Answers.cosFinalNum}
                            onFocus={() => setActiveS45Field('cosFinalNum')}
                            onChange={(v) => updateS45Field('cosFinalNum', v)}
                            isActive={activeS45Field === 'cosFinalNum'}
                            status={s45Status.cosFinalNum}
                          />
                          <span className="w-full border-t-[1.5px] border-[#FFFFFF]/80"></span>
                          <RadicalInput
                            inputRef={(el) => { s45InputRefs.current.cosFinalDen = el; }}
                            value={s45Answers.cosFinalDen}
                            onFocus={() => setActiveS45Field('cosFinalDen')}
                            onChange={(v) => updateS45Field('cosFinalDen', v)}
                            isActive={activeS45Field === 'cosFinalDen'}
                            status={s45Status.cosFinalDen}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* BARIS KONTROL & BANTUAN HUD */}
                <div className={`relative shrink-0 flex flex-wrap items-center justify-between gap-2.5 holo-card border px-3 py-2 transition-colors ${
                  s1MateriDone.segitiga45
                    ? 'border-emerald-400 bg-emerald-950/50'
                    : s45Hint
                      ? 'border-[#FF2D55] bg-[#2D0D1A]'
                      : 'border-[#48DFFF]/35 bg-[#091326]/95'
                }`}>
                  <HudCorners color={s1MateriDone.segitiga45 ? 'emerald' : s45Hint ? 'red' : 'cyan'} />
                  <div className="flex items-center gap-2.5 flex-1 min-w-[200px]">
                    <button
                      type="button"
                      onClick={toggleRootS45}
                      className="space-btn shrink-0 bg-[#3978F6]/25 hover:bg-[#48DFFF] text-[#FFFFFF] hover:text-[#070E1C] font-body font-bold text-xs lg:text-sm px-3 py-1.5 border border-[#48DFFF]/70 cursor-pointer inline-flex items-center gap-1"
                    >
                      <span>Simbol</span>
                      <MathSqrt>n</MathSqrt>
                    </button>
                    {s1MateriDone.segitiga45 ? (
                      <span className="font-body font-semibold text-xs lg:text-sm text-emerald-200">
                        ✓ Semua perhitungan benar! Klik <strong>LANJUTKAN</strong> untuk meneruskan misi.
                      </span>
                    ) : s45Hint ? (
                      <div className="flex items-start gap-2 font-body text-xs lg:text-sm text-[#FFFFFF] leading-snug">
                        <HelpCircle className="w-4 h-4 text-[#FF6B8B] shrink-0 mt-0.5" />
                        <span>{s45Hint}</span>
                      </div>
                    ) : (
                      <span className="font-body text-xs lg:text-sm text-[#E2E8F0]">
                        Klik kotak input lalu tekan tombol simbol akar jika diperlukan.
                      </span>
                    )}
                  </div>

                  {s1MateriDone.segitiga45 ? (
                    <button
                      type="button"
                      onClick={() => {
                        playSfx('ui-click');
                        advanceStory();
                      }}
                      className="space-btn shrink-0 w-full sm:w-auto justify-center bg-emerald-400 hover:bg-[#FFFFFF] text-[#070E1C] font-ui text-xs lg:text-sm px-6 py-2 font-bold tracking-wider cursor-pointer shadow-[0_0_20px_rgba(52,211,153,0.5)] flex items-center gap-1.5 animate-pulse"
                    >
                      LANJUTKAN <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleS45Submit}
                      className="space-btn shrink-0 w-full sm:w-auto bg-[#48DFFF] hover:bg-[#FFFFFF] text-[#070E1C] font-ui text-xs lg:text-sm px-6 py-2 font-bold tracking-wider cursor-pointer shadow-[0_0_18px_rgba(72,223,255,0.3)]"
                    >
                      PERIKSA JAWABAN
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* ================================================================= */}
            {/* HOLOGRAM 2A: SEGITIGA SAMA SISI DIBAGI DUA (SCI-FI HUD)           */}
            {/* ================================================================= */}
            {currentScene.materiType === 'segitiga3060_split' && (
              <div className="w-full h-full flex flex-col justify-between gap-2.5 min-h-0">
                <div className="relative flex items-center justify-between shrink-0 bg-[#091326]/95 border border-[#48DFFF]/35 holo-card px-3.5 py-2">
                  <HudCorners color="cyan" />
                  <div>
                    <div className="font-tech text-[10px] tracking-[0.2em] text-[#48DFFF] mb-0.5">
                      TASK-3060-A // PEMBAGIAN SIMETRI
                    </div>
                    <h2 className="font-heading text-xs sm:text-sm lg:text-base text-[#FFFFFF] font-bold tracking-wide">
                      Pembagian Segitiga Sama Sisi (30°–60°–90°) — Tahap 1
                    </h2>
                    <p className="font-body text-xs lg:text-sm text-[#E2E8F0]">
                      Segitiga sama sisi bersisi <strong className="text-[#48DFFF]">2</strong> dibagi dua tepat di tengah menjadi dua segitiga siku-siku.
                    </p>
                  </div>
                  <span className="font-tech text-xs text-[#48DFFF] border border-[#48DFFF]/45 bg-[#060C18] px-2.5 py-1 hidden sm:inline">
                    DIAGRAM 02A
                  </span>
                </div>

                <div className="relative flex-1 grid grid-cols-1 lg:grid-cols-11 gap-2.5 items-stretch bg-[#091326]/95 border border-[#48DFFF]/35 p-3 holo-card min-h-0 overflow-hidden">
                  <div className="pointer-events-none absolute inset-0 space-grid-overlay opacity-20" />
                  <HudCorners color="cyan" />

                  {/* Tahap Sebelum Dibagi */}
                  <div className="relative z-10 lg:col-span-4 flex flex-col items-center justify-between bg-[#070F1F]/90 border border-[#48DFFF]/30 holo-card p-2.5">
                    <HudCorners color="cyan" />
                    <div className="w-full flex items-center justify-between font-tech text-[10px] text-[#BAE6FD] border-b border-[#48DFFF]/20 pb-1">
                      <span>STAGE-01 // SAMA SISI</span>
                      <span className="text-[#48DFFF]">SISI = 2</span>
                    </div>
                    <svg viewBox="0 0 150 130" className="w-32 h-28 sm:w-36 sm:h-32 lg:w-44 lg:h-36 my-auto">
                      <polygon points="75,16 20,108 130,108" fill="rgba(57, 120, 246, 0.28)" stroke="#48DFFF" strokeWidth="2.2" />
                      <text x="35" y="64" fill="#FFFFFF" fontSize="13.5" fontFamily="Inter, sans-serif" fontWeight="700">2</text>
                      <text x="107" y="64" fill="#FFFFFF" fontSize="13.5" fontFamily="Inter, sans-serif" fontWeight="700">2</text>
                      <text x="71" y="123" fill="#FFFFFF" fontSize="13.5" fontFamily="Inter, sans-serif" fontWeight="700">2</text>
                    </svg>
                  </div>

                  {/* Operator Transformasi */}
                  <div className="relative z-10 lg:col-span-3 flex flex-col items-center justify-center text-center gap-1.5">
                    <span className="font-tech text-[10px] tracking-widest text-[#F5D0FE] px-2 py-0.5 bg-[#D946EF]/15 border border-[#D946EF]/45">
                      BISECT // 1:2
                    </span>
                    <p className="font-body font-semibold text-xs sm:text-sm lg:text-base text-[#FFFFFF] leading-snug">
                      Bagi dua segitiga tersebut
                    </p>
                    <div className="flex items-center gap-1 text-[#48DFFF] rotate-90 lg:rotate-0 my-1 lg:my-0">
                      <span className="h-[2px] w-10 lg:w-20 bg-[#48DFFF]"></span>
                      <ChevronRight className="w-5 h-5 -ml-2" />
                    </div>
                  </div>

                  {/* Tahap Sesudah Dibagi */}
                  <div className="relative z-10 lg:col-span-4 flex flex-col items-center justify-between bg-[#070F1F]/90 border border-[#D946EF]/35 holo-card p-2.5">
                    <HudCorners color="magenta" />
                    <div className="w-full flex items-center justify-between font-tech text-[10px] text-[#F5D0FE] border-b border-[#D946EF]/20 pb-1">
                      <span>STAGE-02 // SIKU-SIKU</span>
                      <span className="text-[#F5D0FE]">ALAS = 1</span>
                    </div>
                    <svg viewBox="0 0 150 130" className="w-32 h-28 sm:w-36 sm:h-32 lg:w-44 lg:h-36 my-auto">
                      <polygon points="75,16 20,108 130,108" fill="rgba(57, 120, 246, 0.28)" stroke="#48DFFF" strokeWidth="2.2" />
                      <line x1="75" y1="16" x2="75" y2="108" stroke="#D946EF" strokeWidth="2.2" />
                      <rect x="75" y="99" width="9" height="9" fill="none" stroke="#48DFFF" strokeWidth="1.3" />
                      <text x="35" y="64" fill="#FFFFFF" fontSize="13.5" fontFamily="Inter, sans-serif" fontWeight="700">2</text>
                      <text x="107" y="64" fill="#FFFFFF" fontSize="13.5" fontFamily="Inter, sans-serif" fontWeight="700">2</text>
                      <text x="45" y="123" fill="#FFFFFF" fontSize="13.5" fontFamily="Inter, sans-serif" fontWeight="700">1</text>
                      <text x="99" y="123" fill="#FFFFFF" fontSize="13.5" fontFamily="Inter, sans-serif" fontWeight="700">1</text>
                    </svg>
                  </div>
                </div>

                <div className={`relative shrink-0 flex flex-col gap-1.5 holo-card border px-3 py-2 transition-colors ${
                  s1MateriDone.segitiga3060_split
                    ? 'border-emerald-400 bg-emerald-950/50'
                    : splitHint
                      ? 'border-[#FF2D55] bg-[#2D0D1A]'
                      : 'border-[#48DFFF]/35 bg-[#091326]/95'
                }`}>
                  <HudCorners color={s1MateriDone.segitiga3060_split ? 'emerald' : splitHint ? 'red' : 'cyan'} />
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={toggleRootSplit}
                        className="space-btn bg-[#3978F6]/25 hover:bg-[#48DFFF] text-[#FFFFFF] hover:text-[#070E1C] font-body font-bold text-xs lg:text-sm px-3 py-1.5 border border-[#48DFFF]/70 cursor-pointer inline-flex items-center gap-1"
                      >
                        <span>Simbol</span>
                        <MathSqrt>n</MathSqrt>
                      </button>
                      <span className="font-body font-medium text-xs lg:text-sm text-[#FFFFFF]">
                        Menggunakan Teorema Pythagoras, panjang sisi tegaknya adalah
                      </span>
                      <RadicalInput
                        inputRef={(el) => { splitInputRef.current = el; }}
                        value={splitInput}
                        onChange={(v) => {
                          setSplitInput(v);
                          if (splitStatus) setSplitStatus(undefined);
                          if (splitHint) setSplitHint(null);
                          if (s1MateriDone.segitiga3060_split) {
                            setS1MateriDone(prev => ({ ...prev, segitiga3060_split: false }));
                          }
                        }}
                        isActive={true}
                        status={splitStatus}
                        placeholder="..."
                        widthClass="w-16"
                      />
                    </div>

                    {s1MateriDone.segitiga3060_split ? (
                      <button
                        type="button"
                        onClick={() => {
                          playSfx('ui-click');
                          advanceStory();
                        }}
                        className="space-btn w-full sm:w-auto justify-center bg-emerald-400 hover:bg-[#FFFFFF] text-[#070E1C] font-ui text-xs lg:text-sm px-6 py-2 font-bold tracking-wider cursor-pointer shadow-[0_0_20px_rgba(52,211,153,0.5)] flex items-center gap-1.5 animate-pulse"
                      >
                        LANJUTKAN <ChevronRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleSplitSubmit}
                        className="space-btn w-full sm:w-auto bg-[#48DFFF] hover:bg-[#FFFFFF] text-[#070E1C] font-ui text-xs lg:text-sm px-6 py-2 font-bold tracking-wider cursor-pointer shadow-[0_0_18px_rgba(72,223,255,0.3)]"
                      >
                        PERIKSA JAWABAN
                      </button>
                    )}
                  </div>

                  {s1MateriDone.segitiga3060_split && (
                    <div className="font-body font-semibold text-xs lg:text-sm text-emerald-200 border-t border-emerald-400/35 pt-1.5">
                      ✓ Benar! Panjang sisi tegaknya adalah <MathSqrt>3</MathSqrt>. Klik <strong>LANJUTKAN</strong> untuk meneruskan misi.
                    </div>
                  )}

                  {splitHint && !s1MateriDone.segitiga3060_split && (
                    <div className="flex items-start gap-2 font-body text-xs lg:text-sm text-[#FFFFFF] border-t border-[#FF2D55]/40 pt-1.5">
                      <HelpCircle className="w-4 h-4 text-[#FF6B8B] shrink-0 mt-0.5" />
                      <span>{splitHint}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ================================================================= */}
            {/* HOLOGRAM 2B: NILAI sin(60°), cos(30°), cos(60°) (SCI-FI HUD)      */}
            {/* ================================================================= */}
            {currentScene.materiType === 'segitiga3060_values' && (
              <div className="w-full h-full flex flex-col justify-between gap-2.5 min-h-0">
                <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-1 shrink-0 bg-[#091326]/95 border border-[#48DFFF]/35 holo-card px-3.5 py-2">
                  <HudCorners color="cyan" />
                  <div>
                    <div className="font-tech text-[10px] tracking-[0.2em] text-[#48DFFF] mb-0.5">
                      TASK-3060-B // RASIO SUDUT ISTIMEWA
                    </div>
                    <h2 className="font-heading text-xs sm:text-sm lg:text-base text-[#FFFFFF] font-bold tracking-wide">
                      Perbandingan Trigonometri Sudut 30° dan 60° — Tahap 2
                    </h2>
                    <p className="font-body text-xs lg:text-sm text-[#E2E8F0]">
                      Diketahui panjang sisi tegak = <strong className="text-[#F5D0FE]"><MathSqrt>3</MathSqrt></strong>. Lengkapi perbandingan nilai <span className="text-[#48DFFF] font-semibold">sin(60°)</span>, <span className="text-[#60A5FA] font-semibold">cos(30°)</span>, dan <span className="text-[#F5D0FE] font-semibold">cos(60°)</span>.
                    </p>
                  </div>
                  <div className="font-tech text-[11px] sm:text-xs text-[#48DFFF] bg-[#060C18] border border-[#48DFFF]/45 px-2.5 py-1 shrink-0 self-start sm:self-center">
                    SLOT AKTIF: <strong className="uppercase">{activeS3060Field}</strong>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 items-stretch flex-1 min-h-0">
                  {/* Viewport Diagram 02B */}
                  <div className="lg:col-span-4 flex flex-col items-center justify-between bg-[#091326]/95 border border-[#48DFFF]/35 p-3 relative holo-card gap-2 overflow-hidden">
                    <div className="pointer-events-none absolute inset-0 space-grid-overlay opacity-20" />
                    <HudCorners color="cyan" />
                    <div className="relative z-10 w-full flex items-center justify-between border-b border-[#48DFFF]/20 pb-1.5 font-tech text-[10px] sm:text-[11px] text-[#CBD5E1]">
                      <span>DIAGRAM 02B // Δ SIKU-SIKU</span>
                      <span className="text-[#F5D0FE]">30°–60°–90°</span>
                    </div>

                    <div className="relative z-10 flex-1 flex items-center justify-center w-full min-h-0">
                      <svg viewBox="0 0 124 124" className="w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36">
                        <defs>
                          <linearGradient id="spaceTri3060" x1="0" y1="1" x2="1" y2="0">
                            <stop offset="0%" stopColor="#3978F6" stopOpacity="0.34" />
                            <stop offset="100%" stopColor="#48DFFF" stopOpacity="0.16" />
                          </linearGradient>
                        </defs>
                        <polygon points="16,106 88,106 88,14" fill="url(#spaceTri3060)" stroke="#48DFFF" strokeWidth="2.2" />
                        <rect x="77" y="95" width="11" height="11" fill="none" stroke="#48DFFF" strokeWidth="1.4" />
                        <path d="M 16 106 L 48 106 A 32 32 0 0 0 35.7 80.8 Z" fill="rgba(72,223,255,0.2)" stroke="#48DFFF" strokeWidth="1.5" />
                        <text x="24" y="100" fill="#FFFFFF" fontSize="7.5" fontFamily="Inter, sans-serif" fontWeight="700">60°</text>
                        <path d="M 88 14 L 67 40.8 A 34 34 0 0 0 88 48 Z" fill="rgba(217,70,239,0.2)" stroke="#D946EF" strokeWidth="1.5" />
                        <text x="73" y="39" fill="#FFFFFF" fontSize="7.5" fontFamily="Inter, sans-serif" fontWeight="700">30°</text>
                        <text x="41" y="55" fill="#FFFFFF" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight="700">2</text>
                        <text x="49" y="119" fill="#FFFFFF" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight="700">1</text>
                        <path
                          d="M 94 60 L 96.2 60 L 98.4 65.5 L 102.5 53 L 113 53"
                          fill="none"
                          stroke="#F5D0FE"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <text x="103.5" y="64.5" fill="#F5D0FE" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="800">3</text>
                      </svg>
                    </div>

                    <div className="relative z-10 w-full flex items-center justify-between gap-2 bg-[#060C18] border border-[#D946EF]/45 holo-card px-3 py-1.5">
                      <span className="font-body text-xs lg:text-sm text-[#E2E8F0] font-semibold">Sisi tegak:</span>
                      <span className="px-2.5 py-0.5 bg-[#D946EF]/15 border border-[#D946EF]/50 text-[#F5D0FE] font-body text-xs lg:text-sm font-bold inline-flex items-center">
                        <MathSqrt>3</MathSqrt>
                      </span>
                    </div>
                  </div>

                  {/* Matriks Register Perbandingan 30° & 60° */}
                  <div className="lg:col-span-8 flex flex-col justify-center gap-1.5 bg-[#091326]/95 border border-[#48DFFF]/35 p-2.5 lg:p-3 relative holo-card overflow-hidden">
                    <div className="pointer-events-none absolute inset-0 space-grid-overlay opacity-20" />
                    <HudCorners color="cyan" />

                    <div className="relative z-10 flex items-center justify-between lg:hidden font-tech text-[10px] text-[#CBD5E1] border-b border-[#48DFFF]/20 pb-1">
                      <span>REGISTER SUDUT ISTIMEWA</span>
                      <button
                        type="button"
                        onClick={toggleRootS3060}
                        className="space-btn bg-[#3978F6]/30 text-[#FFFFFF] font-body font-bold text-[11px] px-2.5 py-1 border border-[#48DFFF]/70 cursor-pointer inline-flex items-center gap-1"
                      >
                        <span>+ Akar</span>
                        <MathSqrt>n</MathSqrt>
                      </button>
                    </div>

                    {/* REF-00: sin(30°) */}
                    <div className="relative z-10 bg-[#070F1F]/95 border border-[#7DD3FC]/40 holo-card px-2.5 sm:px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 font-body text-xs lg:text-sm text-[#FFFFFF]">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 bg-[#48DFFF]/15 border border-[#7DD3FC]/55 text-[#F1F5F9] font-heading font-bold text-xs tracking-wider">
                          sin(30°)
                        </span>
                        <MathFraction top="Depan" bottom="Miring" lineClassName="border-[#E2E8F0]/80" />
                        <span>=</span>
                        <MathFraction top="1" bottom="2" lineClassName="border-[#E2E8F0]/80" />
                      </div>
                      <span className="font-tech text-[10px] text-[#BAE6FD] tracking-widest">REF-00 // CONTOH</span>
                    </div>

                    {/* EQ-01: sin(60°) */}
                    <div className="relative z-10 bg-[#070F1F]/95 border border-[#48DFFF]/40 holo-card px-2.5 sm:px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 font-body text-xs lg:text-sm text-[#FFFFFF]">
                      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-2 sm:gap-2">
                        <span className="px-2 py-0.5 bg-[#48DFFF]/15 border border-[#48DFFF]/50 text-[#48DFFF] font-heading font-bold text-xs tracking-wider">
                          sin(60°)
                        </span>
                        <MathFraction top="Depan" bottom="Miring" lineClassName="border-[#FFFFFF]/80" />
                        <span>=</span>
                        <div className="inline-flex flex-col items-center leading-none">
                          <RadicalInput
                            inputRef={(el) => { s3060InputRefs.current.sin60Num1 = el; }}
                            value={s3060Answers.sin60Num1}
                            onFocus={() => setActiveS3060Field('sin60Num1')}
                            onChange={(v) => updateS3060Field('sin60Num1', v)}
                            isActive={activeS3060Field === 'sin60Num1'}
                            status={s3060Status.sin60Num1}
                            widthClass="w-11 sm:w-12"
                          />
                          <span className="w-full border-t-[1.5px] border-[#FFFFFF]/80 mt-0.5"></span>
                          <span className="pt-0.5 font-bold">2</span>
                        </div>
                        <span>=</span>
                        <div className="inline-flex items-center gap-1.5">
                          <div className="inline-flex flex-col items-center leading-none gap-0.5">
                            <RadicalInput
                              inputRef={(el) => { s3060InputRefs.current.sin60FracNum = el; }}
                              value={s3060Answers.sin60FracNum}
                              onFocus={() => setActiveS3060Field('sin60FracNum')}
                              onChange={(v) => updateS3060Field('sin60FracNum', v)}
                              isActive={activeS3060Field === 'sin60FracNum'}
                              status={s3060Status.sin60FracNum}
                              widthClass="w-10"
                            />
                            <span className="w-full border-t-[1.5px] border-[#FFFFFF]/80"></span>
                            <RadicalInput
                              inputRef={(el) => { s3060InputRefs.current.sin60FracDen = el; }}
                              value={s3060Answers.sin60FracDen}
                              onFocus={() => setActiveS3060Field('sin60FracDen')}
                              onChange={(v) => updateS3060Field('sin60FracDen', v)}
                              isActive={activeS3060Field === 'sin60FracDen'}
                              status={s3060Status.sin60FracDen}
                              widthClass="w-10"
                            />
                          </div>
                          <RadicalInput
                            inputRef={(el) => { s3060InputRefs.current.sin60CoefRad = el; }}
                            value={s3060Answers.sin60CoefRad}
                            onFocus={() => setActiveS3060Field('sin60CoefRad')}
                            onChange={(v) => updateS3060Field('sin60CoefRad', v)}
                            isActive={activeS3060Field === 'sin60CoefRad'}
                            status={s3060Status.sin60CoefRad}
                            widthClass="w-11 sm:w-12"
                          />
                        </div>
                      </div>
                      <span className="hidden xl:inline font-tech text-[10px] text-[#48DFFF] tracking-widest">EQ-01 // SINUS</span>
                    </div>

                    {/* EQ-02: cos(30°) */}
                    <div className="relative z-10 bg-[#070F1F]/95 border border-[#3978F6]/45 holo-card px-2.5 sm:px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 font-body text-xs lg:text-sm text-[#FFFFFF]">
                      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-2 sm:gap-2">
                        <span className="px-2 py-0.5 bg-[#3978F6]/20 border border-[#60A5FA]/50 text-[#93C5FD] font-heading font-bold text-xs tracking-wider">
                          cos(30°)
                        </span>
                        <MathFraction top="Samping" bottom="Miring" lineClassName="border-[#FFFFFF]/80" />
                        <span>=</span>
                        <div className="inline-flex flex-col items-center leading-none gap-0.5">
                          <RadicalInput
                            inputRef={(el) => { s3060InputRefs.current.cos30Num1 = el; }}
                            value={s3060Answers.cos30Num1}
                            onFocus={() => setActiveS3060Field('cos30Num1')}
                            onChange={(v) => updateS3060Field('cos30Num1', v)}
                            isActive={activeS3060Field === 'cos30Num1'}
                            status={s3060Status.cos30Num1}
                            widthClass="w-11 sm:w-12"
                          />
                          <span className="w-full border-t-[1.5px] border-[#FFFFFF]/80"></span>
                          <RadicalInput
                            inputRef={(el) => { s3060InputRefs.current.cos30Den1 = el; }}
                            value={s3060Answers.cos30Den1}
                            onFocus={() => setActiveS3060Field('cos30Den1')}
                            onChange={(v) => updateS3060Field('cos30Den1', v)}
                            isActive={activeS3060Field === 'cos30Den1'}
                            status={s3060Status.cos30Den1}
                            widthClass="w-11 sm:w-12"
                          />
                        </div>
                        <span>=</span>
                        <div className="inline-flex items-center gap-1.5">
                          <div className="inline-flex flex-col items-center leading-none gap-0.5">
                            <RadicalInput
                              inputRef={(el) => { s3060InputRefs.current.cos30FracNum = el; }}
                              value={s3060Answers.cos30FracNum}
                              onFocus={() => setActiveS3060Field('cos30FracNum')}
                              onChange={(v) => updateS3060Field('cos30FracNum', v)}
                              isActive={activeS3060Field === 'cos30FracNum'}
                              status={s3060Status.cos30FracNum}
                              widthClass="w-10"
                            />
                            <span className="w-full border-t-[1.5px] border-[#FFFFFF]/80"></span>
                            <RadicalInput
                              inputRef={(el) => { s3060InputRefs.current.cos30FracDen = el; }}
                              value={s3060Answers.cos30FracDen}
                              onFocus={() => setActiveS3060Field('cos30FracDen')}
                              onChange={(v) => updateS3060Field('cos30FracDen', v)}
                              isActive={activeS3060Field === 'cos30FracDen'}
                              status={s3060Status.cos30FracDen}
                              widthClass="w-10"
                            />
                          </div>
                          <RadicalInput
                            inputRef={(el) => { s3060InputRefs.current.cos30CoefRad = el; }}
                            value={s3060Answers.cos30CoefRad}
                            onFocus={() => setActiveS3060Field('cos30CoefRad')}
                            onChange={(v) => updateS3060Field('cos30CoefRad', v)}
                            isActive={activeS3060Field === 'cos30CoefRad'}
                            status={s3060Status.cos30CoefRad}
                            widthClass="w-11 sm:w-12"
                          />
                        </div>
                      </div>
                      <span className="hidden xl:inline font-tech text-[10px] text-[#93C5FD] tracking-widest">EQ-02 // KOSINUS</span>
                    </div>

                    {/* EQ-03: cos(60°) */}
                    <div className="relative z-10 bg-[#070F1F]/95 border border-[#D946EF]/40 holo-card px-2.5 sm:px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 font-body text-xs lg:text-sm text-[#FFFFFF]">
                      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-2 sm:gap-2">
                        <span className="px-2 py-0.5 bg-[#D946EF]/15 border border-[#D946EF]/50 text-[#F5D0FE] font-heading font-bold text-xs tracking-wider">
                          cos(60°)
                        </span>
                        <MathFraction top="Samping" bottom="Miring" lineClassName="border-[#FFFFFF]/80" />
                        <span>=</span>
                        <div className="inline-flex flex-col items-center leading-none gap-0.5">
                          <RadicalInput
                            inputRef={(el) => { s3060InputRefs.current.cos60Num = el; }}
                            value={s3060Answers.cos60Num}
                            onFocus={() => setActiveS3060Field('cos60Num')}
                            onChange={(v) => updateS3060Field('cos60Num', v)}
                            isActive={activeS3060Field === 'cos60Num'}
                            status={s3060Status.cos60Num}
                            widthClass="w-10"
                          />
                          <span className="w-full border-t-[1.5px] border-[#FFFFFF]/80"></span>
                          <RadicalInput
                            inputRef={(el) => { s3060InputRefs.current.cos60Den = el; }}
                            value={s3060Answers.cos60Den}
                            onFocus={() => setActiveS3060Field('cos60Den')}
                            onChange={(v) => updateS3060Field('cos60Den', v)}
                            isActive={activeS3060Field === 'cos60Den'}
                            status={s3060Status.cos60Den}
                            widthClass="w-10"
                          />
                        </div>
                      </div>
                      <span className="hidden xl:inline font-tech text-[10px] text-[#F5D0FE] tracking-widest">EQ-03 // KOSINUS</span>
                    </div>
                  </div>
                </div>

                {/* BARIS KONTROL & BANTUAN HUD */}
                <div className={`relative shrink-0 flex flex-wrap items-center justify-between gap-2.5 holo-card border px-3 py-2 transition-colors ${
                  s1MateriDone.segitiga3060_values
                    ? 'border-emerald-400 bg-emerald-950/50'
                    : s3060Hint
                      ? 'border-[#FF2D55] bg-[#2D0D1A]'
                      : 'border-[#48DFFF]/35 bg-[#091326]/95'
                }`}>
                  <HudCorners color={s1MateriDone.segitiga3060_values ? 'emerald' : s3060Hint ? 'red' : 'cyan'} />
                  <div className="flex items-center gap-2.5 flex-1 min-w-[200px]">
                    <button
                      type="button"
                      onClick={toggleRootS3060}
                      className="space-btn shrink-0 bg-[#3978F6]/25 hover:bg-[#48DFFF] text-[#FFFFFF] hover:text-[#070E1C] font-body font-bold text-xs lg:text-sm px-3 py-1.5 border border-[#48DFFF]/70 cursor-pointer inline-flex items-center gap-1"
                    >
                      <span>Simbol</span>
                      <MathSqrt>n</MathSqrt>
                    </button>
                    {s1MateriDone.segitiga3060_values ? (
                      <span className="font-body font-semibold text-xs lg:text-sm text-emerald-200">
                        ✓ Semua perbandingan tepat! Klik <strong>LANJUTKAN</strong> untuk meneruskan misi.
                      </span>
                    ) : s3060Hint ? (
                      <div className="flex items-start gap-2 font-body text-xs lg:text-sm text-[#FFFFFF] leading-snug">
                        <HelpCircle className="w-4 h-4 text-[#FF6B8B] shrink-0 mt-0.5" />
                        <span>{s3060Hint}</span>
                      </div>
                    ) : (
                      <span className="font-body text-xs lg:text-sm text-[#E2E8F0]">
                        Perhatikan posisi sudut 30° dan 60° untuk menentukan sisi Depan dan Samping.
                      </span>
                    )}
                  </div>

                  {s1MateriDone.segitiga3060_values ? (
                    <button
                      type="button"
                      onClick={() => {
                        playSfx('ui-click');
                        advanceStory();
                      }}
                      className="space-btn shrink-0 w-full sm:w-auto justify-center bg-emerald-400 hover:bg-[#FFFFFF] text-[#070E1C] font-ui text-xs lg:text-sm px-6 py-2 font-bold tracking-wider cursor-pointer shadow-[0_0_20px_rgba(52,211,153,0.5)] flex items-center gap-1.5 animate-pulse"
                    >
                      LANJUTKAN <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleS3060Submit}
                      className="space-btn shrink-0 w-full sm:w-auto bg-[#48DFFF] hover:bg-[#FFFFFF] text-[#070E1C] font-ui text-xs lg:text-sm px-6 py-2 font-bold tracking-wider cursor-pointer shadow-[0_0_18px_rgba(72,223,255,0.3)]"
                    >
                      PERIKSA JAWABAN
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* ================================================================= */}
            {/* HOLOGRAM 3: TABEL NILAI SUDUT ISTIMEWA (SCI-FI HUD)               */}
            {/* ================================================================= */}
            {currentScene.materiType === 'tabel' && (
              <div className="w-full max-w-3xl flex flex-col items-center py-2">
                <div className="flex items-center gap-2 mb-1">
                  <span className="h-[1px] w-6 bg-[#48DFFF]/50"></span>
                  <p className="font-tech text-[11px] sm:text-xs tracking-[0.24em] text-[#48DFFF]">ARSIP REFERENSI AEGIS</p>
                  <span className="h-[1px] w-6 bg-[#48DFFF]/50"></span>
                </div>
                <h2 className="font-heading text-base sm:text-xl lg:text-2xl text-[#FFFFFF] font-bold mb-3.5 text-center tracking-wide">
                  Tabel Nilai Sudut Istimewa
                </h2>

                <div className="relative w-full bg-[#091326]/95 border border-[#48DFFF]/40 holo-shell p-3.5 sm:p-5 shadow-[0_0_30px_rgba(7,14,28,0.8)] overflow-hidden">
                  <div className="pointer-events-none absolute inset-0 space-grid-overlay opacity-20" />
                  <HudCorners color="cyan" size="md" />

                  <div className="relative z-10 flex items-center justify-between gap-2 border-b border-[#48DFFF]/20 pb-2 mb-3 font-tech text-[10px] sm:text-[11px] text-[#E2E8F0]">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#48DFFF] animate-pulse" />
                      <span className="text-[#F1F5F9] tracking-widest">LOOKUP-TABLE // NILAI EKSAK</span>
                    </div>
                    <span className="text-[#48DFFF]">KUADRAN I (0°–90°)</span>
                  </div>

                  <div className="relative z-10 w-full overflow-x-auto border border-[#48DFFF]/35 bg-[#070F1F]/95 holo-card">
                    <table className="w-full min-w-[310px] border-collapse text-xs sm:text-sm lg:text-base">
                      <thead>
                        <tr className="bg-[#060C18] text-[#48DFFF] font-heading">
                          <th className="border-b border-r border-[#48DFFF]/25 p-2 sm:p-3">θ</th>
                          <th className="border-b border-r border-[#48DFFF]/25 p-2 sm:p-3">0°</th>
                          <th className="border-b border-r border-[#48DFFF]/25 p-2 sm:p-3">30°</th>
                          <th className="border-b border-r border-[#48DFFF]/25 p-2 sm:p-3">45°</th>
                          <th className="border-b border-r border-[#48DFFF]/25 p-2 sm:p-3">60°</th>
                          <th className="border-b border-[#48DFFF]/25 p-2 sm:p-3">90°</th>
                        </tr>
                      </thead>
                      <tbody className="text-center font-body text-[#FFFFFF] font-semibold">
                        <tr className="bg-[#48DFFF]/5 hover:bg-[#48DFFF]/10 transition-colors">
                          <td className="border-b border-r border-[#48DFFF]/20 p-2 sm:p-3 font-ui font-bold text-[#48DFFF]">sin θ</td>
                          <td className="border-b border-r border-[#48DFFF]/20 p-2 sm:p-3">0</td>
                          <td className="border-b border-r border-[#48DFFF]/20 p-2 sm:p-3"><MathFraction top="1" bottom="2" lineClassName="border-[#FFFFFF]/80" /></td>
                          <td className="border-b border-r border-[#48DFFF]/20 p-2 sm:p-3"><MathFraction top={<MathSqrt>2</MathSqrt>} bottom="2" lineClassName="border-[#FFFFFF]/80" /></td>
                          <td className="border-b border-r border-[#48DFFF]/20 p-2 sm:p-3"><MathFraction top={<MathSqrt>3</MathSqrt>} bottom="2" lineClassName="border-[#FFFFFF]/80" /></td>
                          <td className="border-b border-[#48DFFF]/20 p-2 sm:p-3">1</td>
                        </tr>
                        <tr className="hover:bg-[#D946EF]/10 transition-colors">
                          <td className="border-r border-[#48DFFF]/20 p-2 sm:p-3 font-ui font-bold text-[#F5D0FE]">cos θ</td>
                          <td className="border-r border-[#48DFFF]/20 p-2 sm:p-3">1</td>
                          <td className="border-r border-[#48DFFF]/20 p-2 sm:p-3"><MathFraction top={<MathSqrt>3</MathSqrt>} bottom="2" lineClassName="border-[#FFFFFF]/80" /></td>
                          <td className="border-r border-[#48DFFF]/20 p-2 sm:p-3"><MathFraction top={<MathSqrt>2</MathSqrt>} bottom="2" lineClassName="border-[#FFFFFF]/80" /></td>
                          <td className="border-r border-[#48DFFF]/20 p-2 sm:p-3"><MathFraction top="1" bottom="2" lineClassName="border-[#FFFFFF]/80" /></td>
                          <td className="p-2 sm:p-3">0</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <button
                  onClick={() => {
                    playSfx('ui-click');
                    advanceStory();
                  }}
                  className="space-btn mt-4 px-8 py-2.5 bg-[#48DFFF] hover:bg-[#FFFFFF] text-[#070E1C] font-ui font-bold text-xs sm:text-sm tracking-wider shadow-[0_0_20px_rgba(72,223,255,0.3)] flex items-center gap-2 cursor-pointer"
                >
                  LANJUTKAN <ChevronRight className="w-5 h-5"/>
                </button>
              </div>
            )}

            {/* ================================================================= */}
            {/* HOLOGRAM 4: POLA CEPAT SINUS & KOSINUS (SCI-FI REGISTER HUD)      */}
            {/* ================================================================= */}
            {currentScene.materiType === 'cheatcode' && (
              <div className="w-full max-w-4xl flex flex-col items-center py-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="h-[1px] w-6 bg-[#48DFFF]/50"></span>
                  <p className="font-tech text-[11px] sm:text-xs tracking-[0.24em] text-[#48DFFF]">ARSIP REFERENSI AEGIS</p>
                  <span className="h-[1px] w-6 bg-[#48DFFF]/50"></span>
                </div>
                <h2 className="font-heading text-base sm:text-xl lg:text-2xl text-[#FFFFFF] font-bold mb-3 text-center tracking-wide">
                  Pola Cepat Sinus dan Kosinus
                </h2>

                {/* BINGKAI UTAMA HUD TAKTIS */}
                <div className="relative w-full bg-[#091326]/95 border border-[#48DFFF]/40 holo-shell p-3.5 sm:p-5 shadow-[0_0_34px_rgba(7,14,28,0.85)] overflow-hidden">
                  <div className="pointer-events-none absolute inset-0 space-grid-overlay opacity-25" />
                  <HudCorners color="cyan" size="md" />

                  {/* Telemetry Header Bar */}
                  <div className="relative z-10 flex items-center justify-between gap-2 border-b border-[#48DFFF]/20 pb-2 mb-3.5 font-tech text-[10px] sm:text-[11px] text-[#E2E8F0]">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#48DFFF] animate-pulse" />
                      <span className="text-[#F1F5F9] tracking-widest">INDEX-REGISTER // MATRIX</span>
                    </div>
                    <span className="tracking-wider text-[#48DFFF]">θ ∈ &#123;0°, 30°, 45°, 60°, 90°&#125;</span>
                  </div>

                  {/* Core Formula Reticle */}
                  <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 mb-3.5">
                    <div className="relative inline-flex items-center gap-3.5 px-5 py-2 bg-[#060C18] border border-[#48DFFF]/45 holo-card shadow-[inset_0_0_18px_rgba(72,223,255,0.08)]">
                      <HudCorners color="cyan" />
                      <span className="font-tech text-[11px] sm:text-xs tracking-[0.18em] text-[#BAE6FD] uppercase">
                        RUMUS POLA
                      </span>
                      <span className="h-6 w-[1px] bg-[#48DFFF]/25" />
                      <div className="text-lg sm:text-xl lg:text-2xl text-[#FFFFFF]">
                        <MathFraction top={<MathSqrt>n</MathSqrt>} bottom="2" lineClassName="border-[#48DFFF]" />
                      </div>
                    </div>

                    <p className="font-body text-xs sm:text-sm text-[#E2E8F0] text-center sm:text-left max-w-sm leading-relaxed">
                      Substitusikan indeks <strong className="text-[#48DFFF] font-semibold">n</strong> secara berurutan ke dalam rumus untuk memperoleh nilai eksak setiap sudut:
                    </p>
                  </div>

                  {/* DUA MODUL REGISTER SCI-FI (sin θ & cos θ) */}
                  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-3.5">
                    {/* REGISTER SINUS */}
                    <div className="relative bg-[#070F1F]/95 border border-[#48DFFF]/40 holo-card p-3 sm:p-3.5">
                      <HudCorners color="cyan" />

                      <div className="flex items-center justify-between gap-2 pb-2 mb-2.5 border-b border-[#48DFFF]/20">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 bg-[#48DFFF]/15 border border-[#48DFFF]/50 text-[#48DFFF] font-heading font-bold text-xs sm:text-sm tracking-wider">
                            sin θ
                          </span>
                          <span className="font-tech text-[10px] sm:text-[11px] text-[#BAE6FD] tracking-widest">
                            REG-01 // NAIK
                          </span>
                        </div>
                        <span className="font-tech text-[11px] text-[#48DFFF]">n = 0, 1, 2, 3, 4</span>
                      </div>

                      <div className="grid grid-cols-5 gap-1.5">
                        {CHEATCODE_ANGLES.map((item, idx) => {
                          const isSelected = selectedCheatIdx === idx;
                          return (
                            <button
                              key={item.deg}
                              type="button"
                              onClick={() => {
                                playSfx('symbol-tap');
                                setSelectedCheatIdx(isSelected ? null : idx);
                              }}
                              className={`flex flex-col items-center rounded border transition-all cursor-pointer overflow-hidden ${
                                isSelected
                                  ? 'border-[#48DFFF] bg-[#123254] shadow-[0_0_12px_rgba(72,223,255,0.3)] -translate-y-0.5'
                                  : 'border-[#48DFFF]/25 bg-[#0B172D] hover:border-[#48DFFF]/70'
                              }`}
                            >
                              <span className="w-full py-1 text-center font-tech text-[10px] sm:text-[11px] text-[#F1F5F9] bg-[#060C18] border-b border-[#48DFFF]/20">
                                {item.deg}
                              </span>
                              <div className="py-1.5 flex flex-col items-center justify-center">
                                <span className="font-tech text-[9px] text-[#7DD3FC] leading-none mb-0.5">n</span>
                                <span className="font-heading font-bold text-sm sm:text-base text-[#FFFFFF] leading-none">
                                  {item.sinN}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* REGISTER KOSINUS */}
                    <div className="relative bg-[#070F1F]/95 border border-[#D946EF]/40 holo-card p-3 sm:p-3.5">
                      <HudCorners color="magenta" />

                      <div className="flex items-center justify-between gap-2 pb-2 mb-2.5 border-b border-[#D946EF]/20">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 bg-[#D946EF]/15 border border-[#D946EF]/50 text-[#F5D0FE] font-heading font-bold text-xs sm:text-sm tracking-wider">
                            cos θ
                          </span>
                          <span className="font-tech text-[10px] sm:text-[11px] text-[#F5D0FE] tracking-widest">
                            REG-02 // TURUN
                          </span>
                        </div>
                        <span className="font-tech text-[11px] text-[#F5D0FE]">n = 4, 3, 2, 1, 0</span>
                      </div>

                      <div className="grid grid-cols-5 gap-1.5">
                        {CHEATCODE_ANGLES.map((item, idx) => {
                          const isSelected = selectedCheatIdx === idx;
                          return (
                            <button
                              key={item.deg}
                              type="button"
                              onClick={() => {
                                playSfx('symbol-tap');
                                setSelectedCheatIdx(isSelected ? null : idx);
                              }}
                              className={`flex flex-col items-center rounded border transition-all cursor-pointer overflow-hidden ${
                                isSelected
                                  ? 'border-[#D946EF] bg-[#2D1445] shadow-[0_0_12px_rgba(217,70,239,0.3)] -translate-y-0.5'
                                  : 'border-[#D946EF]/25 bg-[#120D26] hover:border-[#D946EF]/70'
                              }`}
                            >
                              <span className="w-full py-1 text-center font-tech text-[10px] sm:text-[11px] text-[#F1F5F9] bg-[#060C18] border-b border-[#D946EF]/20">
                                {item.deg}
                              </span>
                              <div className="py-1.5 flex flex-col items-center justify-center">
                                <span className="font-tech text-[9px] text-[#F5D0FE] leading-none mb-0.5">n</span>
                                <span className="font-heading font-bold text-sm sm:text-base text-[#FFFFFF] leading-none">
                                  {item.cosN}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Baris Inspeksi Substitusi Bawah */}
                  <div className="relative z-10 mt-3 pt-2.5 border-t border-[#48DFFF]/20 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs sm:text-sm font-body min-h-[36px]">
                    {selectedCheatIdx !== null ? (
                      <>
                        <span className="font-tech text-xs text-[#48DFFF] tracking-wider">
                          [θ = {CHEATCODE_ANGLES[selectedCheatIdx].deg}]
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[#FFFFFF]">
                          <strong className="text-[#48DFFF]">sin {CHEATCODE_ANGLES[selectedCheatIdx].deg}</strong> ={' '}
                          <MathFraction
                            top={<MathSqrt>{CHEATCODE_ANGLES[selectedCheatIdx].sinN}</MathSqrt>}
                            bottom="2"
                            lineClassName="border-[#48DFFF]"
                          />{' '}
                          = <strong className="text-[#48DFFF]">{renderExactFromN(CHEATCODE_ANGLES[selectedCheatIdx].sinN)}</strong>
                        </span>
                        <span className="text-[#BAE6FD] hidden sm:inline">|</span>
                        <span className="inline-flex items-center gap-1.5 text-[#FFFFFF]">
                          <strong className="text-[#F5D0FE]">cos {CHEATCODE_ANGLES[selectedCheatIdx].deg}</strong> ={' '}
                          <MathFraction
                            top={<MathSqrt>{CHEATCODE_ANGLES[selectedCheatIdx].cosN}</MathSqrt>}
                            bottom="2"
                            lineClassName="border-[#D946EF]"
                          />{' '}
                          = <strong className="text-[#F5D0FE]">{renderExactFromN(CHEATCODE_ANGLES[selectedCheatIdx].cosN)}</strong>
                        </span>
                      </>
                    ) : (
                      <span className="font-tech text-[11px] sm:text-xs text-[#BAE6FD] tracking-wider text-center">
                        KETUK SALAH SATU SLOT SUDUT (0°–90°) UNTUK UJI SUBSTITUSI RUMUS
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => {
                    playSfx('ui-click');
                    advanceStory();
                  }}
                  className="space-btn mt-3.5 px-8 py-2.5 bg-[#48DFFF] hover:bg-[#FFFFFF] text-[#070E1C] font-ui font-bold text-xs sm:text-sm tracking-wider shadow-[0_0_20px_rgba(72,223,255,0.3)] flex items-center gap-2 cursor-pointer"
                >
                  LANJUTKAN <ChevronRight className="w-5 h-5"/>
                </button>
              </div>
            )}

            {/* ================================================================= */}
            {/* HOLOGRAM 5: BIDANG KOORDINAT EMPAT KUADRAN (SCI-FI HUD)           */}
            {/* ================================================================= */}
            {currentScene.materiType === 'kuadran' && (
              <div className="w-full h-full max-w-5xl flex flex-col items-center justify-between gap-2.5 min-h-0">
                <div className="text-center shrink-0">
                  <h2 className="font-heading text-sm sm:text-base lg:text-xl text-[#FFFFFF] font-bold tracking-wide">
                    Tanda Fungsi Trigonometri di Empat Kuadran
                  </h2>
                </div>

                {/* TAMPILAN KHUSUS HP & TABLET (< lg): DIAGRAM SUMBU X-Y + KARTU KUADRAN HUD */}
                <div className="relative w-full lg:hidden flex flex-col gap-2.5 bg-[#070E1C] border border-[#48DFFF]/45 p-2.5 sm:p-3 holo-card">
                  <HudCorners color="cyan" />
                  <div className="relative w-full h-[185px] sm:h-[205px] border border-[#48DFFF]/40 holo-card overflow-hidden bg-[#081020]">
                    <div className="absolute inset-0 space-grid-overlay pointer-events-none" />
                    <svg
                      viewBox="0 0 360 190"
                      preserveAspectRatio="xMidYMid meet"
                      className="relative z-10 w-full h-full pointer-events-none"
                    >
                      <line x1="180" y1="14" x2="180" y2="176" stroke="#48DFFF" strokeWidth="2.4" />
                      <polygon points="180,7 175,18 185,18" fill="#48DFFF" />
                      <polygon points="180,183 175,172 185,172" fill="#48DFFF" />

                      <line x1="12" y1="95" x2="348" y2="95" stroke="#48DFFF" strokeWidth="2.4" />
                      <polygon points="355,95 344,90 344,100" fill="#48DFFF" />
                      <polygon points="5,95 16,90 16,100" fill="#48DFFF" />

                      <circle cx="180" cy="95" r="4.2" fill="#FFFFFF" stroke="#48DFFF" strokeWidth="2" />
                      <rect x="186" y="100" width="38" height="14" rx="2" fill="#0B1426" stroke="#48DFFF" strokeOpacity="0.45" strokeWidth="0.9" />
                      <text x="205" y="110" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontFamily="Share Tech Mono, monospace" fontWeight="700">
                        O(0,0)
                      </text>

                      <rect x="188" y="8" width="66" height="16" rx="2" fill="#0B1426" stroke="#48DFFF" strokeWidth="1" />
                      <text x="221" y="19" textAnchor="middle" fill="#48DFFF" fontSize="9.5" fontFamily="Oxanium, sans-serif" fontWeight="700">
                        Sumbu y (+)
                      </text>

                      <rect x="188" y="166" width="66" height="16" rx="2" fill="#0B1426" stroke="#48DFFF" strokeOpacity="0.55" strokeWidth="1" />
                      <text x="221" y="177" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontFamily="Oxanium, sans-serif" fontWeight="700">
                        Sumbu y (−)
                      </text>

                      <rect x="276" y="72" width="66" height="16" rx="2" fill="#0B1426" stroke="#48DFFF" strokeWidth="1" />
                      <text x="309" y="83" textAnchor="middle" fill="#48DFFF" fontSize="9.5" fontFamily="Oxanium, sans-serif" fontWeight="700">
                        Sumbu x (+)
                      </text>

                      <rect x="18" y="72" width="66" height="16" rx="2" fill="#0B1426" stroke="#48DFFF" strokeOpacity="0.55" strokeWidth="1" />
                      <text x="51" y="83" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontFamily="Oxanium, sans-serif" fontWeight="700">
                        Sumbu x (−)
                      </text>

                      <rect x="34" y="34" width="112" height="24" rx="2" fill="#111D32" stroke="#3978F6" strokeWidth="1.1" />
                      <text x="90" y="45" textAnchor="middle" fill="#48DFFF" fontSize="9.5" fontFamily="Oxanium, sans-serif" fontWeight="700">
                        KUADRAN II
                      </text>
                      <text x="90" y="55" textAnchor="middle" fill="#E2E8F0" fontSize="8" fontFamily="Share Tech Mono, monospace">
                        (x−, y+) • sin (+)
                      </text>

                      <rect x="214" y="34" width="112" height="24" rx="2" fill="#111D32" stroke="#48DFFF" strokeWidth="1.1" />
                      <text x="270" y="45" textAnchor="middle" fill="#48DFFF" fontSize="9.5" fontFamily="Oxanium, sans-serif" fontWeight="700">
                        KUADRAN I
                      </text>
                      <text x="270" y="55" textAnchor="middle" fill="#E2E8F0" fontSize="8" fontFamily="Share Tech Mono, monospace">
                        (x+, y+) • semua (+)
                      </text>

                      <rect x="34" y="132" width="112" height="24" rx="2" fill="#111D32" stroke="#D946EF" strokeWidth="1.1" />
                      <text x="90" y="143" textAnchor="middle" fill="#F5D0FE" fontSize="9.5" fontFamily="Oxanium, sans-serif" fontWeight="700">
                        KUADRAN III
                      </text>
                      <text x="90" y="153" textAnchor="middle" fill="#E2E8F0" fontSize="8" fontFamily="Share Tech Mono, monospace">
                        (x−, y−) • tan (+)
                      </text>

                      <rect x="214" y="132" width="112" height="24" rx="2" fill="#111D32" stroke="#D946EF" strokeWidth="1.1" />
                      <text x="270" y="143" textAnchor="middle" fill="#F5D0FE" fontSize="9.5" fontFamily="Oxanium, sans-serif" fontWeight="700">
                        KUADRAN IV
                      </text>
                      <text x="270" y="153" textAnchor="middle" fill="#E2E8F0" fontSize="8" fontFamily="Share Tech Mono, monospace">
                        (x+, y−) • cos (+)
                      </text>
                    </svg>
                  </div>

                  {/* Rincian Formula & Tanda Tiap Kuadran */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div className="relative holo-card border border-[#48DFFF]/55 bg-[#070F1F]/95 p-2.5">
                      <HudCorners color="cyan" />
                      <div className="flex items-center justify-between gap-1 border-b border-[#48DFFF]/20 pb-1 mb-1">
                        <span className="text-[#48DFFF] font-heading font-bold text-xs">QUAD-01 // KUADRAN I</span>
                        <span className="font-tech text-[10px] text-[#FFFFFF] bg-[#060C18] px-1.5 py-0.5 border border-[#48DFFF]/30">0° &lt; θ &lt; 90°</span>
                      </div>
                      <p className="font-body text-xs text-[#FFFFFF] leading-snug">
                        <strong className="text-[#48DFFF]">sin, cos, tan semua positif</strong>
                      </p>
                      <p className="font-body font-bold text-xs text-[#BAE6FD] mt-0.5">θ = α</p>
                    </div>

                    <div className="relative holo-card border border-[#3978F6]/55 bg-[#070F1F]/95 p-2.5">
                      <HudCorners color="blue" />
                      <div className="flex items-center justify-between gap-1 border-b border-[#3978F6]/20 pb-1 mb-1">
                        <span className="text-[#48DFFF] font-heading font-bold text-xs">QUAD-02 // KUADRAN II</span>
                        <span className="font-tech text-[10px] text-[#FFFFFF] bg-[#060C18] px-1.5 py-0.5 border border-[#3978F6]/30">90° &lt; θ &lt; 180°</span>
                      </div>
                      <p className="font-body text-xs text-[#FFFFFF] leading-snug">
                        <strong className="text-[#48DFFF]">sin positif</strong>; cos dan tan negatif
                      </p>
                      <p className="font-body font-bold text-xs text-[#BAE6FD] mt-0.5">θ = 180° − α</p>
                    </div>

                    <div className="relative holo-card border border-[#D946EF]/55 bg-[#070F1F]/95 p-2.5">
                      <HudCorners color="magenta" />
                      <div className="flex items-center justify-between gap-1 border-b border-[#D946EF]/20 pb-1 mb-1">
                        <span className="text-[#F5D0FE] font-heading font-bold text-xs">QUAD-03 // KUADRAN III</span>
                        <span className="font-tech text-[10px] text-[#FFFFFF] bg-[#060C18] px-1.5 py-0.5 border border-[#D946EF]/30">180° &lt; θ &lt; 270°</span>
                      </div>
                      <p className="font-body text-xs text-[#FFFFFF] leading-snug">
                        <strong className="text-[#F5D0FE]">tan positif</strong>; sin dan cos negatif
                      </p>
                      <p className="font-body font-bold text-xs text-[#F5D0FE] mt-0.5">θ = 180° + α</p>
                    </div>

                    <div className="relative holo-card border border-[#D946EF]/55 bg-[#070F1F]/95 p-2.5">
                      <HudCorners color="magenta" />
                      <div className="flex items-center justify-between gap-1 border-b border-[#D946EF]/20 pb-1 mb-1">
                        <span className="text-[#F5D0FE] font-heading font-bold text-xs">QUAD-04 // KUADRAN IV</span>
                        <span className="font-tech text-[10px] text-[#FFFFFF] bg-[#060C18] px-1.5 py-0.5 border border-[#D946EF]/30">270° &lt; θ &lt; 360°</span>
                      </div>
                      <p className="font-body text-xs text-[#FFFFFF] leading-snug">
                        <strong className="text-[#F5D0FE]">cos positif</strong>; sin dan tan negatif
                      </p>
                      <p className="font-body font-bold text-xs text-[#F5D0FE] mt-0.5">θ = 360° − α</p>
                    </div>
                  </div>
                </div>

                {/* TAMPILAN DESKTOP (>= lg): DIAGRAM KARTESIUS PENUH */}
                <div className="hidden lg:block relative flex-1 w-full min-h-[250px] max-h-[330px] border border-[#48DFFF]/45 overflow-hidden bg-[#070E1C] holo-card shadow-[0_0_28px_rgba(7,14,28,0.75)]">
                  <div className="absolute inset-0 space-grid-overlay"></div>
                  <HudCorners color="cyan" size="md" />

                  <svg viewBox="0 0 800 320" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none">
                    <line x1="400" y1="12" x2="400" y2="308" stroke="#48DFFF" strokeWidth="2.6" />
                    <polygon points="400,5 394,18 406,18" fill="#48DFFF" />
                    <polygon points="400,315 394,302 406,302" fill="#48DFFF" />

                    <line x1="14" y1="160" x2="786" y2="160" stroke="#48DFFF" strokeWidth="2.6" />
                    <polygon points="793,160 780,154 780,166" fill="#48DFFF" />
                    <polygon points="7,160 20,154 20,166" fill="#48DFFF" />

                    <circle cx="400" cy="160" r="4.5" fill="#FFFFFF" stroke="#48DFFF" strokeWidth="2" />
                  </svg>

                  <div className="absolute top-2 left-1/2 translate-x-2.5 bg-[#0B1426]/95 border border-[#48DFFF]/60 px-2 py-0.5 font-heading font-bold text-xs text-[#48DFFF]">
                    Sumbu y (+)
                  </div>
                  <div className="absolute bottom-2 left-1/2 translate-x-2.5 bg-[#0B1426]/95 border border-[#48DFFF]/40 px-2 py-0.5 font-heading font-bold text-[11px] text-[#CBD5E1]">
                    Sumbu y (−)
                  </div>
                  <div className="absolute right-3 top-1/2 -translate-y-8 bg-[#0B1426]/95 border border-[#48DFFF]/60 px-2 py-0.5 font-heading font-bold text-xs text-[#48DFFF]">
                    Sumbu x (+)
                  </div>
                  <div className="absolute left-3 top-1/2 -translate-y-8 bg-[#0B1426]/95 border border-[#48DFFF]/40 px-2 py-0.5 font-heading font-bold text-[11px] text-[#CBD5E1]">
                    Sumbu x (−)
                  </div>
                  <div className="absolute left-1/2 top-1/2 translate-x-2 translate-y-1.5 font-tech text-[11px] text-[#FFFFFF] bg-[#0B1426]/90 px-1.5">
                    O(0,0)
                  </div>

                  <div className="absolute top-3 left-6 w-[39%] holo-card border border-[#3978F6]/65 bg-[#091326]/95 p-3">
                    <HudCorners color="blue" />
                    <div className="flex flex-wrap items-center justify-between gap-1 border-b border-[#3978F6]/25 pb-1 mb-1">
                      <span className="text-[#48DFFF] font-heading font-bold text-sm">QUAD-02 // KUADRAN II</span>
                      <span className="font-tech text-[11px] text-[#FFFFFF] bg-[#060C18] px-1.5 py-0.5 border border-[#3978F6]/35">90° &lt; θ &lt; 180°</span>
                    </div>
                    <p className="font-body text-sm text-[#FFFFFF] leading-snug">
                      <strong className="text-[#48DFFF]">sin positif</strong>; cos dan tan negatif
                    </p>
                    <p className="font-body font-bold text-sm text-[#BAE6FD] mt-0.5">
                      θ = 180° − α
                    </p>
                  </div>

                  <div className="absolute top-3 right-6 w-[39%] holo-card border border-[#48DFFF]/65 bg-[#091326]/95 p-3">
                    <HudCorners color="cyan" />
                    <div className="flex flex-wrap items-center justify-between gap-1 border-b border-[#48DFFF]/25 pb-1 mb-1">
                      <span className="text-[#48DFFF] font-heading font-bold text-sm">QUAD-01 // KUADRAN I</span>
                      <span className="font-tech text-[11px] text-[#FFFFFF] bg-[#060C18] px-1.5 py-0.5 border border-[#48DFFF]/35">0° &lt; θ &lt; 90°</span>
                    </div>
                    <p className="font-body text-sm text-[#FFFFFF] leading-snug">
                      <strong className="text-[#48DFFF]">sin, cos, tan semua positif</strong>
                    </p>
                    <p className="font-body font-bold text-sm text-[#BAE6FD] mt-0.5">
                      θ = α
                    </p>
                  </div>

                  <div className="absolute bottom-3 left-6 w-[39%] holo-card border border-[#D946EF]/60 bg-[#091326]/95 p-3">
                    <HudCorners color="magenta" />
                    <div className="flex flex-wrap items-center justify-between gap-1 border-b border-[#D946EF]/25 pb-1 mb-1">
                      <span className="text-[#F5D0FE] font-heading font-bold text-sm">QUAD-03 // KUADRAN III</span>
                      <span className="font-tech text-[11px] text-[#FFFFFF] bg-[#060C18] px-1.5 py-0.5 border border-[#D946EF]/35">180° &lt; θ &lt; 270°</span>
                    </div>
                    <p className="font-body text-sm text-[#FFFFFF] leading-snug">
                      <strong className="text-[#F5D0FE]">tan positif</strong>; sin dan cos negatif
                    </p>
                    <p className="font-body font-bold text-sm text-[#F5D0FE] mt-0.5">
                      θ = 180° + α
                    </p>
                  </div>

                  <div className="absolute bottom-3 right-6 w-[39%] holo-card border border-[#D946EF]/60 bg-[#091326]/95 p-3">
                    <HudCorners color="magenta" />
                    <div className="flex flex-wrap items-center justify-between gap-1 border-b border-[#D946EF]/25 pb-1 mb-1">
                      <span className="text-[#F5D0FE] font-heading font-bold text-sm">QUAD-04 // KUADRAN IV</span>
                      <span className="font-tech text-[11px] text-[#FFFFFF] bg-[#060C18] px-1.5 py-0.5 border border-[#D946EF]/35">270° &lt; θ &lt; 360°</span>
                    </div>
                    <p className="font-body text-sm text-[#FFFFFF] leading-snug">
                      <strong className="text-[#F5D0FE]">cos positif</strong>; sin dan tan negatif
                    </p>
                    <p className="font-body font-bold text-sm text-[#F5D0FE] mt-0.5">
                      θ = 360° − α
                    </p>
                  </div>
                </div>

                <div className="relative shrink-0 font-body text-xs lg:text-sm text-[#FFFFFF] bg-[#091326]/95 border border-[#48DFFF]/35 holo-card px-4 py-1.5 text-center">
                  <HudCorners color="cyan" />
                  <strong className="text-[#48DFFF]">α</strong> adalah sudut acuan dengan <strong className="text-[#FFFFFF]">0° &lt; α &lt; 90°</strong>. Sudut yang terletak tepat pada sumbu koordinat bukan bagian dari kuadran.
                </div>

                <button
                  onClick={() => {
                    playSfx('ui-click');
                    advanceStory();
                  }}
                  className="space-btn shrink-0 px-8 py-2 bg-[#48DFFF] hover:bg-[#FFFFFF] text-[#070E1C] font-ui font-bold text-xs lg:text-sm tracking-wider shadow-[0_0_20px_rgba(72,223,255,0.3)] flex items-center gap-2 cursor-pointer"
                >
                  LANJUTKAN <ChevronRight className="w-4 h-4"/>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // TAMPILAN SIMULASI RADAR (SCI-FI TACTICAL HUD)
  // ==========================================================================
  if (currentScene.type === 'simulation') {
    const rad = (angle * Math.PI) / 180;
    const tipX = 50 + 44 * Math.cos(rad);
    const tipY = 50 - 44 * Math.sin(rad);

    return (
      <div className="w-full h-[100dvh] space-nebula-bg text-[#FFFFFF] flex flex-col relative overflow-y-auto overflow-x-hidden lg:overflow-hidden select-none font-body">
        <SpaceCyberStyles />
        <SpaceBackground imageSrc={currentScene.bg || '/assets/bg-kabin-hologram1.jpg'} />
        
        <header className="relative z-10 shrink-0 px-3.5 py-2.5 lg:px-6 border-b border-[#48DFFF]/35 bg-[#0B1426]/92 backdrop-blur-xl flex justify-between items-center gap-2 pt-[max(0.65rem,env(safe-area-inset-top))]">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className={`w-8 h-8 sm:w-9 sm:h-9 shrink-0 holo-card border flex items-center justify-center transition-colors ${
              scanStatusAlert
                ? 'border-[#FF2D55] bg-[#3B0A18] text-[#FF9EB5]'
                : 'border-[#48DFFF]/70 bg-[#111D32] text-[#48DFFF]'
            }`}>
              <Activity className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <h1 className="font-heading font-bold text-xs sm:text-sm lg:text-base text-[#FFFFFF] tracking-wider uppercase truncate">
                PEMANTAU SINYAL RADAR TRIGOVERSE
              </h1>
              <p className="text-[10px] sm:text-xs text-[#7DD3FC] font-tech uppercase truncate">
                STATUS MISI: {isSimulationComplete ? 'SELESAI' : 'PEMINDAIAN AKTIF'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0" aria-label="Kemajuan sasaran radar">
            <span className="font-tech text-xs text-[#F1F5F9] hidden sm:inline">SASARAN TERKUNCI:</span>
            {radarTargets.map((t, i) => (
              <div
                key={i}
                title={`Sasaran ${t.name}: ${t.found ? 'ditemukan' : 'belum ditemukan'}`}
                className={`w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full border transition-all ${
                  t.found
                    ? 'border-[#48DFFF] bg-[#48DFFF] shadow-[0_0_10px_rgba(72,223,255,0.65)]'
                    : 'border-[#7DD3FC]/65 bg-[#111D32]'
                }`}
              ></div>
            ))}
            <AudioToggleButton className="ml-1" />
          </div>
        </header>

        <main
          key={scanShakeKey}
          className={`relative z-10 shrink-0 lg:shrink lg:flex-1 grid grid-cols-1 lg:grid-cols-2 gap-3 p-3 lg:p-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] lg:pb-4 items-stretch lg:min-h-0 overflow-visible lg:overflow-hidden ${
            scanShakeKey > 0 && scanStatusAlert ? 'trigoverse-shake' : ''
          }`}
        >
          {/* PANEL RADAR SUDUT */}
          <section className={`bg-[#091326]/95 p-3 lg:p-4 flex flex-col justify-between items-center border transition-colors relative overflow-hidden holo-card gap-2 lg:gap-2.5 shadow-[0_0_28px_rgba(72,223,255,0.14)] ${
            scanStatusAlert
              ? 'border-[#FF2D55]'
              : 'border-[#48DFFF]/50'
          }`}>
            <HoloPanelFX accent={scanStatusAlert ? 'red' : 'cyan'} />
            <HudCorners color={scanStatusAlert ? 'red' : 'cyan'} size="md" />

            <div className="relative z-10 w-full flex items-center justify-between gap-2 border-b border-[#48DFFF]/25 pb-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#48DFFF] animate-pulse" />
                <h2 className="font-ui font-bold text-xs lg:text-sm text-[#7DD3FC] tracking-wider uppercase">PENGATUR SUDUT θ</h2>
              </div>
              <span className="font-body text-xs lg:text-sm font-semibold text-[#FFFFFF] bg-[#060C18] px-2.5 py-0.5 border border-[#48DFFF]/50">
                {mode.toLowerCase()}({angle}°) = <MathText text={formatTrigValue(mode, angle)} />
              </span>
            </div>

            {/* KOTAK PERINTAH TARGET (DIPINDAH KE PENGATUR SUDUT + TANDA PERINTAH) */}
            <div
              className={`relative z-10 w-full px-3 py-2 holo-card border flex flex-wrap sm:flex-nowrap items-center gap-2 ${
                isSimulationComplete
                  ? 'bg-emerald-950/55 border-emerald-400/75'
                  : 'bg-[#060E1F]/95 border-amber-300/75 shadow-[0_0_16px_rgba(251,191,36,0.14)]'
              }`}
            >
              <span
                className={`shrink-0 inline-flex items-center gap-1 px-2 py-0.5 border font-tech text-[10px] tracking-wider font-bold ${
                  isSimulationComplete
                    ? 'bg-emerald-400/20 border-emerald-300 text-emerald-200'
                    : 'bg-amber-400/20 border-amber-300 text-amber-200'
                }`}
              >
                <Terminal className="w-3 h-3" />
                {isSimulationComplete ? 'SELESAI' : 'PERINTAH'}
              </span>
              <p className="text-xs lg:text-sm font-body text-[#FFFFFF] leading-snug">
                <strong className="text-[#7DD3FC]">
                  Target ({currentTarget ? currentTarget.name : 'SELESAI'}):
                </strong>{' '}
                {isSimulationComplete ? (
                  <span className="text-emerald-200 font-semibold">Semua sasaran telah ditemukan.</span>
                ) : (
                  <>
                    Pilih fungsi dan sudut agar{' '}
                    <span className="inline-block text-[#FFD0DC] font-bold bg-[#3B0A18]/80 px-1.5 py-0.5 border border-[#FF2D55]/60 rounded">
                      <MathText text={currentTarget?.mathText ?? ''} />
                    </span>
                  </>
                )}
              </p>
            </div>

            {scanStatusAlert && (
              <div className="relative z-10 w-full px-3 py-1 holo-card bg-[#3B0A18] border border-[#FF2D55] text-[#FFD0D9] font-ui font-semibold text-xs text-center">
                Sinyal belum tepat — periksa bantuan di bawah
              </div>
            )}
            
            <div className="relative z-10 w-full flex lg:flex-col items-center justify-around lg:justify-center gap-3 my-auto">
              <div className={`relative w-32 h-32 sm:w-36 sm:h-36 lg:w-44 lg:h-44 xl:w-48 xl:h-48 aspect-square shrink-0 rounded-full border-2 flex items-center justify-center transition-colors bg-[#070E1C] overflow-hidden ${
                scanStatusAlert
                  ? 'border-[#FF2D55] shadow-[0_0_26px_rgba(255,45,85,0.35)]'
                  : 'border-[#48DFFF]/70 shadow-[0_0_26px_rgba(72,223,255,0.22)]'
              }`}>
                <div
                  className="pointer-events-none absolute inset-0 rounded-full animate-[spin_6s_linear_infinite]"
                  style={{
                    background: scanStatusAlert
                      ? 'conic-gradient(from 0deg, rgba(255,45,85,0.22) 0deg, rgba(255,45,85,0.04) 45deg, transparent 70deg)'
                      : 'conic-gradient(from 0deg, rgba(72,223,255,0.22) 0deg, rgba(72,223,255,0.04) 45deg, transparent 70deg)',
                  }}
                />
                <div className={`absolute inset-1 rounded-full border border-dashed opacity-55 animate-[spin_14s_linear_infinite] ${scanStatusAlert ? 'border-[#FF2D55]' : 'border-[#48DFFF]'}`}></div>
                <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 xl:w-36 xl:h-36 aspect-square rounded-full border border-[#48DFFF]/30 flex items-center justify-center">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 aspect-square rounded-full border border-[#48DFFF]/30" />
                </div>
                
                <span className="absolute right-1.5 lg:right-2 top-1/2 -translate-y-1/2 font-tech text-[9px] lg:text-[10px] text-[#FFFFFF]">0°</span>
                <span className="absolute top-1 lg:top-1.5 left-1/2 -translate-x-1/2 font-tech text-[9px] lg:text-[10px] text-[#FFFFFF]">90°</span>
                <span className="absolute left-1.5 lg:left-2 top-1/2 -translate-y-1/2 font-tech text-[9px] lg:text-[10px] text-[#FFFFFF]">180°</span>
                <span className="absolute bottom-1 lg:bottom-1.5 left-1/2 -translate-x-1/2 font-tech text-[9px] lg:text-[10px] text-[#FFFFFF]">270°</span>

                <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none">
                  {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
                    const rTick = (deg * Math.PI) / 180;
                    const x1 = 50 + 43 * Math.cos(rTick);
                    const y1 = 50 - 43 * Math.sin(rTick);
                    const x2 = 50 + 48 * Math.cos(rTick);
                    const y2 = 50 - 48 * Math.sin(rTick);
                    return (
                      <line
                        key={deg}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="#48DFFF"
                        strokeOpacity={deg % 90 === 0 ? '0.75' : '0.3'}
                        strokeWidth={deg % 90 === 0 ? '1.1' : '0.7'}
                      />
                    );
                  })}
                  <line x1="6" y1="50" x2="94" y2="50" stroke="rgba(72,223,255,0.28)" strokeWidth="0.6" />
                  <line x1="50" y1="6" x2="50" y2="94" stroke="rgba(72,223,255,0.28)" strokeWidth="0.6" />
                  <line
                    x1={tipX}
                    y1="50"
                    x2={tipX}
                    y2={tipY}
                    stroke={mode === 'SIN' ? '#48DFFF' : 'rgba(72,223,255,0.35)'}
                    strokeWidth={mode === 'SIN' ? '2.2' : '0.8'}
                    strokeDasharray={mode === 'SIN' ? undefined : '2,2'}
                  />
                  <line
                    x1="50"
                    y1={tipY}
                    x2={tipX}
                    y2={tipY}
                    stroke={mode === 'COS' ? '#D946EF' : 'rgba(217,70,239,0.35)'}
                    strokeWidth={mode === 'COS' ? '2.2' : '0.8'}
                    strokeDasharray={mode === 'COS' ? undefined : '2,2'}
                  />
                  <line
                    x1="50"
                    y1="50"
                    x2={tipX}
                    y2={tipY}
                    stroke={mode === 'SIN' ? '#48DFFF' : '#D946EF'}
                    strokeWidth="1.9"
                  />
                  <circle
                    cx={tipX}
                    cy={tipY}
                    r="3.4"
                    fill={mode === 'SIN' ? '#48DFFF' : '#D946EF'}
                    stroke="#FFFFFF"
                    strokeWidth="0.8"
                  />
                </svg>
                
                <div className="absolute z-20 w-11 h-11 sm:w-12 sm:h-12 lg:w-14 lg:h-14 aspect-square flex items-center justify-center bg-[#0B1426] rounded-full border border-[#48DFFF]/70 shadow-[0_0_14px_rgba(72,223,255,0.28)]">
                  <div className="text-xs sm:text-sm lg:text-base font-bold font-heading text-[#FFFFFF]">{angle}°</div>
                </div>
              </div>

              <div className="flex lg:hidden flex-col gap-2 flex-1 max-w-[175px]">
                <span className="font-tech text-[10px] text-[#BAE6FD] tracking-wider text-center">FUNGSI RADAR</span>
                <button
                  type="button"
                  onClick={() => {
                    playSfx('ui-click');
                    setMode('SIN');
                    setScanStatusAlert(false);
                    setScanHintMsg(null);
                    setScanStatusMsg('Mode grafik sin(θ) aktif. Sesuaikan sudut θ lalu tekan Pindai Sinyal.');
                  }}
                  className={`space-btn w-full py-2.5 font-ui text-xs font-bold border cursor-pointer ${
                    mode === 'SIN'
                      ? 'bg-[#48DFFF]/25 border-[#48DFFF] text-[#FFFFFF] shadow-[0_0_15px_rgba(72,223,255,0.28)]'
                      : 'bg-[#070E1C] border-[#48DFFF]/45 text-[#E2E8F0]'
                  }`}
                >
                  sin(θ)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playSfx('ui-click');
                    setMode('COS');
                    setScanStatusAlert(false);
                    setScanHintMsg(null);
                    setScanStatusMsg('Mode grafik cos(θ) aktif. Sesuaikan sudut θ lalu tekan Pindai Sinyal.');
                  }}
                  className={`space-btn w-full py-2.5 font-ui text-xs font-bold border cursor-pointer ${
                    mode === 'COS'
                      ? 'bg-[#D946EF]/25 border-[#D946EF] text-[#FFFFFF] shadow-[0_0_15px_rgba(217,70,239,0.28)]'
                      : 'bg-[#070E1C] border-[#D946EF]/45 text-[#E2E8F0]'
                  }`}
                >
                  cos(θ)
                </button>
              </div>
            </div>

            <div className="relative z-10 w-full space-y-2">
              <div className="flex items-center justify-between font-tech text-[11px] sm:text-xs text-[#E2E8F0]">
                <span>0°</span><span className="text-[#7DD3FC] font-bold">GESER BESAR SUDUT θ</span><span>360°</span>
              </div>
              <input 
                type="range" min="0" max="360" step="1" 
                value={angle} 
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setAngle(Number(e.target.value));
                  playSfx('angle-tick');
                  if (scanStatusAlert) setScanStatusAlert(false);
                }} 
                className="w-full accent-[#48DFFF] cursor-pointer h-2.5" 
                disabled={isSimulationComplete} 
              />

              <div className="grid grid-cols-4 gap-1.5">
                <button
                  type="button"
                  disabled={isSimulationComplete}
                  onClick={() => adjustAngle(-5)}
                  className="space-btn py-1.5 bg-[#111D32] border border-[#48DFFF]/45 text-[#F1F5F9] hover:border-[#48DFFF] hover:text-white font-tech text-xs cursor-pointer"
                >
                  −5°
                </button>
                <button
                  type="button"
                  disabled={isSimulationComplete}
                  onClick={() => adjustAngle(-1)}
                  className="space-btn py-1.5 bg-[#111D32] border border-[#48DFFF]/45 text-[#F1F5F9] hover:border-[#48DFFF] hover:text-white font-tech text-xs cursor-pointer"
                >
                  −1°
                </button>
                <button
                  type="button"
                  disabled={isSimulationComplete}
                  onClick={() => adjustAngle(1)}
                  className="space-btn py-1.5 bg-[#111D32] border border-[#48DFFF]/45 text-[#F1F5F9] hover:border-[#48DFFF] hover:text-white font-tech text-xs cursor-pointer"
                >
                  +1°
                </button>
                <button
                  type="button"
                  disabled={isSimulationComplete}
                  onClick={() => adjustAngle(5)}
                  className="space-btn py-1.5 bg-[#111D32] border border-[#48DFFF]/45 text-[#F1F5F9] hover:border-[#48DFFF] hover:text-white font-tech text-xs cursor-pointer"
                >
                  +5°
                </button>
              </div>

              <div className="hidden lg:flex gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    playSfx('ui-click');
                    setMode('SIN');
                    setScanStatusAlert(false);
                    setScanHintMsg(null);
                    setScanStatusMsg('Mode grafik sin(θ) aktif. Sesuaikan sudut θ lalu tekan Pindai Sinyal.');
                  }}
                  className={`space-btn flex-1 py-2 font-ui text-xs lg:text-sm font-bold border cursor-pointer ${
                    mode === 'SIN'
                      ? 'bg-[#48DFFF]/25 border-[#48DFFF] text-[#FFFFFF] shadow-[0_0_15px_rgba(72,223,255,0.28)]'
                      : 'bg-[#070E1C] border-[#48DFFF]/45 text-[#E2E8F0] hover:border-[#48DFFF] hover:text-[#FFFFFF]'
                  }`}
                >
                  sin(θ)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playSfx('ui-click');
                    setMode('COS');
                    setScanStatusAlert(false);
                    setScanHintMsg(null);
                    setScanStatusMsg('Mode grafik cos(θ) aktif. Sesuaikan sudut θ lalu tekan Pindai Sinyal.');
                  }}
                  className={`space-btn flex-1 py-2 font-ui text-xs lg:text-sm font-bold border cursor-pointer ${
                    mode === 'COS'
                      ? 'bg-[#D946EF]/25 border-[#D946EF] text-[#FFFFFF] shadow-[0_0_15px_rgba(217,70,239,0.28)]'
                      : 'bg-[#070E1C] border-[#D946EF]/45 text-[#E2E8F0] hover:border-[#D946EF] hover:text-[#FFFFFF]'
                  }`}
                >
                  cos(θ)
                </button>
              </div>
            </div>
          </section>

          {/* PANEL GRAFIK SINYAL */}
          <section className={`bg-[#091326]/95 border flex flex-col p-3 lg:p-4 transition-colors relative overflow-hidden lg:min-h-0 holo-card shadow-[0_0_28px_rgba(72,223,255,0.14)] ${
            scanStatusAlert
              ? 'border-[#FF2D55]'
              : 'border-[#48DFFF]/50'
          }`}>
            <HoloPanelFX accent={scanStatusAlert ? 'red' : 'cyan'} />
            <HudCorners color={scanStatusAlert ? 'red' : 'cyan'} size="md" />

            <div className="relative z-10 flex items-center justify-between gap-2 border-b border-[#48DFFF]/25 pb-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#48DFFF] animate-pulse" />
                <h2 className="font-ui font-bold text-[#FFFFFF] text-xs sm:text-sm lg:text-base tracking-wide uppercase">GRAFIK SINYAL RADAR</h2>
                <span className="hidden sm:inline font-tech text-[10px] text-[#BAE6FD] tracking-widest">// WAVE-OSCILLOSCOPE</span>
              </div>
              <span className={`font-tech text-[11px] sm:text-xs px-2 py-0.5 border font-bold ${
                mode === 'SIN'
                  ? 'border-[#48DFFF]/70 text-[#7DD3FC] bg-[#48DFFF]/15'
                  : 'border-[#D946EF]/70 text-[#F5D0FE] bg-[#D946EF]/15'
              }`}>
                y = {mode.toLowerCase()}(θ)
              </span>
            </div>
            
            <div className="relative z-10 h-[255px] sm:h-[280px] lg:h-auto lg:flex-1 shrink-0 lg:shrink w-full bg-[#060C18] border border-[#48DFFF]/45 holo-card overflow-hidden shadow-[inset_0_0_24px_rgba(72,223,255,0.08)]">
              <canvas ref={canvasRef} width={600} height={300} className="w-full h-full block"></canvas>
              <div className="pointer-events-none absolute inset-0 holo-scanlines opacity-40" />
              <div className="pointer-events-none absolute top-1.5 right-2 font-tech text-[9px] text-[#BAE6FD] bg-[#070E1C]/85 px-1.5 py-0.5 border border-[#48DFFF]/30">
                GRID: 0°–360° // LIVE
              </div>
            </div>
            
            <div className={`relative z-10 mt-2.5 p-2.5 lg:p-3 holo-card flex flex-col gap-1.5 transition-colors border ${
              isSimulationComplete
                ? 'bg-emerald-950/55 border-emerald-400/80 shadow-[0_0_20px_rgba(52,211,153,0.22)]'
                : scanStatusAlert
                  ? 'bg-[#2D0D1A] border-[#FF2D55]'
                  : 'bg-[#070F1F]/95 border-[#48DFFF]/40'
            }`}>
              <HudCorners color={isSimulationComplete ? 'emerald' : scanStatusAlert ? 'red' : 'cyan'} />
              <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5">
                <div className="min-w-0 flex-1">
                  <p className={`text-[10px] sm:text-[11px] font-tech tracking-wider font-bold ${
                    isSimulationComplete
                      ? 'text-emerald-300'
                      : scanStatusAlert
                        ? 'text-[#FFA6B8]'
                        : 'text-[#BAE6FD]'
                  }`}>
                    {isSimulationComplete
                      ? 'PEMINDAIAN SELESAI ✓'
                      : scanStatusAlert
                        ? 'PERINGATAN PEMINDAIAN'
                        : 'STATUS PEMINDAIAN'}
                  </p>
                  <p className="text-xs lg:text-sm font-body font-medium text-[#FFFFFF] mt-0.5">
                    {isSimulationComplete ? 'Semua koordinat ranjau berhasil direkam.' : scanStatusMsg}
                  </p>
                </div>
                
                {!isSimulationComplete ? (
                  <button onClick={handleScan} className="space-btn shrink-0 w-full sm:w-auto justify-center px-4 py-2.5 bg-[#3978F6] hover:bg-[#48DFFF] text-[#FFFFFF] hover:text-[#070E1C] font-ui font-bold text-xs lg:text-sm shadow-[0_0_16px_rgba(57,120,246,0.35)] flex items-center gap-1.5 cursor-pointer">
                    <Target className="w-4 h-4"/> PINDAI SINYAL
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      playSfx('ui-click');
                      advanceStory();
                    }}
                    className="space-btn shrink-0 w-full sm:w-auto justify-center px-5 py-2.5 bg-emerald-400 hover:bg-[#FFFFFF] text-[#070E1C] font-ui font-bold text-xs lg:text-sm shadow-[0_0_20px_rgba(52,211,153,0.5)] flex items-center gap-1.5 cursor-pointer animate-pulse"
                  >
                    LANJUTKAN <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>

              {scanHintMsg && !isSimulationComplete && (
                <div className="flex items-start gap-2 font-body text-xs text-[#FFFFFF] border-t border-[#FF2D55]/40 pt-1.5 leading-snug">
                  <HelpCircle className="w-4 h-4 text-[#FF859D] shrink-0 mt-0.5" />
                  <span>{scanHintMsg}</span>
                </div>
              )}
            </div>
          </section>
        </main>
      </div>
    );
  }

  return null;
};

// ============================================================================
// PERTARUNGAN PUNCAK (/boss)
// ============================================================================

export const BossStage: React.FC = () => {
  const navigate = useNavigate();
  const [bossHp, setBossHp] = useState<number>(100);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    playBgm('/assets/bgm-exploration.mp3');
  }, []);

  const question = {
    prompt: "Perangkat lunak perusak Kastolan mengunci katup turbin. Jika tan θ = 1 di Kuadran I, berapakah besar sudut θ?",
    options: [
      {
        id: 1,
        text: `30° (sin 30° = ${HALF_FRACTION_TOKEN})`,
        correct: false,
        hint: 'Bantuan: Ingat tan θ = sin θ / cos θ. Pada sudut 30°, nilai sin 30° lebih kecil daripada cos 30°, sehingga hasil baginya belum bernilai 1.',
      },
      {
        id: 2,
        text: "45° (sin 45° = cos 45°)",
        correct: true,
        hint: '',
      },
      {
        id: 3,
        text: `60° (tan 60° = ${SQRT_3_TOKEN})`,
        correct: false,
        hint: 'Bantuan: Pada sudut 60°, nilai sin 60° lebih besar daripada cos 60°, sehingga hasil bagi sin 60° / cos 60° lebih besar dari 1.',
      },
      {
        id: 4,
        text: "90° (tan 90° tidak terdefinisi)",
        correct: false,
        hint: 'Bantuan: Karena cos 90° = 0, pembagian sin 90° / cos 90° tidak terdefinisi. Cari sudut di Kuadran I saat nilai sin θ dan cos θ sama besar!',
      },
    ]
  };

  const handleAttack = () => {
    if (selectedAnswer === null) return;
    const opt = question.options.find(o => o.id === selectedAnswer);
    if (opt?.correct) {
      playSfx('boss-hit');
      setBossHp(0);
      setFeedback("SERANGAN BERHASIL! Enkripsi Kastolan runtuh sepenuhnya!");
      localStorage.setItem('trigoverse_progress', '5');
    } else if (opt) {
      playSfx('error');
      setFeedback(opt.hint);
    }
  };

  return (
    <div className="w-full h-[100dvh] relative overflow-y-auto overflow-x-hidden space-nebula-bg text-[#FFFFFF] flex flex-col justify-between p-4 sm:p-5 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] select-none">
      <SpaceCyberStyles />
      <SpaceBackground imageSrc="/assets/bg-kabin-hologram1.jpg" />

      <header className="relative z-10 shrink-0 flex items-center justify-between gap-2 border-b border-[#D946EF]/40 pb-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            onClick={() => {
              playSfx('ui-click');
              navigate('/map');
            }}
            className="space-btn shrink-0 cursor-pointer px-3 py-1.5 bg-[#111D32] border border-[#D946EF]/55 hover:border-[#48DFFF] text-[#FFFFFF] flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" /><span className="text-xs font-ui font-semibold hidden sm:inline">PETA SEKTOR</span>
          </button>
          <ShieldAlert className="w-5 h-5 sm:w-6 sm:h-6 text-[#D946EF] animate-pulse shrink-0" />
          <h1 className="font-heading font-bold text-sm sm:text-base lg:text-xl text-[#FFFFFF] truncate">AMBIL ALIH KILANG!</h1>
        </div>
        <AudioToggleButton />
      </header>

      <main className="relative z-10 max-w-3xl mx-auto w-full my-auto py-4">
        <div className="relative bg-[#091326]/95 border border-[#D946EF]/55 holo-shell p-4 sm:p-6 lg:p-8 backdrop-blur-md shadow-[0_0_40px_rgba(7,14,28,0.85)] overflow-hidden">
          <div className="pointer-events-none absolute inset-0 space-grid-overlay opacity-20" />
          <HudCorners color="magenta" size="md" />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 mb-2">
            <h2 className="font-heading font-bold text-[#F5D0FE] text-base sm:text-lg">SISTEM INDUK KASTOLAN V.3</h2>
            <span className="font-tech text-xs sm:text-sm text-[#D946EF]">INTEGRITAS: {bossHp}%</span>
          </div>

          <div className="relative z-10 w-full h-3 bg-[#070E1C] rounded-full overflow-hidden border border-[#D946EF]/40 mb-5">
            <div style={{ width: `${bossHp}%` }} className="h-full bg-gradient-to-r from-[#D946EF] via-[#3978F6] to-[#48DFFF] transition-all duration-500" />
          </div>

          {bossHp > 0 ? (
            <div className="relative z-10">
              <p className="font-body text-sm sm:text-base lg:text-lg text-[#FFFFFF] leading-relaxed mb-5">{question.prompt}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 mb-5">
                {question.options.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => {
                      playSfx('ui-click');
                      setSelectedAnswer(opt.id);
                      setFeedback(null);
                    }}
                    className={`space-btn cursor-pointer p-3 sm:p-3.5 border text-left text-xs sm:text-sm font-body font-medium ${
                      selectedAnswer === opt.id
                        ? 'border-[#48DFFF] bg-[#3978F6]/30 text-[#FFFFFF]'
                        : 'border-[#48DFFF]/30 bg-[#070F1F] text-[#E2E8F0] hover:text-[#FFFFFF]'
                    }`}
                  >
                    <MathText text={opt.text} />
                  </button>
                ))}
              </div>
              {feedback && (
                <div className={`relative p-3 sm:p-3.5 holo-card text-xs sm:text-sm font-body mb-4 border flex items-start gap-2.5 ${
                  feedback.includes('BERHASIL')
                    ? 'bg-[#48DFFF]/20 border-[#48DFFF]/60 text-[#FFFFFF]'
                    : 'bg-[#2D0D1A] border-[#FF2D55] text-[#FFFFFF]'
                }`}>
                  <HudCorners color={feedback.includes('BERHASIL') ? 'cyan' : 'red'} />
                  <HelpCircle className="w-4 h-4 text-[#FF6B8B] shrink-0 mt-0.5" />
                  <span>{feedback}</span>
                </div>
              )}
              <button
                onClick={handleAttack}
                disabled={selectedAnswer === null}
                className="space-btn cursor-pointer w-full py-3 bg-[#3978F6] hover:bg-[#48DFFF] disabled:opacity-50 text-[#FFFFFF] hover:text-[#070E1C] font-ui font-bold text-xs sm:text-sm tracking-wider"
              >
                EKSEKUSI PEMULIHAN
              </button>
            </div>
          ) : (
            <div className="relative z-10 text-center py-4 sm:py-6 space-y-4">
              <h3 className="font-heading font-bold text-lg sm:text-2xl text-[#48DFFF]">PROGRAM PERUSAK BERHASIL DIBERSIHKAN!</h3>
              <button
                onClick={() => {
                  playSfx('ui-click');
                  navigate('/quotes');
                }}
                className="space-btn cursor-pointer px-6 sm:px-8 py-3 bg-[#48DFFF] text-[#070E1C] font-ui font-bold text-xs sm:text-sm flex items-center justify-center mx-auto gap-2"
              >
                LIHAT KESIMPULAN <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

// ============================================================================
// LAYAR PENUTUP (/quotes)
// ============================================================================

export const EndQuotes: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    playBgm('/assets/bgm-exploration.mp3');
    playSfx('victory');
  }, []);

  const handlePlayAgain = () => {
    playSfx('ui-click');
    localStorage.setItem('trigoverse_progress', '1');
    clearStorageKeys(SECTOR1_STORAGE_KEYS);
    clearStorageKeys(SECTOR2_STORAGE_KEYS);
    navigate('/');
  };

  return (
    <div className="w-full h-[100dvh] relative overflow-y-auto overflow-x-hidden space-nebula-bg text-[#FFFFFF] flex flex-col justify-between p-4 sm:p-5 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] select-none">
      <SpaceCyberStyles />
      <SpaceBackground imageSrc="/assets/bg-kabin-hologram1.jpg" />

      <header className="relative z-10 shrink-0 flex items-center justify-between gap-2 border-b border-[#48DFFF]/30 pb-3">
        <div className="flex items-center gap-2 text-[#48DFFF] font-heading text-xs sm:text-sm truncate">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span className="truncate">PENUTUP MISI // MISI SELESAI</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <AudioToggleButton />
          <button
            onClick={() => {
              playSfx('ui-click');
              navigate('/menu');
            }}
            className="space-btn cursor-pointer px-3 py-1.5 bg-[#111D32] border border-[#48DFFF]/45 hover:border-[#48DFFF] text-xs font-ui font-semibold text-[#FFFFFF] flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">MENU UTAMA</span>
          </button>
        </div>
      </header>

      <main className="relative z-10 max-w-2xl mx-auto w-full text-center my-auto py-4">
        <div className="relative bg-[#091326]/95 border border-[#48DFFF]/45 holo-shell p-5 sm:p-7 lg:p-10 backdrop-blur-md shadow-[0_0_50px_rgba(7,14,28,0.85)] overflow-hidden">
          <div className="pointer-events-none absolute inset-0 space-grid-overlay opacity-20" />
          <HudCorners color="cyan" size="md" />

          <div className="relative z-10 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#3978F6]/25 border border-[#48DFFF]/60 flex items-center justify-center mx-auto mb-4 sm:mb-5 text-[#48DFFF]">
            <Award className="w-6 h-6 sm:w-7 sm:h-7" />
          </div>

          <blockquote className="relative z-10 font-heading text-lg sm:text-2xl lg:text-3xl font-bold text-[#FFFFFF] leading-snug mb-4 sm:mb-5">
            &ldquo;Matematika bukanlah tentang angka, rumus, atau komputasi; matematika adalah tentang pemahaman.&rdquo;
          </blockquote>

          <cite className="relative z-10 block font-ui text-sm sm:text-base lg:text-lg text-[#48DFFF] font-semibold mb-4 sm:mb-5 not-italic">
            — William Paul Thurston (Peraih Medali Fields)
          </cite>

          <p className="relative z-10 font-body text-xs sm:text-sm lg:text-base text-[#E2E8F0] max-w-lg mx-auto leading-relaxed mb-6 sm:mb-7">
            Dengan menguasai trigonometri, kamu tidak hanya memecahkan soal ujian sekolah—kamu menguasai bahasa yang digunakan para insinyur, pelaut, dan penjelajah antariksa untuk mengubah dunia.
          </p>

          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <button
              onClick={handlePlayAgain}
              className="space-btn cursor-pointer w-full sm:w-auto px-6 py-3 bg-[#48DFFF] hover:bg-[#FFFFFF] text-[#070E1C] font-ui text-xs lg:text-sm font-bold tracking-wider uppercase"
            >
              MAIN LAGI DARI AWAL
            </button>
            <button
              onClick={() => {
                playSfx('ui-click');
                navigate('/menu');
              }}
              className="space-btn cursor-pointer w-full sm:w-auto px-6 py-3 bg-[#111D32] hover:bg-[#3978F6]/25 border border-[#48DFFF]/45 text-[#FFFFFF] font-ui text-xs lg:text-sm font-bold tracking-wider uppercase"
            >
              MENU UTAMA
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

// ============================================================================
// MENU UTAMA (/menu)
// ============================================================================

export const MainMenu: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    playBgm('/assets/bgm-exploration.mp3');
  }, []);

  const goWithAudio = (path: string) => {
    playSfx('ui-click');
    playBgm('/assets/bgm-exploration.mp3');
    navigate(path);
  };

  return (
    <div className="w-full h-[100dvh] relative overflow-y-auto overflow-x-hidden space-nebula-bg text-[#FFFFFF] flex flex-col justify-between p-4 sm:p-5 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] select-none">
      <SpaceCyberStyles />
      <SpaceBackground imageSrc="/assets/bg-kabin-radar1.jpg" />

      <header className="relative z-10 shrink-0 flex items-center justify-between gap-2 border-b border-[#48DFFF]/30 pb-3">
        <div className="flex items-center gap-2 min-w-0">
          <button onClick={() => goWithAudio('/')} className="space-btn shrink-0 cursor-pointer p-2 bg-[#111D32] border border-[#48DFFF]/45 hover:border-[#48DFFF] text-[#48DFFF] mr-1">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <span className="w-2.5 h-2.5 rounded-full bg-[#48DFFF] animate-pulse shrink-0" />
          <span className="font-heading font-bold text-[#FFFFFF] text-sm sm:text-base tracking-wider truncate">PUSAT TRIGOVERSE</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="font-tech text-xs text-[#CBD5E1] hidden sm:block">AKADEMI OCEANIC // KONTROL NAVIGASI</span>
          <AudioToggleButton />
        </div>
      </header>

      <main className="relative z-10 max-w-md mx-auto w-full my-auto py-4">
        <div className="relative bg-[#091326]/95 border border-[#48DFFF]/40 holo-shell p-4 sm:p-6 shadow-[0_0_40px_rgba(7,14,28,0.85)] space-y-2.5 sm:space-y-3 overflow-hidden">
          <div className="pointer-events-none absolute inset-0 space-grid-overlay opacity-20" />
          <HudCorners color="cyan" size="md" />

          <div className="relative z-10 text-center mb-4">
            <p className="font-tech text-[10px] tracking-[0.22em] text-[#48DFFF] mb-1">NAV-CONSOLE // AEGIS</p>
            <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#FFFFFF] uppercase mb-1">
              MENU UTAMA
            </h1>
            <p className="font-body text-xs sm:text-sm text-[#CBD5E1]">Pilih modul operasional Trigoverse</p>
          </div>

          <button
            onClick={() => goWithAudio('/')}
            className="relative z-10 space-btn cursor-pointer w-full p-3.5 bg-[#070F1F]/95 hover:bg-[#3978F6]/25 border border-[#48DFFF]/40 hover:border-[#48DFFF] text-left font-ui text-xs sm:text-sm font-bold flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <Play className="w-5 h-5 text-[#48DFFF] group-hover:scale-110 transition-transform shrink-0" />
              <span>HALAMAN PEMBUKA</span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#CBD5E1] group-hover:text-[#48DFFF] shrink-0" />
          </button>

          <button
            onClick={() => goWithAudio('/intro')}
            className="relative z-10 space-btn cursor-pointer w-full p-3.5 bg-[#070F1F]/95 hover:bg-[#3978F6]/25 border border-[#48DFFF]/40 hover:border-[#48DFFF] text-left font-ui text-xs sm:text-sm font-bold flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <Terminal className="w-5 h-5 text-[#48DFFF] group-hover:scale-110 transition-transform shrink-0" />
              <span>PENGANTAR CERITA INTERAKTIF</span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#CBD5E1] group-hover:text-[#48DFFF] shrink-0" />
          </button>

          <button
            onClick={() => goWithAudio('/confirmation')}
            className="relative z-10 space-btn cursor-pointer w-full p-3.5 bg-[#070F1F]/95 hover:bg-[#3978F6]/25 border border-[#48DFFF]/40 hover:border-[#48DFFF] text-left font-ui text-xs sm:text-sm font-bold flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <ShieldAlert className="w-5 h-5 text-[#48DFFF] group-hover:scale-110 transition-transform shrink-0" />
              <span>KONFIRMASI MISI</span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#CBD5E1] group-hover:text-[#48DFFF] shrink-0" />
          </button>

          <button
            onClick={() => goWithAudio('/map')}
            className="relative z-10 space-btn cursor-pointer w-full p-3.5 bg-[#070F1F]/95 hover:bg-[#3978F6]/25 border border-[#48DFFF]/40 hover:border-[#48DFFF] text-left font-ui text-xs sm:text-sm font-bold flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-[#48DFFF] group-hover:scale-110 transition-transform shrink-0" />
              <span>PETA SEKTOR KILANG</span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#CBD5E1] group-hover:text-[#48DFFF] shrink-0" />
          </button>

          <button
            onClick={() => goWithAudio('/boss')}
            className="relative z-10 space-btn cursor-pointer w-full p-3.5 bg-[#070F1F]/95 hover:bg-[#D946EF]/20 border border-[#D946EF]/50 hover:border-[#D946EF] text-left font-ui text-xs sm:text-sm font-bold flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <Cpu className="w-5 h-5 text-[#D946EF] group-hover:scale-110 transition-transform shrink-0" />
              <span className="text-[#F5D0FE]">PERTARUNGAN PUNCAK: KASTOLAN</span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#D946EF] shrink-0" />
          </button>
        </div>
      </main>

      <footer className="relative z-10 shrink-0 text-center text-[11px] sm:text-xs font-tech text-[#CBD5E1] pt-2">
        TRIGOVERSE 2026 // SPACE EXPLORATION × CYBERPUNK EDITION
      </footer>
    </div>
  );
};
