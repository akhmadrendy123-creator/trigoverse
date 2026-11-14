import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShieldAlert, MapPin, Award, ArrowLeft, Play, Cpu, 
  ChevronRight, Terminal, ScanFace, LineChart, Target, Factory, Sparkles, Activity, Compass, HelpCircle
} from 'lucide-react';

// ============================================================================
// KONFIGURASI FONT & GAYA VISUAL SPACE EXPLORATION × CYBERPUNK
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

      /* Bingkai Hologram Space-HUD yang elegan & bersih */
      .holo-shell {
        clip-path: polygon(
          0 16px, 16px 0,
          calc(100% - 16px) 0, 100% 16px,
          100% calc(100% - 16px), calc(100% - 16px) 100%,
          16px 100%, 0 calc(100% - 16px)
        );
      }
      .holo-card {
        clip-path: polygon(
          0 10px, 10px 0,
          calc(100% - 10px) 0, 100% 10px,
          100% calc(100% - 10px), calc(100% - 10px) 100%,
          10px 100%, 0 calc(100% - 10px)
        );
      }
      .space-btn {
        position: relative;
        overflow: hidden;
        clip-path: polygon(
          8px 0, 100% 0,
          100% calc(100% - 8px), calc(100% - 8px) 100%,
          0 100%, 0 8px
        );
        transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.24s ease, background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
      }
      .space-btn::before {
        content: '';
        position: absolute;
        top: 0;
        left: -135%;
        width: 60%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(234, 243, 255, 0.28), transparent);
        transform: skewX(-22deg);
        transition: left 0.55s ease;
        pointer-events: none;
      }
      .space-btn:hover::before {
        left: 155%;
      }
      .space-btn:hover {
        transform: translateY(-1.5px);
      }
      .space-btn:active {
        transform: scale(0.97) translateY(0.5px);
      }

      /* Latar Kosmik Deep Space Navy + Nebula Halus */
      .space-nebula-bg {
        background-color: #070E1C;
        background-image:
          radial-gradient(circle at 18% 22%, rgba(57, 120, 246, 0.16) 0%, transparent 45%),
          radial-gradient(circle at 82% 78%, rgba(217, 70, 239, 0.12) 0%, transparent 48%),
          radial-gradient(circle at 50% 50%, rgba(72, 223, 255, 0.06) 0%, transparent 65%);
      }
      .space-grid-overlay {
        background-image:
          linear-gradient(rgba(72, 223, 255, 0.045) 1px, transparent 1px),
          linear-gradient(90deg, rgba(72, 223, 255, 0.045) 1px, transparent 1px);
        background-size: 36px 36px;
      }
    `}</style>
  );
};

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
        strokeWidth="1.9"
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
}> = ({ top, bottom, lineClassName = 'border-[#48DFFF]/70' }) => (
  <div className="inline-flex items-center gap-1 font-body font-medium align-middle">
    <div className="flex flex-col items-center leading-tight">
      <span className={`border-b-[1.5px] ${lineClassName} px-1.5 pb-0.5 inline-flex items-center justify-center`}>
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
  widthClass = 'w-13 md:w-14',
  inputRef,
}) => {
  const hasRoot = value.startsWith('√');
  const innerRadicand = hasRoot ? value.slice(1) : value;

  const stateStyle =
    status === 'err'
      ? 'border-[#D946EF] bg-[#D946EF]/15 text-[#F5D0FE] shadow-[0_0_12px_rgba(217,70,239,0.4)]'
      : status === 'ok'
        ? 'border-[#48DFFF] bg-[#48DFFF]/15 text-[#EAF3FF] shadow-[0_0_10px_rgba(72,223,255,0.3)]'
        : isActive
          ? 'border-[#48DFFF] bg-[#3978F6]/20 text-[#EAF3FF] shadow-[0_0_12px_rgba(72,223,255,0.35)]'
          : 'border-[#3978F6]/50 bg-[#070E1C] text-[#EAF3FF] hover:border-[#48DFFF]/80';

  if (hasRoot) {
    return (
      <div
        onClick={onFocus}
        className={`${widthClass} h-7 md:h-8 rounded-md border px-1.5 inline-flex items-center justify-center font-body text-xs md:text-sm font-semibold transition-all ${stateStyle}`}
      >
        <svg
          viewBox="0 0 14 22"
          className="w-3 h-4 shrink-0 overflow-visible"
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
          className="w-full min-w-0 bg-transparent text-center font-body text-xs md:text-sm font-semibold text-current outline-none border-t-[1.7px] border-current pt-[1px] leading-none"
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
      className={`${widthClass} h-7 md:h-8 rounded-md text-center font-body text-xs md:text-sm font-semibold outline-none border transition-all ${stateStyle}`}
    />
  );
};

const HALF_FRACTION_TOKEN = '{{HALF_FRACTION}}';
const SIN_OVER_COS_TOKEN = '{{SIN_OVER_COS}}';
const SQRT_3_TOKEN = '{{SQRT_3}}';
const TAN_N_FORMULA_TOKEN = '{{TAN_N_FORMULA}}';

const MathText: React.FC<{ text: string }> = ({ text }) => {
  const parts = text.split(/(\{\{HALF_FRACTION\}\}|\{\{SIN_OVER_COS\}\}|\{\{SQRT_3\}\}|\{\{TAN_N_FORMULA\}\})/g);
  return (
    <>
      {parts.map((part, index) => (
        <React.Fragment key={index}>
          {part === HALF_FRACTION_TOKEN ? (
            <MathFraction top="1" bottom="2" lineClassName="border-current" />
          ) : part === SIN_OVER_COS_TOKEN ? (
            <MathFraction top="sin θ" bottom="cos θ" lineClassName="border-current" />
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

  return (
    <div className="w-screen h-screen space-nebula-bg relative overflow-hidden select-none font-body text-[#EAF3FF] flex flex-col">
      <SpaceCyberStyles />
      <div className="absolute inset-0 space-grid-overlay pointer-events-none"></div>

      <header className="relative z-10 w-full px-6 py-4 md:px-12 md:py-6 flex justify-between items-center border-b border-[#48DFFF]/20 bg-[#0B1426]/80 backdrop-blur-md">
        <div className="flex items-center gap-3 md:gap-4">
          <button
            onClick={() => navigate('/intro')}
            className="space-btn p-2.5 bg-[#111D32] border border-[#48DFFF]/40 text-[#48DFFF] hover:bg-[#48DFFF] hover:text-[#070E1C] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" />
          </button>
          
          <div className="w-10 h-10 md:w-11 md:h-11 rounded-lg bg-[#111D32] border border-[#48DFFF]/40 flex items-center justify-center">
            <ShieldAlert className="w-5 h-5 text-[#48DFFF]" />
          </div>
          <div>
            <h2 className="font-heading font-bold text-[#EAF3FF] tracking-wider text-sm md:text-base">PUSAT KOMANDO AEGIS</h2>
            <div className="font-tech text-xs text-[#A9BAD0] flex items-center gap-2 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-[#48DFFF] animate-pulse"></span>
              TELEMETRI ORBIT TERHUBUNG
            </div>
          </div>
        </div>
        
        <div className="text-right hidden sm:block">
          <div className="font-tech text-[11px] text-[#A9BAD0] tracking-widest">WAKTU SISTEM</div>
          <div className="font-heading text-[#48DFFF] tracking-wider text-sm md:text-base">
            2026.11.10 // 06:03:00
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1 flex items-center px-6 md:px-16 lg:px-24">
        <div className="max-w-4xl w-full flex flex-col gap-5 md:gap-6">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-[#D946EF]/15 border border-[#D946EF]/45 text-[#F5D0FE] font-tech text-xs tracking-[0.2em] rounded flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D946EF] animate-pulse"></span> OTORISASI OMEGA
            </span>
          </div>

          <div className="flex flex-col">
            <h3 className="font-ui text-base md:text-xl text-[#48DFFF] font-semibold tracking-[0.2em] mb-1">MISI KELAS OMEGA:</h3>
            <h1 className="font-heading font-extrabold text-4xl md:text-6xl lg:text-7xl text-[#EAF3FF] uppercase tracking-tight leading-[1.1] drop-shadow-[0_0_25px_rgba(72,223,255,0.22)]">
              ULTRA OCEANIC-X
            </h1>
            <h2 className="font-ui font-bold text-xl md:text-3xl text-[#A9BAD0] uppercase tracking-[0.25em] mt-2 md:mt-3">
              AMBIL ALIH KILANG
            </h2>
          </div>

          <div className="mt-4 md:mt-6 relative inline-block group w-fit">
            <button 
              onClick={() => navigate('/map')} 
              className="space-btn relative flex items-stretch bg-[#111D32] border border-[#48DFFF] hover:bg-[#48DFFF] text-[#EAF3FF] hover:text-[#070E1C] cursor-pointer shadow-[0_0_24px_rgba(72,223,255,0.2)]"
            >
              <div className="px-7 py-4 md:px-10 md:py-5 font-ui font-bold text-base md:text-xl tracking-[0.18em]">MULAI MISI</div>
              <div className="px-4 py-4 md:px-6 md:py-5 border-l border-[#48DFFF]/30 flex items-center justify-center bg-[#3978F6]/20">
                <ChevronRight className="w-5 h-5 md:w-7 md:h-7" />
              </div>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

// ============================================================================
// PETA KEMAJUAN MISI (/map)
// ============================================================================

export const LevelMap: React.FC = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState<number>(1);

  useEffect(() => {
    const savedProgress = localStorage.getItem('trigoverse_progress');
    if (savedProgress) setProgress(Number(savedProgress));
  }, []);

  const resetProgress = () => {
    localStorage.setItem('trigoverse_progress', '1');
    setProgress(1);
  };

  const nodes = [
    { id: 1, route: '/story/1', title: 'RADAR SUDUT ISTIMEWA', icon: Target, isBoss: false, code: 'SEC-01' },
    { id: 2, route: '/story/2', title: 'KODE IDENTITAS', icon: ScanFace, isBoss: false, code: 'SEC-02' },
    { id: 3, route: '/story/3', title: 'JEBAKAN TRIGONOMETRI', icon: LineChart, isBoss: false, code: 'SEC-03' },
    { id: 4, route: '/boss', title: 'AMBIL ALIH KILANG!', icon: Factory, isBoss: true, code: 'CORE-X' },
  ];

  const handleNodeClick = (nodeId: number, route: string) => {
    if (nodeId <= progress) navigate(route);
  };

  return (
    <div className="w-screen h-screen space-nebula-bg relative overflow-hidden select-none flex flex-col font-body text-[#EAF3FF]">
      <SpaceCyberStyles />
      <div className="absolute inset-0 space-grid-overlay pointer-events-none"></div>

      <div className="absolute top-4 left-4 right-4 md:top-7 md:left-8 md:right-8 flex justify-between items-start z-20 pointer-events-none">
        <div className="flex flex-col gap-2">
          <button 
            onClick={() => navigate('/confirmation')}
            className="space-btn pointer-events-auto px-4 py-2 bg-[#111D32]/90 border border-[#48DFFF]/40 text-[#48DFFF] hover:bg-[#48DFFF] hover:text-[#070E1C] text-xs font-bold font-ui tracking-widest flex items-center gap-2 backdrop-blur-md cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> KEMBALI KE ARAHAN MISI
          </button>
          <div className="pointer-events-auto">
            <button onClick={resetProgress} className="space-btn px-2.5 py-1 bg-[#111D32]/80 border border-[#D946EF]/40 text-[#A9BAD0] hover:text-[#F5D0FE] hover:border-[#D946EF] text-[10px] font-tech cursor-pointer">
              [DEV: ATUR ULANG KEMAJUAN]
            </button>
          </div>
        </div>

        <div className="text-right hidden sm:flex flex-col items-end gap-1">
          <div className="flex gap-4 font-tech text-[11px] text-[#A9BAD0] tracking-widest">
            <span>NAVIGASI SEKTOR</span>
            <span>KOORDINAT 23.918</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-[1px] w-16 bg-[#48DFFF]/40"></div>
            <span className="font-heading font-bold text-[#48DFFF] text-sm tracking-widest">PETA TAKTIS OCEANIC</span>
          </div>
        </div>
      </div>

      <div className="flex-1 relative z-10 flex flex-col items-center justify-center w-full px-4 md:px-12 mt-8">
        <div className="relative w-full max-w-6xl p-8 md:p-14 bg-[#111D32]/85 backdrop-blur-lg border border-[#48DFFF]/30 holo-shell shadow-[0_0_40px_rgba(7,14,28,0.8)]">
          <div className="absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-[#070E1C] -translate-y-1/2 z-0 hidden sm:block">
            <div 
              className="h-full bg-gradient-to-r from-[#3978F6] to-[#48DFFF] shadow-[0_0_12px_rgba(72,223,255,0.5)] transition-all duration-700 ease-out relative" 
              style={{ width: `${((progress - 1) / 3) * 100}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-[#EAF3FF] rounded-full shadow-[0_0_10px_#48DFFF]"></div>
            </div>
          </div>

          <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-8 sm:gap-2 relative z-10">
            {nodes.map((node) => {
              const isUnlocked = node.id <= progress;
              const isCurrent = node.id === progress;
              const NodeIcon = isUnlocked ? node.icon : ShieldAlert; 
              
              const baseColor = !isUnlocked 
                ? 'border-[#A9BAD0]/25 text-[#A9BAD0]/50 bg-[#0B1426]/80' 
                : (node.isBoss 
                    ? 'border-[#D946EF] text-[#F5D0FE] bg-[#D946EF]/15 shadow-[0_0_24px_rgba(217,70,239,0.28)]' 
                    : 'border-[#48DFFF] text-[#EAF3FF] bg-[#3978F6]/20 shadow-[0_0_24px_rgba(72,223,255,0.22)]');

              return (
                <div key={node.id} className="relative flex flex-col items-center flex-1">
                  <div className={`font-tech text-[11px] mb-2.5 tracking-widest ${isUnlocked ? (node.isBoss ? 'text-[#D946EF]' : 'text-[#48DFFF]') : 'text-[#A9BAD0]/50'}`}>
                    [{node.code}]
                  </div>
                  <button
                    onClick={() => handleNodeClick(node.id, node.route)}
                    disabled={!isUnlocked}
                    className={`relative group flex flex-col items-center justify-center outline-none transition-transform active:scale-95 ${!isUnlocked ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                  >
                    {isUnlocked && (
                      <div className={`absolute -inset-2.5 rounded-full border border-dashed opacity-50 animate-[spin_12s_linear_infinite] ${node.isBoss ? 'border-[#D946EF]' : 'border-[#48DFFF]'}`}></div>
                    )}
                    <div className={`
                      relative w-16 h-16 md:w-24 md:h-24 rounded-full border-2 flex items-center justify-center transition-all duration-300 backdrop-blur-sm z-10
                      ${baseColor}
                      ${isUnlocked ? 'group-hover:scale-105' : ''}
                    `}>
                      <NodeIcon className={`w-7 h-7 md:w-10 md:h-10 ${isCurrent ? 'animate-pulse' : ''}`} strokeWidth={1.6} />
                    </div>
                  </button>
                  <div className={`mt-4 font-ui font-bold text-center text-xs md:text-sm max-w-[140px] md:max-w-[175px] tracking-wide leading-snug
                    ${isUnlocked && node.isBoss ? 'text-[#F5D0FE]' : (isUnlocked ? 'text-[#EAF3FF]' : 'text-[#A9BAD0]/50')}
                  `}>
                    {node.title}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 w-full p-4 md:p-6 flex justify-between items-end z-20 pointer-events-none">
        <div className="flex flex-col gap-1.5 w-1/3">
           <div className="h-1.5 w-full bg-[#111D32] rounded-full overflow-hidden">
             <div className="h-full bg-gradient-to-r from-[#3978F6] to-[#48DFFF] transition-all duration-700" style={{ width: `${(progress / 4) * 100}%` }}></div>
           </div>
           <span className="font-tech text-[11px] text-[#A9BAD0] tracking-widest">KEMAJUAN DEKRIPSI SEKTOR</span>
        </div>

        <div className={`font-tech text-xs px-4 py-2 border rounded-lg backdrop-blur-md
          ${progress === 4 ? 'bg-[#D946EF]/15 border-[#D946EF]/50 text-[#F5D0FE]' : 'bg-[#111D32]/90 border-[#48DFFF]/40 text-[#48DFFF]'}
        `}>
          {progress === 4 ? 'SINYAL INTI KASTOLAN TERDETEKSI' : 'STATUS: MENUNGGU PENYELESAIAN SEKTOR'}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// TIPE DATA & URUTAN ADEGAN SEKTOR 1 (TERMASUK DIALOG TAN θ DARI PDF)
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
  tegak: string;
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
  
  { type: 'simulation' },
  
  { type: 'dialogue', bg: '/assets/bg-kabin-radar.jpg', char: '/assets/mikael-terbang.png', speaker: 'MIKAEL', tail: 'left', text: 'Fiuh, untung kita berhasil mendeteksi setiap ranjau yang tersebar di berbagai kedalaman. Tapi, kenapa ya kok radar kita baru bisa mendeteksinya secara manual dengan menyesuaikan sudutnya?' },
  { type: 'dialogue', bg: '/assets/bg-kabin-radar.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: 'Itu karena radar kita menggunakan grafik fungsi trigonometri untuk mendeteksi di kedalaman tertentu. Grafik itu akan berubah menyesuaikan sudut yang kita masukkan.' },
  { type: 'dialogue', bg: '/assets/bg-kabin-radar.jpg', char: '/assets/mikael-terbang.png', speaker: 'MIKAEL', tail: 'left', text: 'Tapi kenapa mereka hanya meletakkan ranjau itu di kedalaman yang sesuai dengan sudut tertentu? Ada apa dengan sudut-sudut tersebut?' },
  { type: 'dialogue', bg: '/assets/bg-kabin-radar.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: `Sudut-sudut tersebut adalah Sudut Istimewa. Kenapa disebut begitu? Soalnya nilai sin θ dan cos θ dari sudut-sudut tersebut bukan angka desimal acak seperti sudut-sudut lainnya. Misalnya, nilai sin 30° adalah ${HALF_FRACTION_TOKEN}. Berbeda dengan nilai sin 25° yang nilainya ≈ 0,42261...` },
  { type: 'dialogue', bg: '/assets/bg-kabin-radar.jpg', char: '/assets/mikael-terbang.png', speaker: 'MIKAEL', tail: 'left', text: 'Ohh, begitu. Emang, dari mana nilai sin dan cos dari sudut istimewa tersebut?' },
  { type: 'dialogue', bg: '/assets/bg-kabin-radar.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: 'Coba lihat layar hologram ini, Kel. Misalnya kita punya sebuah segitiga siku-siku sama kaki dengan salah satu sudutnya 45° dan panjang dua sisi siku-sikunya masing-masing 1. Dengan Teorema Pythagoras, kita bisa mencari panjang sisi miringnya terlebih dahulu, lalu menentukan nilai sin(45°) dan cos(45°). Ayo lengkapi perhitungannya!' },
  
  { type: 'materi', bg: '/assets/bg-kabin-hologram.jpg', materiType: 'segitiga45' },

  { type: 'dialogue', bg: '/assets/bg-kabin-hologram.jpg', char: '/assets/mikael-terbang.png', speaker: 'MIKAEL', tail: 'left', text: 'Mantap! Sekarang nilai untuk sudut 45° sudah ketemu. Lalu, dari mana kita mendapatkan nilai sudut istimewa 30° dan 60°, El?' },
  { type: 'dialogue', bg: '/assets/bg-kabin-hologram.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: 'Untuk sudut 30° dan 60°, kita mulai dari sebuah segitiga sama sisi yang panjang setiap sisinya 2, lalu kita bagi dua tepat di tengah sehingga terbentuk dua segitiga siku-siku dengan alas masing-masing 1. Coba perhatikan hologram ini, Kel! Menggunakan Teorema Pythagoras, berapakah panjang sisi tegaknya?' },
  
  { type: 'materi', bg: '/assets/bg-kabin-hologram.jpg', materiType: 'segitiga3060_split' },

  { type: 'dialogue', bg: '/assets/bg-kabin-hologram.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: `Tepat sekali! Panjang sisi tegaknya adalah ${SQRT_3_TOKEN}. Sekarang perhatikan salah satu segitiga siku-siku hasil pembagian tadi yang memiliki sudut 30° dan 60°. Ayo lengkapi perbandingan nilai sin(60°), cos(30°), dan cos(60°) pada layar hologram ini!` },

  { type: 'materi', bg: '/assets/bg-kabin-hologram.jpg', materiType: 'segitiga3060_values' },

  { type: 'dialogue', bg: '/assets/bg-kabin-hologram1.jpg', char: '/assets/mikael-terbang.png', speaker: 'MIKAEL', tail: 'left', text: 'Lihat layar hologramku, El! Apakah rangkuman nilai-nilai sudut istimewa itu seperti ini?' },
  { type: 'materi', bg: '/assets/bg-kabin-hologram1.jpg', materiType: 'tabel' },
  { type: 'dialogue', bg: '/assets/bg-kabin-hologram2.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: 'Bagus, Kel! Ada cara yang lebih cepat untuk mengingat polanya. Lihat layar hologram ini!' },
  { type: 'materi', bg: '/assets/bg-hologram-materi.jpg', materiType: 'cheatcode' },
  { type: 'dialogue', bg: '/assets/bg-kabin-hologram3.jpg', char: '/assets/mikael-terbang.png', speaker: 'MIKAEL', tail: 'left', text: 'Oh, aku paham! Dengan pola ini, kita bisa mencari nilai sin θ dan cos θ dengan lebih mudah. Lalu, bagaimana cara mencari nilai tan θ?' },
  
  // Dialog cara menentukan nilai tan sesuai alur asli PDF (dengan huruf n kecil)
  { type: 'dialogue', bg: '/assets/bg-kabin-hologram4.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: `Nah, kalo nilai tan, mudah aja. Karena nilai tan didapatkan dari ${SIN_OVER_COS_TOKEN}, kita bisa langsung membagi n milik sin dengan n milik cos, jadi tan θ = ${TAN_N_FORMULA_TOKEN} (dengan syarat cos θ ≠ 0).` },

  { type: 'dialogue', bg: '/assets/bg-kabin-hologram5.jpg', char: '/assets/mikael-terbang.png', speaker: 'MIKAEL', tail: 'left', text: 'Tabel tadi memuat sudut dari 0° sampai 90°. Bagaimana menentukan nilai fungsi trigonometri untuk sudut yang sisi akhirnya berada di kuadran lain?' },
  { type: 'dialogue', bg: '/assets/bg-kabin-hologram5.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: 'Bidang koordinat dibagi oleh sumbu x dan sumbu y menjadi empat kuadran. Sudut standar diukur dari sumbu x positif berlawanan arah jarum jam. Sudut acuan α adalah sudut lancip antara sisi akhir sudut dan sumbu x. Besar sudut acuan dan tanda fungsi trigonometri bergantung pada kuadrannya. Mari lihat diagramnya!' },
  { type: 'materi', bg: '/assets/bg-hologram-materi.jpg', materiType: 'kuadran' },
  { type: 'dialogue', bg: '/assets/bg-kabin-hologram6.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: `Contohnya, 150° berada di Kuadran II dan sudut acuannya 180° − 150° = 30°. Sinus bernilai positif di Kuadran II, sehingga sin 150° = sin 30° = ${HALF_FRACTION_TOKEN}.` },
  { type: 'dialogue', bg: '/assets/bg-kabin-hologram7.jpg', char: '/assets/mikael-terbang.png', speaker: 'MIKAEL', tail: 'left', text: 'Oh, sekarang aku paham. Terima kasih, El, sudah menjelaskannya kepadaku.' },
  { type: 'dialogue', bg: '/assets/bg-kabin-hologram7.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: 'Sama-sama, Kel. Ayo sekarang kita fokus lagi ke misi. Kilang Ultra Oceanic-X udah dekat. Kita harus mempersiapkan diri untuk menghadapi apapun di sana.' },
  { type: 'dialogue', bg: '/assets/bg-kabin-hologram7.jpg', char: '/assets/mikael-terbang.png', speaker: 'MIKAEL', tail: 'left', text: 'Baik, El. Ayo bersiap!' }
];

// Helper kanvas radar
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
      const textColor = typeof ctx.fillStyle === 'string' ? ctx.fillStyle : '#EAF3FF';
      ctx.fillText('1', centerX - ctx.measureText('1').width / 2, y - fontSize * 0.42);
      ctx.beginPath();
      ctx.moveTo(cursorX + 1, y - fontSize * 0.12);
      ctx.lineTo(cursorX + fractionWidth - 1, y - fontSize * 0.12);
      ctx.strokeStyle = textColor;
      ctx.lineWidth = 1.2;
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
  tegak: '',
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
// KOMPONEN UTAMA CERITA & MATERI (/story/:id)
// ============================================================================

export const StoryLevel: React.FC = () => {
  const navigate = useNavigate();

  // Mesin cerita interaktif
  const [currentStep, setCurrentStep] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const typewriterTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Permainan radar
  const [angle, setAngle] = useState<number>(120);
  const [mode, setMode] = useState<'SIN' | 'COS'>('SIN');
  const [scanStatusMsg, setScanStatusMsg] = useState<string>('Atur fungsi dan sudut θ, lalu tekan Pindai Sinyal.');
  const [scanHintMsg, setScanHintMsg] = useState<string | null>(null);
  const [scanStatusAlert, setScanStatusAlert] = useState<boolean>(false);
  const [scanShakeKey, setScanShakeKey] = useState<number>(0);
  const [wrongScanMarker, setWrongScanMarker] = useState<WrongScanMarker | null>(null);
  const wrongScanMarkerRef = useRef<WrongScanMarker | null>(null);

  useEffect(() => {
    wrongScanMarkerRef.current = wrongScanMarker;
  }, [wrongScanMarker]);
  
  const initialTargets = [
    { mode: 'SIN' as const, k: 0.5, kText: HALF_FRACTION_TOKEN, mathText: `sin(θ) = ${HALF_FRACTION_TOKEN}`, found: false, name: 'ALPHA' },
    { mode: 'COS' as const, k: 0.5, kText: HALF_FRACTION_TOKEN, mathText: `cos(θ) = ${HALF_FRACTION_TOKEN}`, found: false, name: 'BETA' },
    { mode: 'SIN' as const, k: 1.0, kText: '1', mathText: 'sin(θ) = 1', found: false, name: 'GAMMA' },
  ];
  const [radarTargets, setRadarTargets] = useState(initialTargets);
  const currentTargetIndex = radarTargets.findIndex(t => !t.found);
  const currentTarget = currentTargetIndex !== -1 ? radarTargets[currentTargetIndex] : null;
  const isSimulationComplete = currentTargetIndex === -1;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>();

  // State Hologram Segitiga 1 (45°-45°-90°)
  const [s45Answers, setS45Answers] = useState<Segitiga45Fields>(initialSegitiga45Answers);
  const [s45Status, setS45Status] = useState<Partial<Record<keyof Segitiga45Fields, 'ok' | 'err'>>>({});
  const [activeS45Field, setActiveS45Field] = useState<keyof Segitiga45Fields>('miring');
  const [s45Hint, setS45Hint] = useState<string | null>(null);
  const [s45ShakeKey, setS45ShakeKey] = useState<number>(0);
  const s45InputRefs = useRef<Partial<Record<keyof Segitiga45Fields, HTMLInputElement | null>>>({});

  // State Hologram Segitiga 2 — Tahap 1 (File 20.jpg)
  const [splitInput, setSplitInput] = useState('');
  const [splitStatus, setSplitStatus] = useState<'ok' | 'err' | undefined>(undefined);
  const [splitHint, setSplitHint] = useState<string | null>(null);
  const [splitShakeKey, setSplitShakeKey] = useState<number>(0);
  const splitInputRef = useRef<HTMLInputElement | null>(null);

  // State Hologram Segitiga 2 — Tahap 2 (File 21.jpg)
  const [s3060Answers, setS3060Answers] = useState<Segitiga3060Fields>(initialSegitiga3060Answers);
  const [s3060Status, setS3060Status] = useState<Partial<Record<keyof Segitiga3060Fields, 'ok' | 'err'>>>({});
  const [activeS3060Field, setActiveS3060Field] = useState<keyof Segitiga3060Fields>('tegak');
  const [s3060Hint, setS3060Hint] = useState<string | null>(null);
  const [s3060ShakeKey, setS3060ShakeKey] = useState<number>(0);
  const s3060InputRefs = useRef<Partial<Record<keyof Segitiga3060Fields, HTMLInputElement | null>>>({});

  const currentScene = sektor1Sequence[currentStep];

  // Efek teks ketikan dialog
  useEffect(() => {
    if (currentScene.type !== 'dialogue') return;
    setIsTyping(true);
    setDisplayedText('');
    let charIndex = 0;
    const speed = 22; 
    const fullText = currentScene.text || '';

    const typeNextChar = () => {
      if (charIndex < fullText.length) {
        const specialToken = [HALF_FRACTION_TOKEN, SIN_OVER_COS_TOKEN, SQRT_3_TOKEN, TAN_N_FORMULA_TOKEN].find(token =>
          fullText.startsWith(token, charIndex)
        );
        charIndex += specialToken?.length ?? 1;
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
  }, [currentStep, currentScene]);

  const advanceStory = () => {
    if (currentStep < sektor1Sequence.length - 1) {
      setCurrentStep(prev => prev + 1);
      setS45Status({});
      setS45Hint(null);
      setSplitStatus(undefined);
      setSplitHint(null);
      setS3060Status({});
      setS3060Hint(null);
    } else {
      const saved = Number(localStorage.getItem('trigoverse_progress')) || 1;
      if (saved < 2) localStorage.setItem('trigoverse_progress', '2');
      navigate('/map');
    }
  };

  const handleScreenClick = () => {
    if (currentScene.type === 'dialogue') {
      if (isTyping) {
        if (typewriterTimeoutRef.current) clearTimeout(typewriterTimeoutRef.current);
        setDisplayedText(currentScene.text || '');
        setIsTyping(false);
      } else {
        advanceStory();
      }
    }
  };

  // === HANDLER SEGITIGA 45° DENGAN BANTUAN BERTAHAP ===
  const updateS45Field = (field: keyof Segitiga45Fields, value: string) => {
    setS45Answers(prev => ({ ...prev, [field]: value }));
    if (s45Status[field]) setS45Status(prev => ({ ...prev, [field]: undefined }));
    if (s45Hint) setS45Hint(null);
  };

  const toggleRootS45 = () => {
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
      advanceStory();
      return;
    }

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
      setS45Hint('Bantuan: Untuk merasionalkan penyebut berbentuk akar, kalikan pecahan dengan bentuk sekawan (penyebut dibagi dirinya sendiri) agar nilainya tetap 1.');
    } else {
      setS45Hint('Bantuan: Kalikan pembilang dengan pembilang (1 × bentuk akar), dan ingat bahwa perkalian dua akar kembar menghilangkan tanda akarnya.');
    }
  };

  // === HANDLER SEGITIGA 30°-60°-90° TAHAP 1 (FILE 20.JPG) DENGAN BANTUAN ===
  const toggleRootSplit = () => {
    const next = splitInput.startsWith('√') ? splitInput.slice(1) : '√' + splitInput;
    setSplitInput(next);
    if (splitStatus) setSplitStatus(undefined);
    if (splitHint) setSplitHint(null);
    setTimeout(() => splitInputRef.current?.focus(), 10);
  };

  const handleSplitSubmit = () => {
    if (splitInput.replace(/\s+/g, '') === '√3') {
      setSplitStatus('ok');
      advanceStory();
    } else {
      setSplitStatus('err');
      setSplitShakeKey(prev => prev + 1);
      setSplitHint('Bantuan: Perhatikan salah satu segitiga siku-siku hasil pembagian—sisi miringnya = 2 dan alasnya = 1. Gunakan Teorema Pythagoras (sisi miring² = alas² + sisi tegak²).');
    }
  };

  // === HANDLER SEGITIGA 30°-60°-90° TAHAP 2 (FILE 21.JPG) DENGAN BANTUAN ===
  const updateS3060Field = (field: keyof Segitiga3060Fields, value: string) => {
    setS3060Answers(prev => ({ ...prev, [field]: value }));
    if (s3060Status[field]) setS3060Status(prev => ({ ...prev, [field]: undefined }));
    if (s3060Hint) setS3060Hint(null);
  };

  const toggleRootS3060 = () => {
    const cur = s3060Answers[activeS3060Field];
    const next = cur.startsWith('√') ? cur.slice(1) : '√' + cur;
    updateS3060Field(activeS3060Field, next);
    setTimeout(() => s3060InputRefs.current[activeS3060Field]?.focus(), 10);
  };

  const handleS3060Submit = () => {
    const clean = (v: string) => v.replace(/\s+/g, '');
    const isRoot3 = (v: string) => clean(v) === '√3';

    const nextStatus: Record<keyof Segitiga3060Fields, 'ok' | 'err'> = {
      tegak: isRoot3(s3060Answers.tegak) ? 'ok' : 'err',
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
      advanceStory();
      return;
    }

    setS3060ShakeKey(prev => prev + 1);
    if (nextStatus.tegak === 'err') {
      setS3060Hint('Bantuan: Lengkapi dahulu panjang sisi tegak (?) menggunakan hasil perhitungan Teorema Pythagoras pada tahap sebelumnya.');
    } else if (
      nextStatus.sin60Num1 === 'err' ||
      nextStatus.sin60FracNum === 'err' ||
      nextStatus.sin60FracDen === 'err' ||
      nextStatus.sin60CoefRad === 'err'
    ) {
      setS3060Hint('Bantuan: Fokus pada sudut 60° di kiri bawah. Sisi "Depan" adalah sisi tegak di seberang sudut 60°, lalu pisahkan pecahan menjadi (1/penyebut) × pembilang.');
    } else if (
      nextStatus.cos30Num1 === 'err' ||
      nextStatus.cos30Den1 === 'err' ||
      nextStatus.cos30FracNum === 'err' ||
      nextStatus.cos30FracDen === 'err' ||
      nextStatus.cos30CoefRad === 'err'
    ) {
      setS3060Hint('Bantuan: Fokus pada sudut 30° di kanan atas. Sisi "Samping" adalah sisi tegak yang mengapit sudut 30° (bukan sisi miring 2), lalu tuliskan bentuk koefisien pecahannya.');
    } else {
      setS3060Hint('Bantuan: Fokus pada sudut 60° di kiri bawah. Bandingkan panjang sisi "Samping" yang mengapit sudut 60° dengan panjang sisi "Miring".');
    }
  };

  // Logika kanvas untuk grafik Kartesius (menggunakan palet Space Exploration × Cyberpunk)
  useEffect(() => {
    if (currentScene.type !== 'simulation' || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      if (!canvas.parentElement) return;
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    const renderGraph = () => {
      const w = canvas.width;
      const h = canvas.height;
      const padLeft = 48;
      const padRight = 32;
      const padTop = 34;
      const padBottom = 34;
      const plotW = w - padLeft - padRight;
      const plotH = h - padTop - padBottom;
      const midY = padTop + plotH / 2;
      
      const time = Date.now();
      const pulseAlpha = (Math.sin(time / 240) + 1) / 2;

      ctx.clearRect(0, 0, w, h);

      // Kisi bantu halus
      ctx.strokeStyle = 'rgba(72, 223, 255, 0.1)';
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

      // Sumbu x dan y
      ctx.beginPath();
      ctx.moveTo(padLeft, padTop);
      ctx.lineTo(padLeft, h - padBottom);
      ctx.moveTo(padLeft, midY);
      ctx.lineTo(w - padRight, midY);
      ctx.strokeStyle = 'rgba(72, 223, 255, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Label sumbu
      ctx.fillStyle = '#A9BAD0';
      ctx.font = '600 11px "Share Tech Mono", monospace';
      ctx.textBaseline = 'middle';

      ctx.textAlign = 'right';
      ctx.fillText('1', padLeft - 8, padTop);
      ctx.fillText('0', padLeft - 8, midY);
      ctx.fillText('−1', padLeft - 8, h - padBottom);

      ctx.textBaseline = 'top';
      [0, 90, 180, 270, 360].forEach(deg => {
        const gx = padLeft + (deg / 360) * plotW;
        ctx.textAlign = deg === 0 ? 'left' : deg === 360 ? 'right' : 'center';
        ctx.fillText(`${deg}°`, gx, midY + 8);
      });

      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';

      // Kurva gelombang sin (Neon Cyan #48DFFF) / cos (Magenta #D946EF)
      const activeMode = mode;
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
      ctx.lineWidth = 2.8;
      ctx.shadowBlur = 10;
      ctx.shadowColor = curveColor;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Garis sasaran
      if (currentTarget) {
        const targetY = midY - currentTarget.k * (plotH / 2);
        
        ctx.beginPath();
        ctx.moveTo(padLeft, targetY);
        ctx.lineTo(w - padRight, targetY);
        ctx.strokeStyle = `rgba(217, 70, 239, ${0.55 + pulseAlpha * 0.45})`;
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 6]);
        ctx.stroke();
        ctx.setLineDash([]);

        const targetLabel = `SASARAN (${currentTarget.mode.toLowerCase()}): y = ${currentTarget.kText}`;
        ctx.font = '600 11px "Inter", sans-serif';
        const targetLabelW = measureCanvasMathTextWidth(ctx, targetLabel);
        const targetBadgeY = targetY - 26 < 6 ? targetY + 8 : targetY - 26;
        ctx.fillStyle = 'rgba(11, 20, 38, 0.94)';
        ctx.fillRect(padLeft + 8, targetBadgeY, targetLabelW + 14, 22);
        ctx.strokeStyle = 'rgba(217, 70, 239, 0.7)';
        ctx.lineWidth = 1;
        ctx.strokeRect(padLeft + 8, targetBadgeY, targetLabelW + 14, 22);

        ctx.fillStyle = '#F5D0FE';
        drawCanvasMathText(ctx, targetLabel, padLeft + 15, targetBadgeY + 14);
      }

      // Penanda silang apabila pemindaian sebelumnya keliru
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
          ctx.arc(wx, wy, 12 + (1 - fade) * 7, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(217, 70, 239, ${fade * 0.9})`;
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(wx - 6, wy - 6);
          ctx.lineTo(wx + 6, wy + 6);
          ctx.moveTo(wx + 6, wy - 6);
          ctx.lineTo(wx - 6, wy + 6);
          ctx.strokeStyle = `rgba(234, 243, 255, ${fade})`;
          ctx.lineWidth = 2.2;
          ctx.stroke();
        }
      }

      // Titik aktif pada kurva
      const currentRad = (angle * Math.PI) / 180;
      const currentVal = activeMode === 'SIN' ? Math.sin(currentRad) : Math.cos(currentRad);
      const pointX = padLeft + (angle / 360) * plotW;
      const pointY = midY - currentVal * (plotH / 2);

      ctx.beginPath();
      ctx.moveTo(pointX, midY);
      ctx.lineTo(pointX, pointY);
      ctx.strokeStyle = activeMode === 'SIN' ? 'rgba(72, 223, 255, 0.45)' : 'rgba(217, 70, 239, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const isHit = Boolean(
        currentTarget &&
        activeMode === currentTarget.mode &&
        Math.abs(currentVal - currentTarget.k) < 1e-9
      );

      ctx.beginPath();
      ctx.arc(pointX, pointY, isHit ? 7 : 5.5, 0, Math.PI * 2);
      ctx.fillStyle = isHit ? '#48DFFF' : curveColor;
      if (isHit) {
        ctx.shadowBlur = 14 + pulseAlpha * 10;
        ctx.shadowColor = '#48DFFF';
      }
      ctx.fill();
      ctx.shadowBlur = 0;

      const pointLabel = `${activeMode.toLowerCase()}(${angle}°) = ${formatTrigValue(activeMode, angle)}`;
      ctx.font = '600 11px "Inter", sans-serif';
      const labelW = measureCanvasMathTextWidth(ctx, pointLabel) + 14;
      const labelH = 24;
      const labelX = pointX + 12 + labelW > w - 8 ? Math.max(8, pointX - 12 - labelW) : pointX + 12;
      const labelY = pointY - labelH - 6 < 6 ? Math.min(h - labelH - 6, pointY + 10) : pointY - labelH - 6;

      ctx.fillStyle = 'rgba(7, 14, 28, 0.94)';
      ctx.fillRect(labelX, labelY, labelW, labelH);
      ctx.strokeStyle = isHit ? '#48DFFF' : 'rgba(72, 223, 255, 0.5)';
      ctx.lineWidth = 1;
      ctx.strokeRect(labelX, labelY, labelW, labelH);

      ctx.fillStyle = '#EAF3FF';
      drawCanvasMathText(ctx, pointLabel, labelX + 7, labelY + 15);

      animFrameRef.current = requestAnimationFrame(renderGraph);
    };

    renderGraph();
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [angle, mode, currentScene, currentTarget]);

  const triggerWrongScanFeedback = (message: string, hint: string) => {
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

    if (mode !== currentTarget.mode) {
      triggerWrongScanFeedback(
        `Fungsi aktif (${mode.toLowerCase()}) belum sesuai dengan target misi.`,
        `Bantuan: Perhatikan label misi di atas grafik. Aktifkan tombol ${currentTarget.mode.toLowerCase()}(θ) terlebih dahulu sebelum memindai.`
      );
      return;
    }

    const hitVal = mode === 'SIN' ? Math.sin((angle * Math.PI) / 180) : Math.cos((angle * Math.PI) / 180);
    
    if (Math.abs(hitVal - currentTarget.k) < 1e-9) {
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
  // MENAMPILKAN DIALOG CERITA (SPACE-HUD COMMUNICATION PANEL)
  // ==========================================================================
  if (currentScene.type === 'dialogue') {
    const isLeft = currentScene.tail === 'left';
    return (
      <div className="w-screen h-screen relative bg-[#070E1C] text-[#EAF3FF] flex flex-col justify-end select-none overflow-hidden cursor-pointer" onClick={handleScreenClick}>
        <SpaceCyberStyles />
        <img src={currentScene.bg || ''} className="absolute inset-0 w-full h-full object-cover opacity-55 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070E1C] via-[#070E1C]/35 to-transparent pointer-events-none"></div>
        
        <div className="absolute top-5 left-5 z-50 pointer-events-auto">
          <button
            onClick={(e) => { e.stopPropagation(); navigate('/map'); }}
            className="space-btn px-4 py-2 bg-[#111D32]/90 border border-[#48DFFF]/45 text-[#48DFFF] text-xs font-bold font-ui tracking-wider flex items-center gap-2 hover:bg-[#48DFFF] hover:text-[#070E1C] cursor-pointer backdrop-blur-md"
          >
            <ArrowLeft className="w-4 h-4" /> PETA SEKTOR
          </button>
        </div>

        <div className="absolute bottom-[8%] left-1/2 -translate-x-1/2 w-[92%] max-w-4xl flex items-end gap-4 z-30">
          {isLeft && (
            <img
              src={currentScene.char || ''}
              className="w-24 h-24 md:w-32 md:h-32 rounded-2xl border-2 border-[#48DFFF] bg-[#0B1426] object-cover object-top shadow-[0_0_24px_rgba(72,223,255,0.3)] flex-shrink-0"
            />
          )}
          
          <div className={`flex-1 bg-[#0B1426]/95 backdrop-blur-md text-[#EAF3FF] p-5 md:p-6 holo-card border relative pointer-events-auto shadow-[0_12px_36px_rgba(7,14,28,0.85)] ${
            isLeft ? 'border-[#48DFFF]/50' : 'border-[#D946EF]/50'
          }`}>
            <div className="flex items-center justify-between border-b border-[#EAF3FF]/10 pb-2 mb-3">
              <span className={`font-heading font-bold text-sm md:text-base tracking-wider uppercase ${
                isLeft ? 'text-[#48DFFF]' : 'text-[#D946EF]'
              }`}>
                {currentScene.speaker}
              </span>
              <span className="font-tech text-[11px] text-[#A9BAD0]">COMM-LINK // AKTIF</span>
            </div>
            <div className="font-body text-sm md:text-base leading-relaxed text-[#EAF3FF] min-h-[64px]">
              <MathText text={displayedText} />
              {isTyping && <span className="inline-block w-2 h-4 ml-1 bg-[#48DFFF] animate-pulse align-middle" />}
            </div>
          </div>

          {!isLeft && (
            <img
              src={currentScene.char || ''}
              className="w-24 h-24 md:w-32 md:h-32 rounded-2xl border-2 border-[#D946EF] bg-[#0B1426] object-cover object-top shadow-[0_0_24px_rgba(217,70,239,0.3)] flex-shrink-0"
            />
          )}
        </div>
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[#A9BAD0] text-xs font-tech tracking-widest">
          KLIK LAYAR UNTUK MELANJUTKAN
        </div>
      </div>
    );
  }

  // ==========================================================================
  // MENAMPILKAN MATERI & KUIS HOLOGRAM (SPACE EXPLORATION × CYBERPUNK)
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
      <div className="w-screen h-screen relative space-nebula-bg text-[#EAF3FF] flex flex-col items-center justify-center p-3 md:p-5 select-none overflow-hidden">
        <SpaceCyberStyles />

        <img src={currentScene.bg || ''} className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none" />
        <div className="absolute inset-0 space-grid-overlay pointer-events-none"></div>

        {/* Wadah Hologram Utama (#0B1426 dengan border tipis bercahaya) */}
        <div
          key={activeShakeKey}
          className={`relative z-10 w-full max-w-6xl max-h-full bg-[#0B1426]/95 backdrop-blur-xl border border-[#48DFFF]/40 p-4 md:p-5 shadow-[0_0_50px_rgba(7,14,28,0.9)] flex flex-col justify-between overflow-hidden holo-shell ${
            activeShakeKey > 0 && hasActiveHint ? 'trigoverse-shake' : ''
          }`}
        >
          {/* Aksen garis tipis cyan-magenta di bagian atas */}
          <div className="pointer-events-none absolute top-0 left-12 right-12 h-[1.5px] bg-gradient-to-r from-[#3978F6] via-[#48DFFF] to-[#D946EF]"></div>

          {/* HEADER TELEMETRI */}
          <header className="relative z-10 w-full flex items-center justify-between gap-3 border-b border-[#48DFFF]/20 pb-2.5 mb-3 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#111D32] border border-[#48DFFF]/40 flex items-center justify-center text-[#48DFFF]">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-heading font-bold text-sm md:text-base tracking-wider text-[#EAF3FF]">
                    AEGIS HOLO-DECK
                  </span>
                  <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-[#3978F6]/20 border border-[#3978F6]/50 text-[#48DFFF] font-tech text-[11px]">
                    SEKTOR 01
                  </span>
                </div>
                <p className="font-tech text-[11px] tracking-wider text-[#A9BAD0]">
                  MODUL ANALISIS TRIGONOMETRI SUDUT ISTIMEWA
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden md:flex flex-col items-end font-tech text-[11px] text-[#A9BAD0] leading-tight">
                <span>SINKRONISASI: <strong className="text-[#48DFFF]">STABIL</strong></span>
                <span>PROYEKSI: <strong className="text-[#D946EF]">HOLOGRAM 2D</strong></span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-[#111D32] border border-[#48DFFF]/35 text-xs font-tech text-[#48DFFF]">
                <span className="w-2 h-2 rounded-full bg-[#48DFFF] animate-pulse"></span>
                AKTIF
              </div>
            </div>
          </header>

          <div className="relative z-10 w-full flex-1 flex flex-col items-center justify-center min-h-0">
            
            {/* ================================================================= */}
            {/* HOLOGRAM 1: SEGITIGA 45°-45°-90°                                  */}
            {/* ================================================================= */}
            {currentScene.materiType === 'segitiga45' && (
              <div className="w-full h-full flex flex-col justify-between gap-2.5 min-h-0">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 shrink-0 bg-[#111D32] border border-[#48DFFF]/25 rounded-lg px-4 py-2">
                  <div>
                    <h2 className="font-heading text-sm md:text-base text-[#EAF3FF] font-bold tracking-wide">
                      Segitiga Siku-Siku Sama Kaki (45°–45°–90°)
                    </h2>
                    <p className="font-body text-xs md:text-sm text-[#A9BAD0] mt-0.5">
                      Tentukan panjang sisi miring menggunakan Teorema Pythagoras, lalu lengkapi rasionalisasi <span className="text-[#48DFFF] font-semibold">sin(45°)</span> dan <span className="text-[#D946EF] font-semibold">cos(45°)</span>.
                    </p>
                  </div>
                  <div className="font-tech text-xs text-[#48DFFF] bg-[#070E1C] border border-[#48DFFF]/35 px-3 py-1 rounded shrink-0 self-start sm:self-center">
                    KOTAK AKTIF: <strong className="uppercase">{activeS45Field}</strong>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch flex-1 min-h-0">
                  {/* KIRI: SEGITIGA DENGAN BUSUR JURING SUDUT 45° */}
                  <div className="lg:col-span-4 flex flex-col items-center justify-between bg-[#111D32] border border-[#48DFFF]/25 p-3.5 relative holo-card">
                    <span className="self-start font-tech text-[11px] text-[#A9BAD0]">DIAGRAM 01 // Δ SIKU-SIKU</span>

                    <div className="relative flex-1 flex items-center justify-center w-full min-h-0">
                      <svg viewBox="0 0 130 122" className="w-36 h-36 md:w-44 md:h-44">
                        <defs>
                          <linearGradient id="spaceTri45" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#3978F6" stopOpacity="0.32" />
                            <stop offset="100%" stopColor="#48DFFF" stopOpacity="0.14" />
                          </linearGradient>
                        </defs>
                        <polygon points="20,104 108,104 20,16" fill="url(#spaceTri45)" stroke="#48DFFF" strokeWidth="2"/>
                        <rect x="20" y="93" width="11" height="11" fill="none" stroke="#48DFFF" strokeWidth="1.3"/>
                        {/* Busur juring 45° (bukan lingkaran penuh) dengan label 45° di dalam busur */}
                        <path d="M 20 16 L 20 50 A 34 34 0 0 0 44 40 Z" fill="rgba(72,223,255,0.16)" stroke="#48DFFF" strokeWidth="1.4"/>
                        <text x="22.5" y="37" fill="#EAF3FF" fontSize="7.5" fontFamily="Inter, sans-serif" fontWeight="600">45°</text>
                        <text x="9" y="63" fill="#EAF3FF" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">1</text>
                        <text x="62" y="117" fill="#EAF3FF" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">1</text>
                        <line x1="66" y1="60" x2="88" y2="40" stroke="#D946EF" strokeWidth="1.2" strokeDasharray="2,2" />
                        <circle cx="66" cy="60" r="2.5" fill="#D946EF" />
                        <rect x="88" y="29" width="32" height="16" rx="3" fill="#070E1C" stroke="#D946EF" strokeWidth="1" />
                        <text x="104" y="40" textAnchor="middle" fill="#F5D0FE" fontSize="9.5" fontFamily="Inter, sans-serif" fontWeight="600">c = ?</text>
                      </svg>
                    </div>

                    <div className="w-full flex items-center justify-between gap-2 bg-[#070E1C] border border-[#3978F6]/45 rounded-lg px-3 py-2">
                      <span className="font-body text-xs md:text-sm text-[#EAF3FF] font-medium">Panjang sisi miring (?):</span>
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

                  {/* KANAN: PERSAMAAN sin(45°) & cos(45°) */}
                  <div className="lg:col-span-8 flex flex-col justify-center gap-3 bg-[#111D32] border border-[#48DFFF]/25 p-3.5 md:p-4 relative holo-card">
                    <div className="flex items-center justify-between font-tech text-[11px] text-[#A9BAD0] border-b border-[#EAF3FF]/10 pb-1.5">
                      <span>PERBANDINGAN TRIGONOMETRI &amp; RASIONALISASI</span>
                      <span className="text-[#48DFFF]">LENGKAPI KOTAK KOSONG</span>
                    </div>

                    {/* BARIS 1: sin(45°) */}
                    <div className="bg-[#0B1426] border-l-4 border-[#48DFFF] rounded-r-lg px-3.5 py-2.5 flex flex-wrap items-center gap-2.5 font-body text-xs md:text-sm text-[#EAF3FF]">
                      <span className="font-ui font-bold text-[#48DFFF] text-sm md:text-base mr-1">sin(45°) =</span>
                      <MathFraction top="Depan" bottom="Miring" lineClassName="border-[#48DFFF]/70" />
                      <span className="text-[#A9BAD0]">=</span>

                      <div className="inline-flex flex-col items-center leading-none">
                        <span className="border-b-[1.5px] border-[#48DFFF]/70 px-2.5 pb-1">1</span>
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

                      <span className="text-[#A9BAD0]">=</span>

                      <div className="inline-flex flex-col items-center leading-none">
                        <span className="border-b-[1.5px] border-[#48DFFF]/70 px-2.5 pb-1">1</span>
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
                        <span className="w-full border-t-[1.5px] border-[#48DFFF]/70"></span>
                        <RadicalInput
                          inputRef={(el) => { s45InputRefs.current.sinRatDen = el; }}
                          value={s45Answers.sinRatDen}
                          onFocus={() => setActiveS45Field('sinRatDen')}
                          onChange={(v) => updateS45Field('sinRatDen', v)}
                          isActive={activeS45Field === 'sinRatDen'}
                          status={s45Status.sinRatDen}
                        />
                      </div>

                      <span className="text-[#A9BAD0]">=</span>

                      <div className="inline-flex flex-col items-center leading-none gap-1 bg-[#48DFFF]/5 p-1.5 rounded-md border border-[#48DFFF]/25">
                        <RadicalInput
                          inputRef={(el) => { s45InputRefs.current.sinFinalNum = el; }}
                          value={s45Answers.sinFinalNum}
                          onFocus={() => setActiveS45Field('sinFinalNum')}
                          onChange={(v) => updateS45Field('sinFinalNum', v)}
                          isActive={activeS45Field === 'sinFinalNum'}
                          status={s45Status.sinFinalNum}
                        />
                        <span className="w-full border-t-[1.5px] border-[#48DFFF]/70"></span>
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

                    {/* BARIS 2: cos(45°) */}
                    <div className="bg-[#0B1426] border-l-4 border-[#D946EF] rounded-r-lg px-3.5 py-2.5 flex flex-wrap items-center gap-2.5 font-body text-xs md:text-sm text-[#EAF3FF]">
                      <span className="font-ui font-bold text-[#D946EF] text-sm md:text-base mr-1">cos(45°) =</span>
                      <MathFraction top="Samping" bottom="Miring" lineClassName="border-[#D946EF]/70" />
                      <span className="text-[#A9BAD0]">=</span>

                      <div className="inline-flex flex-col items-center leading-none">
                        <span className="border-b-[1.5px] border-[#D946EF]/70 px-2.5 pb-1">1</span>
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

                      <span className="text-[#A9BAD0]">=</span>

                      <div className="inline-flex flex-col items-center leading-none">
                        <span className="border-b-[1.5px] border-[#D946EF]/70 px-2.5 pb-1">1</span>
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

                      <span className="text-[#D946EF] font-bold">×</span>

                      <div className="inline-flex flex-col items-center leading-none gap-1">
                        <RadicalInput
                          inputRef={(el) => { s45InputRefs.current.cosRatNum = el; }}
                          value={s45Answers.cosRatNum}
                          onFocus={() => setActiveS45Field('cosRatNum')}
                          onChange={(v) => updateS45Field('cosRatNum', v)}
                          isActive={activeS45Field === 'cosRatNum'}
                          status={s45Status.cosRatNum}
                        />
                        <span className="w-full border-t-[1.5px] border-[#D946EF]/70"></span>
                        <RadicalInput
                          inputRef={(el) => { s45InputRefs.current.cosRatDen = el; }}
                          value={s45Answers.cosRatDen}
                          onFocus={() => setActiveS45Field('cosRatDen')}
                          onChange={(v) => updateS45Field('cosRatDen', v)}
                          isActive={activeS45Field === 'cosRatDen'}
                          status={s45Status.cosRatDen}
                        />
                      </div>

                      <span className="text-[#A9BAD0]">=</span>

                      <div className="inline-flex flex-col items-center leading-none gap-1 bg-[#D946EF]/5 p-1.5 rounded-md border border-[#D946EF]/25">
                        <RadicalInput
                          inputRef={(el) => { s45InputRefs.current.cosFinalNum = el; }}
                          value={s45Answers.cosFinalNum}
                          onFocus={() => setActiveS45Field('cosFinalNum')}
                          onChange={(v) => updateS45Field('cosFinalNum', v)}
                          isActive={activeS45Field === 'cosFinalNum'}
                          status={s45Status.cosFinalNum}
                        />
                        <span className="w-full border-t-[1.5px] border-[#D946EF]/70"></span>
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

                {/* BARIS KONTROL & BANTUAN */}
                <div className={`shrink-0 flex flex-wrap items-center justify-between gap-3 rounded-lg border px-4 py-2.5 transition-colors ${
                  s45Hint ? 'border-[#D946EF]/60 bg-[#D946EF]/10' : 'border-[#48DFFF]/25 bg-[#111D32]'
                }`}>
                  <div className="flex items-center gap-3 flex-1 min-w-[240px]">
                    <button
                      type="button"
                      onClick={toggleRootS45}
                      className="space-btn shrink-0 bg-[#3978F6]/20 hover:bg-[#48DFFF] text-[#48DFFF] hover:text-[#070E1C] font-body font-semibold text-xs md:text-sm px-3.5 py-1.5 border border-[#48DFFF]/60 cursor-pointer inline-flex items-center gap-1"
                    >
                      <span>Simbol</span>
                      <MathSqrt>n</MathSqrt>
                    </button>
                    {s45Hint ? (
                      <div className="flex items-start gap-2 font-body text-xs md:text-sm text-[#EAF3FF] leading-snug">
                        <HelpCircle className="w-4 h-4 text-[#D946EF] shrink-0 mt-0.5" />
                        <span>{s45Hint}</span>
                      </div>
                    ) : (
                      <span className="font-body text-xs text-[#A9BAD0]">
                        Klik kotak input lalu gunakan tombol simbol akar jika diperlukan.
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleS45Submit}
                    className="space-btn shrink-0 bg-[#48DFFF] hover:bg-[#EAF3FF] text-[#070E1C] font-ui text-xs md:text-sm px-6 py-2 font-bold tracking-wider cursor-pointer shadow-[0_0_18px_rgba(72,223,255,0.3)]"
                  >
                    PERIKSA JAWABAN
                  </button>
                </div>
              </div>
            )}

            {/* ================================================================= */}
            {/* HOLOGRAM 2A (FILE 20.JPG): SEGITIGA SAMA SISI DIBAGI DUA          */}
            {/* ================================================================= */}
            {currentScene.materiType === 'segitiga3060_split' && (
              <div className="w-full h-full flex flex-col justify-between gap-2.5 min-h-0">
                <div className="flex items-center justify-between shrink-0 bg-[#111D32] border border-[#48DFFF]/25 rounded-lg px-4 py-2">
                  <div>
                    <h2 className="font-heading text-sm md:text-base text-[#EAF3FF] font-bold tracking-wide">
                      Pembagian Segitiga Sama Sisi (30°–60°–90°) — Tahap 1
                    </h2>
                    <p className="font-body text-xs md:text-sm text-[#A9BAD0] mt-0.5">
                      Segitiga sama sisi bersisi <strong className="text-[#EAF3FF]">2</strong> dibagi dua tepat di tengah menjadi dua segitiga siku-siku.
                    </p>
                  </div>
                  <span className="font-tech text-xs text-[#48DFFF] border border-[#48DFFF]/35 bg-[#070E1C] px-2.5 py-1 rounded hidden sm:inline">
                    DIAGRAM 02A
                  </span>
                </div>

                <div className="flex-1 grid grid-cols-1 md:grid-cols-11 gap-3 items-center bg-[#111D32] border border-[#48DFFF]/25 p-4 holo-card min-h-0">
                  <div className="md:col-span-4 flex flex-col items-center justify-center">
                    <svg viewBox="0 0 150 130" className="w-44 h-36 md:w-52 md:h-44">
                      <polygon points="75,16 20,108 130,108" fill="rgba(57, 120, 246, 0.25)" stroke="#48DFFF" strokeWidth="2" />
                      <text x="35" y="64" fill="#EAF3FF" fontSize="13" fontFamily="Inter, sans-serif" fontWeight="600">2</text>
                      <text x="107" y="64" fill="#EAF3FF" fontSize="13" fontFamily="Inter, sans-serif" fontWeight="600">2</text>
                      <text x="71" y="123" fill="#EAF3FF" fontSize="13" fontFamily="Inter, sans-serif" fontWeight="600">2</text>
                    </svg>
                  </div>

                  <div className="md:col-span-3 flex flex-col items-center justify-center text-center gap-2">
                    <p className="font-body font-semibold text-sm md:text-base text-[#EAF3FF] leading-snug">
                      Bagi dua segitiga tersebut
                    </p>
                    <div className="flex items-center gap-1 text-[#48DFFF]">
                      <span className="h-[2px] w-16 md:w-20 bg-[#48DFFF]"></span>
                      <ChevronRight className="w-5 h-5 -ml-2" />
                    </div>
                  </div>

                  <div className="md:col-span-4 flex flex-col items-center justify-center">
                    <svg viewBox="0 0 150 130" className="w-44 h-36 md:w-52 md:h-44">
                      <polygon points="75,16 20,108 130,108" fill="rgba(57, 120, 246, 0.25)" stroke="#48DFFF" strokeWidth="2" />
                      <line x1="75" y1="16" x2="75" y2="108" stroke="#D946EF" strokeWidth="2" />
                      <rect x="75" y="99" width="9" height="9" fill="none" stroke="#48DFFF" strokeWidth="1.2" />
                      <text x="35" y="64" fill="#EAF3FF" fontSize="13" fontFamily="Inter, sans-serif" fontWeight="600">2</text>
                      <text x="107" y="64" fill="#EAF3FF" fontSize="13" fontFamily="Inter, sans-serif" fontWeight="600">2</text>
                      <text x="45" y="123" fill="#EAF3FF" fontSize="13" fontFamily="Inter, sans-serif" fontWeight="600">1</text>
                      <text x="99" y="123" fill="#EAF3FF" fontSize="13" fontFamily="Inter, sans-serif" fontWeight="600">1</text>
                    </svg>
                  </div>
                </div>

                <div className={`shrink-0 flex flex-col gap-2 rounded-lg border px-4 py-2.5 transition-colors ${
                  splitHint ? 'border-[#D946EF]/60 bg-[#D946EF]/10' : 'border-[#48DFFF]/25 bg-[#111D32]'
                }`}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={toggleRootSplit}
                        className="space-btn bg-[#3978F6]/20 hover:bg-[#48DFFF] text-[#48DFFF] hover:text-[#070E1C] font-body font-semibold text-xs md:text-sm px-3 py-1.5 border border-[#48DFFF]/60 cursor-pointer inline-flex items-center gap-1"
                      >
                        <span>Simbol</span>
                        <MathSqrt>n</MathSqrt>
                      </button>
                      <span className="font-body font-medium text-xs md:text-sm text-[#EAF3FF]">
                        Menggunakan Teorema Pythagoras, maka panjang sisi tegaknya adalah
                      </span>
                      <RadicalInput
                        inputRef={(el) => { splitInputRef.current = el; }}
                        value={splitInput}
                        onChange={(v) => {
                          setSplitInput(v);
                          if (splitStatus) setSplitStatus(undefined);
                          if (splitHint) setSplitHint(null);
                        }}
                        isActive={true}
                        status={splitStatus}
                        placeholder="..."
                        widthClass="w-16"
                      />
                      <span className="font-body font-semibold text-sm text-[#EAF3FF]">?</span>
                    </div>

                    <button
                      type="button"
                      onClick={handleSplitSubmit}
                      className="space-btn bg-[#48DFFF] hover:bg-[#EAF3FF] text-[#070E1C] font-ui text-xs md:text-sm px-6 py-2 font-bold tracking-wider cursor-pointer shadow-[0_0_18px_rgba(72,223,255,0.3)]"
                    >
                      PERIKSA JAWABAN
                    </button>
                  </div>

                  {splitHint && (
                    <div className="flex items-start gap-2 font-body text-xs md:text-sm text-[#EAF3FF] border-t border-[#D946EF]/30 pt-1.5">
                      <HelpCircle className="w-4 h-4 text-[#D946EF] shrink-0 mt-0.5" />
                      <span>{splitHint}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ================================================================= */}
            {/* HOLOGRAM 2B (FILE 21.JPG): NILAI sin(60°), cos(30°), cos(60°)     */}
            {/* ================================================================= */}
            {currentScene.materiType === 'segitiga3060_values' && (
              <div className="w-full h-full flex flex-col justify-between gap-2 min-h-0">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 shrink-0 bg-[#111D32] border border-[#48DFFF]/25 rounded-lg px-4 py-2">
                  <div>
                    <h2 className="font-heading text-sm md:text-base text-[#EAF3FF] font-bold tracking-wide">
                      Perbandingan Trigonometri Sudut 30° dan 60° — Tahap 2
                    </h2>
                    <p className="font-body text-xs md:text-sm text-[#A9BAD0] mt-0.5">
                      Isi panjang sisi tegak <strong className="text-[#EAF3FF]">(?)</strong> lalu lengkapi bentuk pecahan <span className="text-[#48DFFF] font-semibold">sin(60°)</span>, <span className="text-[#3978F6] font-semibold">cos(30°)</span>, dan <span className="text-[#D946EF] font-semibold">cos(60°)</span>.
                    </p>
                  </div>
                  <div className="font-tech text-xs text-[#48DFFF] bg-[#070E1C] border border-[#48DFFF]/35 px-3 py-1 rounded shrink-0 self-start sm:self-center">
                    KOTAK AKTIF: <strong className="uppercase">{activeS3060Field}</strong>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch flex-1 min-h-0">
                  {/* KIRI: SEGITIGA SIKU-SIKU 30°-60°-90° */}
                  <div className="lg:col-span-4 flex flex-col items-center justify-between bg-[#111D32] border border-[#48DFFF]/25 p-3.5 relative holo-card">
                    <span className="self-start font-tech text-[11px] text-[#A9BAD0]">DIAGRAM 02B // 30°–60°–90°</span>

                    <div className="relative flex-1 flex items-center justify-center w-full min-h-0">
                      <svg viewBox="0 0 120 124" className="w-36 h-36 md:w-44 md:h-44">
                        <defs>
                          <linearGradient id="spaceTri3060" x1="0" y1="1" x2="1" y2="0">
                            <stop offset="0%" stopColor="#3978F6" stopOpacity="0.3" />
                            <stop offset="100%" stopColor="#48DFFF" stopOpacity="0.15" />
                          </linearGradient>
                        </defs>
                        <polygon points="16,106 88,106 88,14" fill="url(#spaceTri3060)" stroke="#48DFFF" strokeWidth="2" />
                        <rect x="77" y="95" width="11" height="11" fill="none" stroke="#48DFFF" strokeWidth="1.3" />
                        {/* Busur juring 60° dengan label di dalam */}
                        <path d="M 16 106 L 48 106 A 32 32 0 0 0 35.7 80.8 Z" fill="rgba(72,223,255,0.16)" stroke="#48DFFF" strokeWidth="1.4" />
                        <text x="24" y="100" fill="#EAF3FF" fontSize="7.2" fontFamily="Inter, sans-serif" fontWeight="600">60°</text>
                        {/* Busur juring 30° dengan label di dalam */}
                        <path d="M 88 14 L 67 40.8 A 34 34 0 0 0 88 48 Z" fill="rgba(217,70,239,0.16)" stroke="#D946EF" strokeWidth="1.4" />
                        <text x="73" y="39" fill="#EAF3FF" fontSize="7.2" fontFamily="Inter, sans-serif" fontWeight="600">30°</text>
                        <text x="41" y="55" fill="#EAF3FF" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">2</text>
                        <text x="49" y="119" fill="#EAF3FF" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">1</text>
                        <text x="96" y="64" fill="#F5D0FE" fontSize="13" fontFamily="Inter, sans-serif" fontWeight="700">?</text>
                      </svg>
                    </div>

                    <div className="w-full flex items-center justify-between gap-2 bg-[#070E1C] border border-[#3978F6]/45 rounded-lg px-3 py-2">
                      <span className="font-body text-xs md:text-sm text-[#EAF3FF] font-medium">Panjang sisi tegak (?):</span>
                      <RadicalInput
                        inputRef={(el) => { s3060InputRefs.current.tegak = el; }}
                        value={s3060Answers.tegak}
                        onFocus={() => setActiveS3060Field('tegak')}
                        onChange={(v) => updateS3060Field('tegak', v)}
                        isActive={activeS3060Field === 'tegak'}
                        status={s3060Status.tegak}
                        placeholder="?"
                        widthClass="w-16"
                      />
                    </div>
                  </div>

                  {/* KANAN: 4 PERSAMAAN */}
                  <div className="lg:col-span-8 flex flex-col justify-center gap-2 bg-[#111D32] border border-[#48DFFF]/25 p-3 md:p-3.5 relative holo-card">
                    {/* Baris 1: sin(30°) = 1/2 (Contoh) */}
                    <div className="bg-[#0B1426]/80 border-l-4 border-[#A9BAD0]/50 rounded-r-lg px-3 py-1.5 flex items-center gap-2.5 font-body text-xs md:text-sm text-[#EAF3FF]">
                      <span className="font-ui font-bold text-[#A9BAD0] w-24">sin(30°) =</span>
                      <MathFraction top="Depan" bottom="Miring" lineClassName="border-[#A9BAD0]/60" />
                      <span>=</span>
                      <MathFraction top="1" bottom="2" lineClassName="border-[#A9BAD0]/60" />
                      <span className="ml-auto font-tech text-[11px] text-[#A9BAD0] hidden sm:inline">CONTOH</span>
                    </div>

                    {/* Baris 2: sin(60°) */}
                    <div className="bg-[#0B1426] border-l-4 border-[#48DFFF] rounded-r-lg px-3 py-1.5 flex flex-wrap items-center gap-2 font-body text-xs md:text-sm text-[#EAF3FF]">
                      <span className="font-ui font-bold text-[#48DFFF] w-24">sin(60°) =</span>
                      <MathFraction top="Depan" bottom="Miring" lineClassName="border-[#48DFFF]/70" />
                      <span>=</span>
                      <div className="inline-flex flex-col items-center leading-none">
                        <RadicalInput
                          inputRef={(el) => { s3060InputRefs.current.sin60Num1 = el; }}
                          value={s3060Answers.sin60Num1}
                          onFocus={() => setActiveS3060Field('sin60Num1')}
                          onChange={(v) => updateS3060Field('sin60Num1', v)}
                          isActive={activeS3060Field === 'sin60Num1'}
                          status={s3060Status.sin60Num1}
                          widthClass="w-12"
                        />
                        <span className="w-full border-t-[1.5px] border-[#48DFFF]/70 mt-1"></span>
                        <span className="pt-1">2</span>
                      </div>
                      <span>=</span>
                      <div className="inline-flex items-center gap-1.5">
                        <div className="inline-flex flex-col items-center leading-none gap-1">
                          <RadicalInput
                            inputRef={(el) => { s3060InputRefs.current.sin60FracNum = el; }}
                            value={s3060Answers.sin60FracNum}
                            onFocus={() => setActiveS3060Field('sin60FracNum')}
                            onChange={(v) => updateS3060Field('sin60FracNum', v)}
                            isActive={activeS3060Field === 'sin60FracNum'}
                            status={s3060Status.sin60FracNum}
                            widthClass="w-10"
                          />
                          <span className="w-full border-t-[1.5px] border-[#48DFFF]/70"></span>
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
                          widthClass="w-12"
                        />
                      </div>
                    </div>

                    {/* Baris 3: cos(30°) */}
                    <div className="bg-[#0B1426] border-l-4 border-[#3978F6] rounded-r-lg px-3 py-1.5 flex flex-wrap items-center gap-2 font-body text-xs md:text-sm text-[#EAF3FF]">
                      <span className="font-ui font-bold text-[#3978F6] w-24">cos(30°) =</span>
                      <MathFraction top="Samping" bottom="Miring" lineClassName="border-[#3978F6]/70" />
                      <span>=</span>
                      <div className="inline-flex flex-col items-center leading-none gap-1">
                        <RadicalInput
                          inputRef={(el) => { s3060InputRefs.current.cos30Num1 = el; }}
                          value={s3060Answers.cos30Num1}
                          onFocus={() => setActiveS3060Field('cos30Num1')}
                          onChange={(v) => updateS3060Field('cos30Num1', v)}
                          isActive={activeS3060Field === 'cos30Num1'}
                          status={s3060Status.cos30Num1}
                          widthClass="w-12"
                        />
                        <span className="w-full border-t-[1.5px] border-[#3978F6]/70"></span>
                        <RadicalInput
                          inputRef={(el) => { s3060InputRefs.current.cos30Den1 = el; }}
                          value={s3060Answers.cos30Den1}
                          onFocus={() => setActiveS3060Field('cos30Den1')}
                          onChange={(v) => updateS3060Field('cos30Den1', v)}
                          isActive={activeS3060Field === 'cos30Den1'}
                          status={s3060Status.cos30Den1}
                          widthClass="w-12"
                        />
                      </div>
                      <span>=</span>
                      <div className="inline-flex items-center gap-1.5">
                        <div className="inline-flex flex-col items-center leading-none gap-1">
                          <RadicalInput
                            inputRef={(el) => { s3060InputRefs.current.cos30FracNum = el; }}
                            value={s3060Answers.cos30FracNum}
                            onFocus={() => setActiveS3060Field('cos30FracNum')}
                            onChange={(v) => updateS3060Field('cos30FracNum', v)}
                            isActive={activeS3060Field === 'cos30FracNum'}
                            status={s3060Status.cos30FracNum}
                            widthClass="w-10"
                          />
                          <span className="w-full border-t-[1.5px] border-[#3978F6]/70"></span>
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
                          widthClass="w-12"
                        />
                      </div>
                    </div>

                    {/* Baris 4: cos(60°) */}
                    <div className="bg-[#0B1426] border-l-4 border-[#D946EF] rounded-r-lg px-3 py-1.5 flex flex-wrap items-center gap-2 font-body text-xs md:text-sm text-[#EAF3FF]">
                      <span className="font-ui font-bold text-[#D946EF] w-24">cos(60°) =</span>
                      <MathFraction top="Samping" bottom="Miring" lineClassName="border-[#D946EF]/70" />
                      <span>=</span>
                      <div className="inline-flex flex-col items-center leading-none gap-1">
                        <RadicalInput
                          inputRef={(el) => { s3060InputRefs.current.cos60Num = el; }}
                          value={s3060Answers.cos60Num}
                          onFocus={() => setActiveS3060Field('cos60Num')}
                          onChange={(v) => updateS3060Field('cos60Num', v)}
                          isActive={activeS3060Field === 'cos60Num'}
                          status={s3060Status.cos60Num}
                          widthClass="w-10"
                        />
                        <span className="w-full border-t-[1.5px] border-[#D946EF]/70"></span>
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
                  </div>
                </div>

                {/* BARIS KONTROL & BANTUAN */}
                <div className={`shrink-0 flex flex-wrap items-center justify-between gap-3 rounded-lg border px-4 py-2 transition-colors ${
                  s3060Hint ? 'border-[#D946EF]/60 bg-[#D946EF]/10' : 'border-[#48DFFF]/25 bg-[#111D32]'
                }`}>
                  <div className="flex items-center gap-3 flex-1 min-w-[240px]">
                    <button
                      type="button"
                      onClick={toggleRootS3060}
                      className="space-btn shrink-0 bg-[#3978F6]/20 hover:bg-[#48DFFF] text-[#48DFFF] hover:text-[#070E1C] font-body font-semibold text-xs md:text-sm px-3.5 py-1.5 border border-[#48DFFF]/60 cursor-pointer inline-flex items-center gap-1"
                    >
                      <span>Simbol</span>
                      <MathSqrt>n</MathSqrt>
                    </button>
                    {s3060Hint ? (
                      <div className="flex items-start gap-2 font-body text-xs md:text-sm text-[#EAF3FF] leading-snug">
                        <HelpCircle className="w-4 h-4 text-[#D946EF] shrink-0 mt-0.5" />
                        <span>{s3060Hint}</span>
                      </div>
                    ) : (
                      <span className="font-body text-xs text-[#A9BAD0]">
                        Perhatikan posisi sudut 30° dan 60° untuk menentukan sisi Depan dan Samping.
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleS3060Submit}
                    className="space-btn shrink-0 bg-[#48DFFF] hover:bg-[#EAF3FF] text-[#070E1C] font-ui text-xs md:text-sm px-6 py-2 font-bold tracking-wider cursor-pointer shadow-[0_0_18px_rgba(72,223,255,0.3)]"
                  >
                    PERIKSA JAWABAN
                  </button>
                </div>
              </div>
            )}

            {/* ================================================================= */}
            {/* HOLOGRAM 3, 4, 5: TABEL, RUMUS CEPAT (n KECIL), KUADRAN           */}
            {/* ================================================================= */}
            {['tabel', 'cheatcode', 'kuadran'].includes(currentScene.materiType as string) && (
              <div className="w-full flex flex-col items-center">
                <p className="font-tech text-xs tracking-[0.22em] text-[#48DFFF] mb-1">ARSIP REFERENSI AEGIS</p>
                <h2 className="font-heading text-lg md:text-2xl text-[#EAF3FF] font-bold mb-4 pb-2 border-b border-[#48DFFF]/25 text-center tracking-wide">
                  {currentScene.materiType === 'tabel' && 'Tabel Nilai Sudut Istimewa'}
                  {currentScene.materiType === 'cheatcode' && 'Pola Cepat Sinus dan Kosinus'}
                  {currentScene.materiType === 'kuadran' && 'Tanda Fungsi Trigonometri di Empat Kuadran'}
                </h2>
                
                {currentScene.materiType === 'tabel' && (
                  <div className="w-full max-w-3xl">
                    <div className="overflow-x-auto border border-[#48DFFF]/35 bg-[#111D32] holo-card shadow-[0_0_24px_rgba(7,14,28,0.6)]">
                    <table className="w-full min-w-[540px] border-collapse text-sm md:text-base">
                      <thead>
                        <tr className="bg-[#070E1C] text-[#48DFFF] font-heading">
                          <th className="border-b border-r border-[#48DFFF]/25 p-3">θ</th>
                          <th className="border-b border-r border-[#48DFFF]/25 p-3">0°</th>
                          <th className="border-b border-r border-[#48DFFF]/25 p-3">30°</th>
                          <th className="border-b border-r border-[#48DFFF]/25 p-3">45°</th>
                          <th className="border-b border-r border-[#48DFFF]/25 p-3">60°</th>
                          <th className="border-b border-[#48DFFF]/25 p-3">90°</th>
                        </tr>
                      </thead>
                      <tbody className="text-center font-body text-[#EAF3FF]">
                        <tr className="bg-[#48DFFF]/5 hover:bg-[#48DFFF]/10 transition-colors">
                          <td className="border-b border-r border-[#48DFFF]/20 p-3 font-ui font-bold text-[#48DFFF]">sin θ</td>
                          <td className="border-b border-r border-[#48DFFF]/20 p-3">0</td>
                          <td className="border-b border-r border-[#48DFFF]/20 p-3"><MathFraction top="1" bottom="2" lineClassName="border-[#48DFFF]/70" /></td>
                          <td className="border-b border-r border-[#48DFFF]/20 p-3"><MathFraction top={<MathSqrt>2</MathSqrt>} bottom="2" lineClassName="border-[#48DFFF]/70" /></td>
                          <td className="border-b border-r border-[#48DFFF]/20 p-3"><MathFraction top={<MathSqrt>3</MathSqrt>} bottom="2" lineClassName="border-[#48DFFF]/70" /></td>
                          <td className="border-b border-[#48DFFF]/20 p-3">1</td>
                        </tr>
                        <tr className="hover:bg-[#D946EF]/10 transition-colors">
                          <td className="border-r border-[#48DFFF]/20 p-3 font-ui font-bold text-[#D946EF]">cos θ</td>
                          <td className="border-r border-[#48DFFF]/20 p-3">1</td>
                          <td className="border-r border-[#48DFFF]/20 p-3"><MathFraction top={<MathSqrt>3</MathSqrt>} bottom="2" lineClassName="border-[#D946EF]/70" /></td>
                          <td className="border-r border-[#48DFFF]/20 p-3"><MathFraction top={<MathSqrt>2</MathSqrt>} bottom="2" lineClassName="border-[#D946EF]/70" /></td>
                          <td className="border-r border-[#48DFFF]/20 p-3"><MathFraction top="1" bottom="2" lineClassName="border-[#D946EF]/70" /></td>
                          <td className="p-3">0</td>
                        </tr>
                      </tbody>
                    </table>
                    </div>
                  </div>
                )}

                {currentScene.materiType === 'cheatcode' && (
                   <div className="w-full max-w-2xl p-6 bg-[#111D32] border border-[#48DFFF]/35 holo-card text-center shadow-[0_0_28px_rgba(7,14,28,0.65)]">
                     <h3 className="font-heading text-xl md:text-2xl text-[#EAF3FF] mb-3 flex items-center justify-center gap-3">
                       Rumus Pola: <MathFraction top={<MathSqrt>n</MathSqrt>} bottom="2" lineClassName="border-[#48DFFF]" />
                     </h3>
                     <p className="font-body text-sm text-[#A9BAD0] mb-4">
                       Untuk θ = 0°, 30°, 45°, 60°, 90°, substitusikan nilai <strong className="text-[#EAF3FF]">n</strong> secara berurutan:
                     </p>
                     <div className="grid sm:grid-cols-2 gap-3.5 text-sm">
                       <div className="border-l-4 border-[#48DFFF] bg-[#0B1426] rounded-r-lg p-3.5 text-left">
                         <p className="font-ui font-bold text-[#48DFFF] mb-1">sin θ</p>
                         <p className="font-body text-[#EAF3FF]">n = 0, 1, 2, 3, 4</p>
                       </div>
                       <div className="border-l-4 border-[#D946EF] bg-[#0B1426] rounded-r-lg p-3.5 text-left">
                         <p className="font-ui font-bold text-[#D946EF] mb-1">cos θ</p>
                         <p className="font-body text-[#EAF3FF]">n = 4, 3, 2, 1, 0</p>
                       </div>
                     </div>
                   </div>
                )}

                {currentScene.materiType === 'kuadran' && (
                  <div className="w-full max-w-2xl flex flex-col items-center">
                    <div className="relative w-full h-56 md:h-60 border border-[#48DFFF]/35 overflow-hidden bg-[#070E1C] holo-card">
                      <div className="absolute inset-0 space-grid-overlay"></div>
                      <div className="absolute top-0 bottom-0 left-1/2 w-px bg-[#48DFFF]/60"></div>
                      <div className="absolute left-0 right-0 top-1/2 h-px bg-[#48DFFF]/60"></div>
                      <span className="absolute top-1.5 left-1/2 -translate-x-1/2 text-xs font-tech text-[#48DFFF]">y</span>
                      <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-tech text-[#48DFFF]">x</span>
                      <div className="absolute top-2.5 right-2.5 text-right w-[46%] rounded-lg border border-[#48DFFF]/35 bg-[#111D32]/90 p-2.5">
                        <span className="text-[#48DFFF] font-ui font-bold text-xs">KUADRAN I · 0° &lt; θ &lt; 90°</span>
                        <p className="font-body text-[11px] text-[#EAF3FF] mt-0.5 leading-snug">sin, cos, tan positif<br/>θ = α</p>
                      </div>
                      <div className="absolute top-2.5 left-2.5 text-left w-[46%] rounded-lg border border-[#3978F6]/45 bg-[#111D32]/90 p-2.5">
                        <span className="text-[#48DFFF] font-ui font-bold text-xs">KUADRAN II · 90° &lt; θ &lt; 180°</span>
                        <p className="font-body text-[11px] text-[#EAF3FF] mt-0.5 leading-snug">sin positif; cos dan tan negatif<br/>θ = 180° − α</p>
                      </div>
                      <div className="absolute bottom-2.5 left-2.5 text-left w-[46%] rounded-lg border border-[#D946EF]/40 bg-[#111D32]/90 p-2.5">
                        <span className="text-[#F5D0FE] font-ui font-bold text-xs">KUADRAN III · 180° &lt; θ &lt; 270°</span>
                        <p className="font-body text-[11px] text-[#EAF3FF] mt-0.5 leading-snug">tan positif; sin dan cos negatif<br/>θ = 180° + α</p>
                      </div>
                      <div className="absolute bottom-2.5 right-2.5 text-right w-[46%] rounded-lg border border-[#D946EF]/40 bg-[#111D32]/90 p-2.5">
                        <span className="text-[#D946EF] font-ui font-bold text-xs">KUADRAN IV · 270° &lt; θ &lt; 360°</span>
                        <p className="font-body text-[11px] text-[#EAF3FF] mt-0.5 leading-snug">cos positif; sin dan tan negatif<br/>θ = 360° − α</p>
                      </div>
                    </div>
                    <p className="font-body text-xs md:text-sm text-[#A9BAD0] mt-2.5 text-center">
                      α adalah sudut acuan dengan 0° &lt; α &lt; 90°. Sudut yang terletak tepat pada sumbu koordinat bukan bagian dari kuadran.
                    </p>
                  </div>
                )}

                <button onClick={advanceStory} className="space-btn mt-4 px-8 py-2.5 bg-[#48DFFF] hover:bg-[#EAF3FF] text-[#070E1C] font-ui font-bold tracking-wider shadow-[0_0_20px_rgba(72,223,255,0.3)] flex items-center gap-2 cursor-pointer">
                  LANJUTKAN <ChevronRight className="w-5 h-5"/>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // TAMPILAN SIMULASI RADAR (SPACE EXPLORATION × CYBERPUNK + BANTUAN)
  // ==========================================================================
  if (currentScene.type === 'simulation') {
    const rad = (angle * Math.PI) / 180;
    const tipX = 50 + 44 * Math.cos(rad);
    const tipY = 50 - 44 * Math.sin(rad);

    return (
      <div className="w-screen h-screen space-nebula-bg text-[#EAF3FF] flex flex-col relative overflow-hidden select-none font-body">
        <SpaceCyberStyles />
        <div className="absolute inset-0 space-grid-overlay pointer-events-none"></div>
        
        <header className="relative z-10 shrink-0 px-4 py-3 md:px-7 border-b border-[#48DFFF]/25 bg-[#0B1426]/90 backdrop-blur-xl flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors ${
              scanStatusAlert
                ? 'border-[#D946EF] bg-[#D946EF]/15 text-[#F5D0FE]'
                : 'border-[#48DFFF]/50 bg-[#111D32] text-[#48DFFF]'
            }`}>
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-heading font-bold text-sm md:text-base text-[#EAF3FF] tracking-wider uppercase">
                PEMANTAU SINYAL RADAR TRIGOVERSE
              </h1>
              <p className="text-xs text-[#48DFFF] font-tech uppercase">
                STATUS MISI: {isSimulationComplete ? 'SELESAI' : 'PEMINDAIAN AKTIF'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2" aria-label="Kemajuan sasaran radar">
            <span className="font-tech text-xs text-[#A9BAD0] hidden sm:inline">SASARAN TERKUNCI:</span>
            {radarTargets.map((t, i) => (
              <div
                key={i}
                title={`Sasaran ${t.name}: ${t.found ? 'ditemukan' : 'belum ditemukan'}`}
                className={`w-3.5 h-3.5 rounded-full border transition-all ${
                  t.found
                    ? 'border-[#48DFFF] bg-[#48DFFF] shadow-[0_0_10px_rgba(72,223,255,0.6)]'
                    : 'border-[#A9BAD0]/40 bg-[#111D32]'
                }`}
              ></div>
            ))}
          </div>
        </header>

        <main
          key={scanShakeKey}
          className={`relative z-10 flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 p-3 md:p-5 items-stretch min-h-0 overflow-hidden ${
            scanShakeKey > 0 && scanStatusAlert ? 'trigoverse-shake' : ''
          }`}
        >
          {/* PANEL RADAR SUDUT */}
          <section className={`bg-[#111D32]/90 p-4 flex flex-col justify-between items-center border transition-colors relative overflow-hidden holo-card ${
            scanStatusAlert
              ? 'border-[#D946EF]/70'
              : 'border-[#48DFFF]/30'
          }`}>
            <div className="w-full flex items-center justify-between">
              <h2 className="font-ui font-bold text-xs md:text-sm text-[#48DFFF] tracking-wider uppercase">PENGATUR SUDUT θ</h2>
              <span className="font-body text-xs md:text-sm font-medium text-[#EAF3FF] bg-[#070E1C] px-3 py-1 rounded border border-[#48DFFF]/30">
                {mode.toLowerCase()}({angle}°) = <MathText text={formatTrigValue(mode, angle)} />
              </span>
            </div>

            {scanStatusAlert && (
              <div className="mt-1.5 px-3 py-1 rounded bg-[#D946EF]/15 border border-[#D946EF]/60 text-[#F5D0FE] font-ui font-semibold text-xs flex items-center gap-1.5">
                <span>Sinyal belum tepat — periksa bantuan di panel kanan</span>
              </div>
            )}
            
            <div className={`relative w-48 h-48 md:w-56 md:h-56 rounded-full border-2 flex items-center justify-center my-auto transition-colors bg-[#070E1C]/90 ${
              scanStatusAlert
                ? 'border-[#D946EF]/80 shadow-[0_0_28px_rgba(217,70,239,0.25)]'
                : 'border-[#48DFFF]/50 shadow-[0_0_28px_rgba(72,223,255,0.16)]'
            }`}>
              <div className={`absolute inset-0 rounded-full border border-dashed opacity-45 animate-[spin_14s_linear_infinite] ${scanStatusAlert ? 'border-[#D946EF]' : 'border-[#48DFFF]'}`}></div>
              <div className="absolute w-36 h-36 md:w-44 md:h-44 rounded-full border border-[#48DFFF]/20" />
              <div className="absolute w-24 h-24 md:w-28 md:h-28 rounded-full border border-[#48DFFF]/20" />
              
              <span className="absolute right-2 top-1/2 -translate-y-1/2 font-tech text-[10px] text-[#A9BAD0]">0°</span>
              <span className="absolute top-1.5 left-1/2 -translate-x-1/2 font-tech text-[10px] text-[#A9BAD0]">90°</span>
              <span className="absolute left-2 top-1/2 -translate-y-1/2 font-tech text-[10px] text-[#A9BAD0]">180°</span>
              <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 font-tech text-[10px] text-[#A9BAD0]">270°</span>

              <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none">
                <line x1="6" y1="50" x2="94" y2="50" stroke="rgba(72,223,255,0.2)" strokeWidth="0.6" />
                <line x1="50" y1="6" x2="50" y2="94" stroke="rgba(72,223,255,0.2)" strokeWidth="0.6" />
                <line
                  x1={tipX}
                  y1="50"
                  x2={tipX}
                  y2={tipY}
                  stroke={mode === 'SIN' ? '#48DFFF' : 'rgba(72,223,255,0.25)'}
                  strokeWidth={mode === 'SIN' ? '2.2' : '0.8'}
                  strokeDasharray={mode === 'SIN' ? undefined : '2,2'}
                />
                <line
                  x1="50"
                  y1={tipY}
                  x2={tipX}
                  y2={tipY}
                  stroke={mode === 'COS' ? '#D946EF' : 'rgba(217,70,239,0.25)'}
                  strokeWidth={mode === 'COS' ? '2.2' : '0.8'}
                  strokeDasharray={mode === 'COS' ? undefined : '2,2'}
                />
                <line
                  x1="50"
                  y1="50"
                  x2={tipX}
                  y2={tipY}
                  stroke={mode === 'SIN' ? '#48DFFF' : '#D946EF'}
                  strokeWidth="1.8"
                />
                <circle
                  cx={tipX}
                  cy={tipY}
                  r="3.2"
                  fill={mode === 'SIN' ? '#48DFFF' : '#D946EF'}
                />
              </svg>
              
              <div className="relative z-20 w-14 h-14 flex items-center justify-center bg-[#0B1426] rounded-full border border-[#48DFFF]/45">
                <div className="text-base md:text-lg font-bold font-heading text-[#EAF3FF]">{angle}°</div>
              </div>
            </div>

            <div className="w-full space-y-2.5">
              <div className="flex items-center justify-between font-tech text-xs text-[#A9BAD0]">
                <span>0°</span><span className="text-[#48DFFF]">GESER BESAR SUDUT θ</span><span>360°</span>
              </div>
              <input 
                type="range" min="0" max="360" step="1" 
                value={angle} 
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setAngle(Number(e.target.value));
                  if (scanStatusAlert) setScanStatusAlert(false);
                }} 
                className="w-full accent-[#48DFFF] cursor-pointer" 
                disabled={isSimulationComplete} 
              />
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMode('SIN');
                    setScanStatusAlert(false);
                    setScanHintMsg(null);
                    setScanStatusMsg('Mode grafik sin(θ) aktif. Sesuaikan sudut θ lalu tekan Pindai Sinyal.');
                  }}
                  className={`space-btn flex-1 py-2 font-ui text-xs md:text-sm font-bold border cursor-pointer ${
                    mode === 'SIN'
                      ? 'bg-[#48DFFF]/20 border-[#48DFFF] text-[#EAF3FF] shadow-[0_0_15px_rgba(72,223,255,0.25)]'
                      : 'bg-[#0B1426] border-[#A9BAD0]/30 text-[#A9BAD0] hover:border-[#48DFFF]/50 hover:text-[#EAF3FF]'
                  }`}
                >
                  sin(θ)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('COS');
                    setScanStatusAlert(false);
                    setScanHintMsg(null);
                    setScanStatusMsg('Mode grafik cos(θ) aktif. Sesuaikan sudut θ lalu tekan Pindai Sinyal.');
                  }}
                  className={`space-btn flex-1 py-2 font-ui text-xs md:text-sm font-bold border cursor-pointer ${
                    mode === 'COS'
                      ? 'bg-[#D946EF]/20 border-[#D946EF] text-[#F5D0FE] shadow-[0_0_15px_rgba(217,70,239,0.25)]'
                      : 'bg-[#0B1426] border-[#A9BAD0]/30 text-[#A9BAD0] hover:border-[#D946EF]/50 hover:text-[#EAF3FF]'
                  }`}
                >
                  cos(θ)
                </button>
              </div>
            </div>
          </section>

          {/* PANEL GRAFIK SINYAL */}
          <section className={`bg-[#111D32]/90 border flex flex-col p-4 transition-colors relative overflow-hidden min-h-0 holo-card ${
            scanStatusAlert
              ? 'border-[#D946EF]/70'
              : 'border-[#48DFFF]/30'
          }`}>
            <div className="flex items-center justify-between gap-2 mb-1">
              <h2 className="font-ui font-bold text-[#EAF3FF] text-sm md:text-base tracking-wide uppercase">GRAFIK SINYAL RADAR</h2>
              <span className={`font-tech text-xs px-2.5 py-0.5 rounded border ${
                mode === 'SIN'
                  ? 'border-[#48DFFF]/50 text-[#48DFFF] bg-[#48DFFF]/10'
                  : 'border-[#D946EF]/50 text-[#F5D0FE] bg-[#D946EF]/10'
              }`}>
                y = {mode.toLowerCase()}(θ)
              </span>
            </div>
            <p className="text-xs md:text-sm font-body text-[#EAF3FF] mb-2.5">
              Target ({currentTarget ? currentTarget.name : 'SELESAI'}):{' '}
              {isSimulationComplete ? (
                'Semua sasaran telah ditemukan.'
              ) : (
                <>
                  Pilih fungsi dan sudut agar{' '}
                  <span className="text-[#48DFFF] font-semibold">
                    <MathText text={currentTarget?.mathText ?? ''} />
                  </span>
                </>
              )}
            </p>
            
            <div className="flex-1 w-full bg-[#070E1C] border border-[#48DFFF]/25 rounded-lg relative overflow-hidden min-h-0">
               <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block"></canvas>
            </div>
            
            <div className={`mt-3 p-3 rounded-lg flex flex-col gap-2 transition-colors border ${
              isSimulationComplete
                ? 'bg-[#48DFFF]/15 border-[#48DFFF]/60'
                : scanStatusAlert
                  ? 'bg-[#D946EF]/15 border-[#D946EF]/60'
                  : 'bg-[#0B1426] border-[#48DFFF]/20'
            }`}>
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className={`text-[11px] font-tech tracking-wider ${scanStatusAlert ? 'text-[#F5D0FE]' : 'text-[#A9BAD0]'}`}>
                    {scanStatusAlert ? 'PERINGATAN PEMINDAIAN' : 'STATUS PEMINDAIAN'}
                  </p>
                  <p className="text-xs md:text-sm font-body font-medium text-[#EAF3FF] mt-0.5">
                    {isSimulationComplete ? 'Semua koordinat ranjau berhasil direkam.' : scanStatusMsg}
                  </p>
                </div>
                
                {!isSimulationComplete ? (
                  <button onClick={handleScan} className="space-btn shrink-0 px-4 py-2 bg-[#3978F6] hover:bg-[#48DFFF] text-[#EAF3FF] hover:text-[#070E1C] font-ui font-bold text-xs md:text-sm shadow-[0_0_16px_rgba(57,120,246,0.35)] flex items-center gap-1.5 cursor-pointer">
                    <Target className="w-4 h-4"/> PINDAI SINYAL
                  </button>
                ) : (
                  <button onClick={advanceStory} className="space-btn shrink-0 px-5 py-2 bg-[#48DFFF] text-[#070E1C] font-ui font-bold text-xs md:text-sm shadow-[0_0_16px_rgba(72,223,255,0.4)] flex items-center gap-1.5 cursor-pointer">
                    LANJUTKAN <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>

              {scanHintMsg && !isSimulationComplete && (
                <div className="flex items-start gap-2 font-body text-xs text-[#EAF3FF] border-t border-[#D946EF]/35 pt-2 leading-relaxed">
                  <HelpCircle className="w-4 h-4 text-[#D946EF] shrink-0 mt-0.5" />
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
// PERTARUNGAN PUNCAK (/boss) DENGAN BANTUAN KONSEPTUAL
// ============================================================================

export const BossStage: React.FC = () => {
  const navigate = useNavigate();
  const [bossHp, setBossHp] = useState<number>(100);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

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
      setBossHp(0);
      setFeedback("SERANGAN BERHASIL! Enkripsi Kastolan runtuh sepenuhnya!");
      localStorage.setItem('trigoverse_progress', '5');
    } else if (opt) {
      setFeedback(opt.hint);
    }
  };

  return (
    <div className="w-screen h-screen relative overflow-hidden space-nebula-bg text-[#EAF3FF] flex flex-col justify-between p-6 select-none">
      <SpaceCyberStyles />
      <div className="absolute inset-0 space-grid-overlay pointer-events-none" />

      <header className="relative z-10 flex items-center justify-between border-b border-[#D946EF]/35 pb-3">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/map')} className="space-btn cursor-pointer px-3 py-1.5 bg-[#111D32] border border-[#D946EF]/50 hover:border-[#48DFFF] text-[#EAF3FF] flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /><span className="text-xs font-ui font-semibold hidden sm:inline">PETA SEKTOR</span>
          </button>
          <ShieldAlert className="w-6 h-6 text-[#D946EF] animate-pulse hidden md:block" />
          <h1 className="font-heading font-bold text-base md:text-xl text-[#EAF3FF]">AMBIL ALIH KILANG!</h1>
        </div>
      </header>

      <main className="relative z-10 max-w-3xl mx-auto w-full my-auto space-y-6">
        <div className="bg-[#111D32]/90 border border-[#D946EF]/50 holo-shell p-6 md:p-8 backdrop-blur-md shadow-[0_0_40px_rgba(7,14,28,0.85)]">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-heading font-bold text-[#F5D0FE] text-lg">SISTEM INDUK KASTOLAN V.3</h2>
            <span className="font-tech text-sm text-[#D946EF]">INTEGRITAS: {bossHp}%</span>
          </div>

          <div className="w-full h-3 bg-[#070E1C] rounded-full overflow-hidden border border-[#D946EF]/35 mb-6">
            <div style={{ width: `${bossHp}%` }} className="h-full bg-gradient-to-r from-[#D946EF] via-[#3978F6] to-[#48DFFF] transition-all duration-500" />
          </div>

          {bossHp > 0 ? (
            <div>
              <p className="font-body text-base md:text-lg text-[#EAF3FF] leading-relaxed mb-5">{question.prompt}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {question.options.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => {
                      setSelectedAnswer(opt.id);
                      setFeedback(null);
                    }}
                    className={`space-btn cursor-pointer p-3.5 border text-left text-sm font-body font-medium ${
                      selectedAnswer === opt.id
                        ? 'border-[#48DFFF] bg-[#3978F6]/25 text-[#EAF3FF]'
                        : 'border-[#48DFFF]/25 bg-[#0B1426] text-[#A9BAD0] hover:text-[#EAF3FF]'
                    }`}
                  >
                    <MathText text={opt.text} />
                  </button>
                ))}
              </div>
              {feedback && (
                <div className={`p-3.5 rounded-lg text-sm font-body mb-4 border flex items-start gap-2.5 ${
                  feedback.includes('BERHASIL')
                    ? 'bg-[#48DFFF]/15 border-[#48DFFF]/50 text-[#EAF3FF]'
                    : 'bg-[#D946EF]/15 border-[#D946EF]/50 text-[#EAF3FF]'
                }`}>
                  <HelpCircle className="w-4 h-4 text-[#D946EF] shrink-0 mt-0.5" />
                  <span>{feedback}</span>
                </div>
              )}
              <button
                onClick={handleAttack}
                disabled={selectedAnswer === null}
                className="space-btn cursor-pointer w-full py-3 bg-[#3978F6] hover:bg-[#48DFFF] disabled:opacity-50 text-[#EAF3FF] hover:text-[#070E1C] font-ui font-bold text-sm tracking-wider"
              >
                EKSEKUSI PEMULIHAN
              </button>
            </div>
          ) : (
            <div className="text-center py-6 space-y-4">
              <h3 className="font-heading font-bold text-2xl text-[#48DFFF]">PROGRAM PERUSAK BERHASIL DIBERSIHKAN!</h3>
              <button onClick={() => navigate('/quotes')} className="space-btn cursor-pointer px-8 py-3 bg-[#48DFFF] text-[#070E1C] font-ui font-bold flex items-center justify-center mx-auto gap-2">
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

  const handlePlayAgain = () => {
    localStorage.setItem('trigoverse_progress', '1');
    navigate('/');
  };

  return (
    <div className="w-screen h-screen relative overflow-hidden space-nebula-bg text-[#EAF3FF] flex flex-col justify-between p-6 select-none">
      <SpaceCyberStyles />
      <div className="absolute inset-0 space-grid-overlay pointer-events-none" />

      <header className="relative z-10 flex items-center justify-between border-b border-[#48DFFF]/25 pb-3">
        <div className="flex items-center gap-2 text-[#48DFFF] font-heading text-sm">
          <Sparkles className="w-4 h-4" />
          <span>PENUTUP MISI // MISI SELESAI</span>
        </div>
        <button
          onClick={() => navigate('/menu')}
          className="space-btn cursor-pointer px-3.5 py-1.5 bg-[#111D32] border border-[#48DFFF]/40 hover:border-[#48DFFF] text-xs font-ui font-semibold text-[#EAF3FF] flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" /> MENU UTAMA
        </button>
      </header>

      <main className="relative z-10 max-w-2xl mx-auto w-full text-center my-auto bg-[#111D32]/90 border border-[#48DFFF]/35 holo-shell p-8 md:p-12 backdrop-blur-md shadow-[0_0_50px_rgba(7,14,28,0.85)]">
        <div className="w-14 h-14 rounded-full bg-[#3978F6]/20 border border-[#48DFFF]/50 flex items-center justify-center mx-auto mb-6 text-[#48DFFF]">
          <Award className="w-7 h-7" />
        </div>

        <blockquote className="font-heading text-xl sm:text-2xl md:text-3xl font-bold text-[#EAF3FF] leading-snug mb-6">
          &ldquo;Matematika bukanlah tentang angka, rumus, atau komputasi; matematika adalah tentang pemahaman.&rdquo;
        </blockquote>

        <cite className="block font-ui text-base md:text-lg text-[#48DFFF] font-semibold mb-6 not-italic">
          — William Paul Thurston (Peraih Medali Fields)
        </cite>

        <p className="font-body text-sm sm:text-base text-[#A9BAD0] max-w-lg mx-auto leading-relaxed mb-8">
          Dengan menguasai trigonometri, kamu tidak hanya memecahkan soal ujian sekolah—kamu menguasai bahasa yang digunakan para insinyur, pelaut, dan penjelajah antariksa untuk mengubah dunia.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={handlePlayAgain}
            className="space-btn cursor-pointer w-full sm:w-auto px-6 py-3 bg-[#48DFFF] hover:bg-[#EAF3FF] text-[#070E1C] font-ui text-xs md:text-sm font-bold tracking-wider uppercase"
          >
            MAIN LAGI DARI AWAL
          </button>
          <button
            onClick={() => navigate('/menu')}
            className="space-btn cursor-pointer w-full sm:w-auto px-6 py-3 bg-[#0B1426] hover:bg-[#3978F6]/25 border border-[#48DFFF]/40 text-[#EAF3FF] font-ui text-xs md:text-sm font-bold tracking-wider uppercase"
          >
            MENU UTAMA
          </button>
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

  return (
    <div className="w-screen h-screen relative overflow-hidden space-nebula-bg text-[#EAF3FF] flex flex-col justify-between p-6 select-none">
      <SpaceCyberStyles />
      <div className="absolute inset-0 space-grid-overlay pointer-events-none" />

      <header className="relative z-10 flex items-center justify-between border-b border-[#48DFFF]/25 pb-3">
        <div className="flex items-center gap-2">
          <button onClick={() => navigate('/')} className="space-btn cursor-pointer p-2 bg-[#111D32] border border-[#48DFFF]/40 hover:border-[#48DFFF] text-[#48DFFF] mr-2">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <span className="w-2.5 h-2.5 rounded-full bg-[#48DFFF] animate-pulse" />
          <span className="font-heading font-bold text-[#EAF3FF] text-base tracking-wider">PUSAT TRIGOVERSE</span>
        </div>
        <span className="font-tech text-xs text-[#A9BAD0] hidden sm:block">AKADEMI OCEANIC // KONTROL NAVIGASI</span>
      </header>

      <main className="relative z-10 max-w-md mx-auto w-full my-auto space-y-3">
        <div className="text-center mb-6">
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#EAF3FF] uppercase mb-1">
            MENU UTAMA
          </h1>
          <p className="font-body text-sm text-[#A9BAD0]">Pilih modul operasional Trigoverse</p>
        </div>

        <button
          onClick={() => navigate('/')}
          className="space-btn cursor-pointer w-full p-4 bg-[#111D32] hover:bg-[#3978F6]/20 border border-[#48DFFF]/35 hover:border-[#48DFFF] text-left font-ui text-sm font-bold flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <Play className="w-5 h-5 text-[#48DFFF] group-hover:scale-110 transition-transform" />
            <span>HALAMAN PEMBUKA</span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#A9BAD0] group-hover:text-[#48DFFF]" />
        </button>

        <button
          onClick={() => navigate('/intro')}
          className="space-btn cursor-pointer w-full p-4 bg-[#111D32] hover:bg-[#3978F6]/20 border border-[#48DFFF]/35 hover:border-[#48DFFF] text-left font-ui text-sm font-bold flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <Terminal className="w-5 h-5 text-[#48DFFF] group-hover:scale-110 transition-transform" />
            <span>PENGANTAR CERITA INTERAKTIF</span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#A9BAD0] group-hover:text-[#48DFFF]" />
        </button>

        <button
          onClick={() => navigate('/confirmation')}
          className="space-btn cursor-pointer w-full p-4 bg-[#111D32] hover:bg-[#3978F6]/20 border border-[#48DFFF]/35 hover:border-[#48DFFF] text-left font-ui text-sm font-bold flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <ShieldAlert className="w-5 h-5 text-[#48DFFF] group-hover:scale-110 transition-transform" />
            <span>KONFIRMASI MISI</span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#A9BAD0] group-hover:text-[#48DFFF]" />
        </button>

        <button
          onClick={() => navigate('/map')}
          className="space-btn cursor-pointer w-full p-4 bg-[#111D32] hover:bg-[#3978F6]/20 border border-[#48DFFF]/35 hover:border-[#48DFFF] text-left font-ui text-sm font-bold flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-[#48DFFF] group-hover:scale-110 transition-transform" />
            <span>PETA SEKTOR KILANG</span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#A9BAD0] group-hover:text-[#48DFFF]" />
        </button>

        <button
          onClick={() => navigate('/boss')}
          className="space-btn cursor-pointer w-full p-4 bg-[#111D32] hover:bg-[#D946EF]/15 border border-[#D946EF]/45 hover:border-[#D946EF] text-left font-ui text-sm font-bold flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <Cpu className="w-5 h-5 text-[#D946EF] group-hover:scale-110 transition-transform" />
            <span className="text-[#F5D0FE]">PERTARUNGAN PUNCAK: KASTOLAN</span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#D946EF]" />
        </button>
      </main>

      <footer className="relative z-10 text-center text-xs font-tech text-[#A9BAD0]">
        TRIGOVERSE 2026 // SPACE EXPLORATION × CYBERPUNK EDITION
      </footer>
    </div>
  );
};
