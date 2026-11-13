import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShieldAlert, MapPin, Award, ArrowLeft, Play, Cpu, 
  ChevronRight, Terminal, ScanFace, LineChart, Target, Factory, Sparkles, Activity, Crosshair
} from 'lucide-react';

// ============================================================================
// KOMPONEN NOTASI MATEMATIKA & UI CYBERPUNK GLOBAL
// ============================================================================

const CyberGlobalStyles: React.FC = () => (
  <style>{`
    @keyframes trigoverseShake {
      0%, 100% { transform: translateX(0); }
      18% { transform: translateX(-8px); }
      36% { transform: translateX(8px); }
      54% { transform: translateX(-6px); }
      72% { transform: translateX(6px); }
      90% { transform: translateX(-3px); }
    }
    @keyframes cyberScan {
      0% { transform: translateY(-100%); }
      100% { transform: translateY(500%); }
    }
    .trigoverse-shake {
      animation: trigoverseShake 0.42s ease-in-out;
    }
    .cyber-hud-frame {
      clip-path: polygon(
        0 18px, 18px 0,
        calc(100% - 18px) 0, 100% 18px,
        100% calc(100% - 18px), calc(100% - 18px) 100%,
        18px 100%, 0 calc(100% - 18px)
      );
    }
    .cyber-panel-cut {
      clip-path: polygon(
        0 12px, 12px 0,
        calc(100% - 12px) 0, 100% 12px,
        100% calc(100% - 12px), calc(100% - 12px) 100%,
        12px 100%, 0 calc(100% - 12px)
      );
    }
    .cyber-btn-cut {
      clip-path: polygon(
        8px 0, 100% 0,
        100% calc(100% - 8px), calc(100% - 8px) 100%,
        0 100%, 0 8px
      );
    }
    .cyber-hazard-stripe {
      background-image: repeating-linear-gradient(
        -45deg,
        rgba(255, 42, 109, 0.22),
        rgba(255, 42, 109, 0.22) 8px,
        rgba(3, 6, 12, 0.6) 8px,
        rgba(3, 6, 12, 0.6) 16px
      );
    }
    .cyber-btn-anim {
      position: relative;
      overflow: hidden;
      transition: transform 0.16s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.22s ease, background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
    }
    .cyber-btn-anim::before {
      content: '';
      position: absolute;
      top: 0;
      left: -130%;
      width: 65%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.42), transparent);
      transform: skewX(-24deg);
      transition: left 0.55s ease;
      pointer-events: none;
    }
    .cyber-btn-anim:hover::before {
      left: 155%;
    }
    .cyber-btn-anim:hover {
      transform: translateY(-1px);
    }
    .cyber-btn-anim:active {
      transform: scale(0.95) translateY(1px);
    }
  `}</style>
);

/**
 * Komponen Notasi Akar Matematis Standar (tanda akar menyambung dengan garis atas / vinculum).
 */
const MathSqrt: React.FC<{ children: React.ReactNode; barClassName?: string }> = ({
  children,
  barClassName = 'border-current',
}) => (
  <span className="inline-flex items-stretch font-mono align-middle leading-none select-none">
    <svg
      viewBox="0 0 14 22"
      className="w-[0.74em] h-[1.18em] shrink-0 overflow-visible"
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
    <span className={`border-t-[1.8px] ${barClassName} pl-0.5 pr-1 pt-[1px] inline-flex items-center`}>
      {children}
    </span>
  </span>
);

/**
 * Komponen Pecahan Tegak (pembilang di atas, garis mendatar, penyebut di bawah).
 */
const MathFraction: React.FC<{
  top: React.ReactNode;
  bottom: React.ReactNode;
  lineClassName?: string;
}> = ({ top, bottom, lineClassName = 'border-cyan-400' }) => (
  <div className="inline-flex items-center gap-1 font-mono align-middle">
    <div className="flex flex-col items-center leading-none">
      <span className={`border-b-[1.6px] ${lineClassName} px-1.5 pb-1 inline-flex items-center justify-center`}>
        {top}
      </span>
      <span className="px-1.5 pt-1 inline-flex items-center justify-center">{bottom}</span>
    </div>
  </div>
);

/**
 * Input khusus matematika: otomatis menampilkan tanda akar + garis atas (vinculum)
 * saat diawali '√' atau ketika tombol [ √ ] ditekan.
 */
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
  widthClass = 'w-12 md:w-14',
  inputRef,
}) => {
  const hasRoot = value.startsWith('√');
  const innerRadicand = hasRoot ? value.slice(1) : value;

  const stateStyle =
    status === 'err'
      ? 'border-[#ff2a6d] bg-[#ff2a6d]/20 text-[#ff9bb6] shadow-[0_0_12px_rgba(255,42,109,0.55)]'
      : status === 'ok'
        ? 'border-[#05ffa1] bg-[#05ffa1]/15 text-[#05ffa1] shadow-[0_0_10px_rgba(5,255,161,0.35)]'
        : isActive
          ? 'border-[#fcee0a] bg-[#fcee0a]/10 text-[#fcee0a] shadow-[0_0_12px_rgba(252,238,10,0.45)]'
          : 'border-[#00f0ff]/45 text-white hover:border-[#00f0ff]';

  if (hasRoot) {
    return (
      <div
        onClick={onFocus}
        className={`${widthClass} h-7 md:h-8 bg-[#020710] border px-1.5 inline-flex items-center justify-center font-mono text-xs md:text-sm font-bold transition-all [clip-path:polygon(4px_0,100%_0,100%_calc(100%-4px),calc(100%-4px)_100%,0_100%,0_4px)] ${stateStyle}`}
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
          className="w-full min-w-0 bg-transparent text-center font-mono text-xs md:text-sm font-bold text-current outline-none border-t-[1.8px] border-current pt-[1px] leading-none"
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
      className={`${widthClass} h-7 md:h-8 bg-[#020710] text-center font-mono text-xs md:text-sm font-bold outline-none border transition-all [clip-path:polygon(4px_0,100%_0,100%_calc(100%-4px),calc(100%-4px)_100%,0_100%,0_4px)] ${stateStyle}`}
    />
  );
};

const HALF_FRACTION_TOKEN = '{{HALF_FRACTION}}';
const SIN_OVER_COS_TOKEN = '{{SIN_OVER_COS}}';
const SQRT_3_TOKEN = '{{SQRT_3}}';

const MathText: React.FC<{ text: string }> = ({ text }) => {
  const parts = text.split(/(\{\{HALF_FRACTION\}\}|\{\{SIN_OVER_COS\}\}|\{\{SQRT_3\}\})/g);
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
    <div className="w-screen h-screen bg-slate-950 relative overflow-hidden select-none font-sans text-slate-200 flex flex-col">
      <CyberGlobalStyles />
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none"></div>
      </div>

      <header className="relative z-10 w-full px-6 py-5 md:px-12 md:py-8 flex justify-between items-start border-b border-cyan-500/20 bg-slate-950/30 backdrop-blur-sm shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-3 md:gap-4">
          <button
            onClick={() => navigate('/intro')}
            className="cyber-btn-anim cyber-btn-cut p-2 md:p-2.5 bg-slate-900 border border-cyan-500/40 text-cyan-400 hover:bg-cyan-500 hover:text-slate-900 cursor-pointer shadow-[0_0_10px_rgba(6,182,212,0.2)] mr-1 md:mr-2"
          >
            <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" />
          </button>
          
          <div className="w-10 h-10 md:w-12 md:h-12 rounded bg-cyan-950/50 border border-cyan-500/40 flex items-center justify-center relative overflow-hidden">
            <ShieldAlert className="w-5 h-5 md:w-6 md:h-6 text-cyan-400 z-10" />
            <div className="absolute inset-0 bg-cyan-400/20 animate-pulse"></div>
          </div>
          <div>
            <h2 className="font-orbitron font-bold text-cyan-400 tracking-wider text-sm md:text-lg">PUSAT KOMANDO AEGIS</h2>
            <div className="font-mono text-[10px] md:text-xs text-slate-400 flex items-center gap-2 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              KONEKSI AMAN TERHUBUNG
            </div>
          </div>
        </div>
        
        <div className="text-right hidden sm:block">
          <div className="font-mono text-[10px] md:text-xs text-slate-500 mb-1 tracking-widest">WAKTU SISTEM LOKAL</div>
          <div className="font-orbitron text-cyan-300/70 tracking-widest text-sm md:text-base">
            2026.11.10 // 06:03:00
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1 flex items-center px-6 md:px-16 lg:px-24">
        <div className="max-w-4xl w-full flex flex-col gap-6 md:gap-8 animate-[fadeInLeft_1s_ease-out]">
          <div className="flex items-center gap-4">
            <span className="px-3 py-1.5 bg-red-500/10 border border-red-500/30 text-red-400 font-mono text-[10px] md:text-xs tracking-[0.2em] font-bold rounded flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span> OTORISASI OMEGA
            </span>
          </div>

          <div className="flex flex-col">
            <h3 className="font-sans text-lg md:text-2xl text-cyan-400 font-light tracking-[0.2em] mb-1">MISI KELAS OMEGA:</h3>
            <h1 className="font-orbitron font-black text-4xl md:text-6xl lg:text-7xl text-white uppercase tracking-tight leading-[1.1] drop-shadow-[0_0_30px_rgba(6,182,212,0.3)]">ULTRA OCEANIC-X</h1>
            <h2 className="font-orbitron font-bold text-xl md:text-3xl lg:text-4xl text-slate-300 uppercase tracking-[0.3em] mt-2 md:mt-4">AMBIL ALIH KILANG</h2>
          </div>

          <div className="mt-6 md:mt-10 relative inline-block group w-fit">
            <div className="absolute inset-0 bg-cyan-500/20 blur-xl group-hover:bg-cyan-400/40 transition-all duration-500"></div>
            <button 
              onClick={() => navigate('/map')} 
              className="cyber-btn-anim cyber-btn-cut relative flex items-stretch bg-slate-900 border border-cyan-500 hover:border-cyan-300 text-cyan-400 hover:text-slate-900 cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.2)]"
            >
              <div className="absolute inset-0 bg-cyan-400 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300 ease-out z-0"></div>
              <div className="relative z-10 flex items-center">
                <div className="px-6 py-4 md:px-10 md:py-5 font-orbitron font-bold text-base md:text-2xl tracking-[0.2em]">MULAI MISI</div>
                <div className="px-4 py-4 md:px-6 md:py-5 border-l border-cyan-500/30 group-hover:border-slate-900/20 flex items-center justify-center bg-cyan-950/60 group-hover:bg-transparent backdrop-blur-sm">
                  <ChevronRight className="w-5 h-5 md:w-8 md:h-8" />
                </div>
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
    { id: 1, route: '/story/1', title: 'RADAR SUDUT ISTIMEWA', icon: Target, isRed: false, code: 'RDR-01' },
    { id: 2, route: '/story/2', title: 'KODE IDENTITAS', icon: ScanFace, isRed: false, code: 'ID-AUTH' },
    { id: 3, route: '/story/3', title: 'JEBAKAN TRIGONOMETRI', icon: LineChart, isRed: false, code: 'TRG-FN' },
    { id: 4, route: '/boss', title: 'AMBIL ALIH KILANG!', icon: Factory, isRed: true, code: 'BOSS-X' },
  ];

  const handleNodeClick = (nodeId: number, route: string) => {
    if (nodeId <= progress) navigate(route);
  };

  return (
    <div className="w-screen h-screen bg-slate-950 relative overflow-hidden select-none flex flex-col font-sans text-cyan-500">
      <CyberGlobalStyles />
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.08)_1px,transparent_1px)] bg-[size:30px_30px] opacity-70"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] rounded-[100%] bg-[radial-gradient(ellipse,rgba(6,182,212,0.07)_0%,transparent_60%)]"></div>
      </div>

      <div className="absolute top-4 left-4 right-4 md:top-8 md:left-8 md:right-8 flex justify-between items-start z-20 pointer-events-none">
        <div className="flex flex-col gap-2">
          <button 
            onClick={() => navigate('/confirmation')}
            className="cyber-btn-anim pointer-events-auto px-4 py-2 bg-cyan-950/40 border-l-4 border-cyan-500 text-cyan-300 hover:text-white text-xs font-bold font-orbitron tracking-widest flex items-center gap-2 backdrop-blur-md hover:bg-cyan-500/20 hover:pl-6 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> KEMBALI KE ARAHAN MISI
          </button>
          <div className="pointer-events-auto mt-2">
            <button onClick={resetProgress} className="cyber-btn-anim px-2 py-1 bg-red-950/50 border border-red-900/50 text-red-500/50 hover:text-red-400 hover:border-red-500 text-[9px] font-mono rounded cursor-pointer">
              [PENGEMBANG: ATUR ULANG KEMAJUAN]
            </button>
          </div>
        </div>

        <div className="text-right hidden sm:flex flex-col items-end gap-1">
          <div className="flex gap-4 font-mono text-[9px] text-cyan-600 tracking-widest">
            <span>DATA JARINGAN</span>
            <span>PETA MHL 23,918 TM</span>
            <span>01.08 TERSINKRON</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-[1px] w-20 bg-cyan-500/30"></div>
            <span className="font-orbitron font-bold text-cyan-400 text-sm tracking-widest">TAKTIS OCEANIC</span>
          </div>
        </div>
      </div>

      <div className="flex-1 relative z-10 flex flex-col items-center justify-center w-full px-4 md:px-12 mt-10">
        <div className="relative w-full max-w-6xl p-8 md:p-16 bg-slate-900/40 backdrop-blur-lg border border-cyan-500/20 rounded-2xl shadow-[0_0_40px_rgba(6,182,212,0.1)]">
          
          <div className="absolute top-0 left-0 w-8 h-8 md:w-12 md:h-12 border-t-2 border-l-2 border-cyan-400 rounded-tl-xl"></div>
          <div className="absolute top-0 right-0 w-8 h-8 md:w-12 md:h-12 border-t-2 border-r-2 border-cyan-400 rounded-tr-xl"></div>
          <div className="absolute bottom-0 left-0 w-8 h-8 md:w-12 md:h-12 border-b-2 border-l-2 border-cyan-400 rounded-bl-xl"></div>
          <div className="absolute bottom-0 right-0 w-8 h-8 md:w-12 md:h-12 border-b-2 border-r-2 border-cyan-400 rounded-br-xl"></div>

          <div className="absolute top-1/2 left-[10%] right-[10%] h-0.5 md:h-1 bg-slate-800 -translate-y-1/2 z-0 hidden sm:block">
            <div 
              className="h-full bg-gradient-to-r from-cyan-600 to-cyan-300 shadow-[0_0_15px_#22d3ee] transition-all duration-1000 ease-out relative" 
              style={{ width: `${((progress - 1) / 3) * 100}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 md:w-3 md:h-3 bg-white rounded-full shadow-[0_0_10px_white]"></div>
            </div>
          </div>

          <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-8 sm:gap-2 relative z-10">
            {nodes.map((node) => {
              const isUnlocked = node.id <= progress;
              const isCurrent = node.id === progress;
              const NodeIcon = isUnlocked ? node.icon : ShieldAlert; 
              
              const baseColor = !isUnlocked 
                ? 'border-slate-700 text-slate-600 bg-slate-900/50' 
                : (node.isRed 
                    ? 'border-red-500 text-red-500 bg-red-950/40 shadow-[0_0_30px_rgba(239,68,68,0.4)]' 
                    : 'border-cyan-400 text-cyan-300 bg-cyan-950/40 shadow-[0_0_30px_rgba(6,182,212,0.3)]');

              return (
                <div key={node.id} className="relative flex flex-col items-center flex-1">
                  <div className={`font-mono text-[9px] md:text-[10px] mb-2 md:mb-4 tracking-widest ${isUnlocked ? (node.isRed ? 'text-red-400/70' : 'text-cyan-400/70') : 'text-slate-600'}`}>
                    [{node.code}]
                  </div>
                  <button
                    onClick={() => handleNodeClick(node.id, node.route)}
                    disabled={!isUnlocked}
                    className={`relative group flex flex-col items-center justify-center outline-none transition-transform active:scale-95 ${!isUnlocked ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                  >
                    {isUnlocked && (
                      <div className={`absolute -inset-2 md:-inset-4 rounded-full border border-dashed opacity-50 animate-[spin_8s_linear_infinite] ${node.isRed ? 'border-red-400' : 'border-cyan-400'}`}></div>
                    )}
                    {isCurrent && (
                      <div className={`absolute -inset-4 md:-inset-6 rounded-full border border-dotted opacity-30 animate-[spin_12s_linear_infinite_reverse] ${node.isRed ? 'border-red-300' : 'border-cyan-300'}`}></div>
                    )}
                    <div className={`
                      relative w-16 h-16 md:w-24 md:h-24 rounded-full border-2 flex items-center justify-center transition-all duration-300 backdrop-blur-sm z-10
                      ${baseColor}
                      ${isUnlocked && !node.isRed ? 'group-hover:bg-cyan-900/80 group-hover:scale-110 group-hover:border-cyan-300' : ''}
                      ${isUnlocked && node.isRed ? 'group-hover:bg-red-900/80 group-hover:scale-110 group-hover:border-red-300' : ''}
                    `}>
                      <NodeIcon className={`w-7 h-7 md:w-10 md:h-10 ${isCurrent ? 'animate-pulse' : ''}`} strokeWidth={1.5} />
                    </div>
                  </button>
                  <div className={`mt-4 md:mt-6 font-orbitron font-bold text-center text-[10px] md:text-sm max-w-[120px] md:max-w-[160px] tracking-wider leading-snug
                    ${isUnlocked && node.isRed ? 'text-red-400' : (isUnlocked ? 'text-cyan-300' : 'text-slate-600')}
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
        <div className="flex flex-col gap-1 w-1/3">
           <div className="h-1 w-full bg-slate-800 rounded overflow-hidden">
             <div className="h-full bg-cyan-500 transition-all duration-1000" style={{ width: `${(progress / 4) * 100}%` }}></div>
           </div>
           <span className="font-mono text-[9px] text-cyan-600 tracking-widest">KEMAJUAN PEMECAHAN SANDI SISTEM</span>
        </div>

        <div className={`font-mono text-[10px] md:text-xs px-4 py-2 border rounded backdrop-blur-md animate-pulse
          ${progress === 4 ? 'bg-red-950/60 border-red-500/50 text-red-400' : 'bg-cyan-950/60 border-cyan-500/50 text-cyan-400'}
        `}>
          {progress === 4 ? 'PERINGATAN: KOMPUTER INDUK KASTOLAN TERDETEKSI!' : 'STATUS: MENUNGGU PENYELESAIAN SEKTOR...'}
        </div>
      </div>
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

// === DATA ALUR CERITA SEKTOR 1 (TERMASUK FILE 20 & FILE 21) ===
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
  
  // Hologram Segitiga Pertama (45°-45°-90°)
  { type: 'materi', bg: '/assets/bg-kabin-hologram.jpg', materiType: 'segitiga45' },

  // Dialog menuju File 20 (Segitiga Sama Sisi dibagi dua)
  { type: 'dialogue', bg: '/assets/bg-kabin-hologram.jpg', char: '/assets/mikael-terbang.png', speaker: 'MIKAEL', tail: 'left', text: 'Mantap! Sekarang nilai untuk sudut 45° sudah ketemu. Lalu, dari mana kita mendapatkan nilai sudut istimewa 30° dan 60°, El?' },
  { type: 'dialogue', bg: '/assets/bg-kabin-hologram.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: 'Untuk sudut 30° dan 60°, kita mulai dari sebuah segitiga sama sisi yang panjang setiap sisinya 2, lalu kita bagi dua tepat di tengah sehingga terbentuk dua segitiga siku-siku dengan alas masing-masing 1. Coba perhatikan hologram ini, Kel! Menggunakan Teorema Pythagoras, berapakah panjang sisi tegaknya?' },
  
  // Hologram Segitiga Kedua — Tahap 1 (File 20.jpg)
  { type: 'materi', bg: '/assets/bg-kabin-hologram.jpg', materiType: 'segitiga3060_split' },

  // Dialog transisi menuju File 21 (Perbandingan sin dan cos untuk 30° & 60°)
  { type: 'dialogue', bg: '/assets/bg-kabin-hologram.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: `Tepat sekali! Panjang sisi tegaknya adalah ${SQRT_3_TOKEN}. Sekarang perhatikan salah satu segitiga siku-siku hasil pembagian tadi yang memiliki sudut 30° dan 60°. Ayo lengkapi perbandingan nilai sin(60°), cos(30°), dan cos(60°) pada layar hologram ini!` },

  // Hologram Segitiga Kedua — Tahap 2 (File 21.jpg)
  { type: 'materi', bg: '/assets/bg-kabin-hologram.jpg', materiType: 'segitiga3060_values' },

  { type: 'dialogue', bg: '/assets/bg-kabin-hologram1.jpg', char: '/assets/mikael-terbang.png', speaker: 'MIKAEL', tail: 'left', text: 'Lihat layar hologramku, El! Apakah rangkuman nilai-nilai sudut istimewa itu seperti ini?' },
  { type: 'materi', bg: '/assets/bg-kabin-hologram1.jpg', materiType: 'tabel' },
  { type: 'dialogue', bg: '/assets/bg-kabin-hologram2.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: 'Bagus, Kel! Ada cara yang lebih cepat untuk mengingat polanya. Lihat layar hologram ini!' },
  { type: 'materi', bg: '/assets/bg-hologram-materi.jpg', materiType: 'cheatcode' },
  { type: 'dialogue', bg: '/assets/bg-kabin-hologram3.jpg', char: '/assets/mikael-terbang.png', speaker: 'MIKAEL', tail: 'left', text: 'Oh, aku paham! Dengan pola ini, kita bisa mencari nilai sin θ dan cos θ dengan lebih mudah. Lalu, bagaimana cara mencari nilai tan θ?' },
  { type: 'dialogue', bg: '/assets/bg-kabin-hologram4.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: `Tangen θ diperoleh dengan membagi nilai sinus θ dengan nilai kosinus θ, selama cos θ ≠ 0. Jadi, tan θ = ${SIN_OVER_COS_TOKEN}.` },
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
  const fontSize = Number(ctx.font.match(/(\d+(?:\.\d+)?)px/)?.[1] ?? 11);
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
  const fontSize = Number(ctx.font.match(/(\d+(?:\.\d+)?)px/)?.[1] ?? 11);
  let cursorX = x;

  parts.forEach((part, index) => {
    ctx.fillText(part, cursorX, y);
    cursorX += ctx.measureText(part).width;

    if (index < parts.length - 1) {
      const fractionWidth = Math.max(ctx.measureText('1').width, ctx.measureText('2').width) + 4;
      const centerX = cursorX + fractionWidth / 2;
      const textColor = typeof ctx.fillStyle === 'string' ? ctx.fillStyle : '#ffffff';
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
  const [scanStatusMsg, setScanStatusMsg] = useState<string>('Menunggu pemindaian sudut...');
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
  const [s45Feedback, setS45Feedback] = useState<string | null>(null);
  const [s45ShakeKey, setS45ShakeKey] = useState<number>(0);
  const s45InputRefs = useRef<Partial<Record<keyof Segitiga45Fields, HTMLInputElement | null>>>({});

  // State Hologram Segitiga 2 — Tahap 1 (File 20.jpg: sisi tegak segitiga sama sisi dibagi dua)
  const [splitInput, setSplitInput] = useState('');
  const [splitStatus, setSplitStatus] = useState<'ok' | 'err' | undefined>(undefined);
  const [splitFeedback, setSplitFeedback] = useState<string | null>(null);
  const [splitShakeKey, setSplitShakeKey] = useState<number>(0);
  const splitInputRef = useRef<HTMLInputElement | null>(null);

  // State Hologram Segitiga 2 — Tahap 2 (File 21.jpg: sin 60°, cos 30°, cos 60°)
  const [s3060Answers, setS3060Answers] = useState<Segitiga3060Fields>(initialSegitiga3060Answers);
  const [s3060Status, setS3060Status] = useState<Partial<Record<keyof Segitiga3060Fields, 'ok' | 'err'>>>({});
  const [activeS3060Field, setActiveS3060Field] = useState<keyof Segitiga3060Fields>('tegak');
  const [s3060Feedback, setS3060Feedback] = useState<string | null>(null);
  const [s3060ShakeKey, setS3060ShakeKey] = useState<number>(0);
  const s3060InputRefs = useRef<Partial<Record<keyof Segitiga3060Fields, HTMLInputElement | null>>>({});

  const currentScene = sektor1Sequence[currentStep];

  // Efek teks ketikan
  useEffect(() => {
    if (currentScene.type !== 'dialogue') return;
    setIsTyping(true);
    setDisplayedText('');
    let charIndex = 0;
    const speed = 25; 
    const fullText = currentScene.text || '';

    const typeNextChar = () => {
      if (charIndex < fullText.length) {
        const specialToken = [HALF_FRACTION_TOKEN, SIN_OVER_COS_TOKEN, SQRT_3_TOKEN].find(token =>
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
      setS45Feedback(null);
      setSplitStatus(undefined);
      setSplitFeedback(null);
      setS3060Status({});
      setS3060Feedback(null);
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

  // === HANDLER SEGITIGA 45° ===
  const updateS45Field = (field: keyof Segitiga45Fields, value: string) => {
    setS45Answers(prev => ({ ...prev, [field]: value }));
    if (s45Status[field]) setS45Status(prev => ({ ...prev, [field]: undefined }));
    if (s45Feedback) setS45Feedback(null);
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
    } else {
      setS45ShakeKey(prev => prev + 1);
      setS45Feedback('SINKRONISASI GAGAL — PERBAIKI KOTAK MERAH');
    }
  };

  // === HANDLER SEGITIGA 30°-60°-90° TAHAP 1 (FILE 20.JPG) ===
  const toggleRootSplit = () => {
    const next = splitInput.startsWith('√') ? splitInput.slice(1) : '√' + splitInput;
    setSplitInput(next);
    if (splitStatus) setSplitStatus(undefined);
    if (splitFeedback) setSplitFeedback(null);
    setTimeout(() => splitInputRef.current?.focus(), 10);
  };

  const handleSplitSubmit = () => {
    if (splitInput.replace(/\s+/g, '') === '√3') {
      setSplitStatus('ok');
      advanceStory();
    } else {
      setSplitStatus('err');
      setSplitShakeKey(prev => prev + 1);
      setSplitFeedback('BELUM TEPAT — GUNAKAN PYTHAGORAS: t² = 2² − 1² = 3');
    }
  };

  // === HANDLER SEGITIGA 30°-60°-90° TAHAP 2 (FILE 21.JPG) ===
  const updateS3060Field = (field: keyof Segitiga3060Fields, value: string) => {
    setS3060Answers(prev => ({ ...prev, [field]: value }));
    if (s3060Status[field]) setS3060Status(prev => ({ ...prev, [field]: undefined }));
    if (s3060Feedback) setS3060Feedback(null);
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
    } else {
      setS3060ShakeKey(prev => prev + 1);
      setS3060Feedback('SINKRONISASI GAGAL — PERBAIKI KOTAK MERAH');
    }
  };

  // Logika kanvas untuk grafik Kartesius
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
      const pulseAlpha = (Math.sin(time / 200) + 1) / 2;

      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(0, 240, 255, 0.14)';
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
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.65)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#E5F5FF';
      ctx.font = 'bold 11px monospace';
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

      const activeMode = mode;
      ctx.beginPath();
      for (let x = 0; x <= 360; x += 2) {
        const rad = (x * Math.PI) / 180;
        const val = activeMode === 'SIN' ? Math.sin(rad) : Math.cos(rad);
        const plotX = padLeft + (x / 360) * plotW;
        const plotY = midY - val * (plotH / 2);
        if (x === 0) ctx.moveTo(plotX, plotY);
        else ctx.lineTo(plotX, plotY);
      }
      ctx.strokeStyle = activeMode === 'SIN' ? '#05ffa1' : '#00f0ff';
      ctx.lineWidth = 3;
      ctx.shadowBlur = 12;
      ctx.shadowColor = activeMode === 'SIN' ? '#05ffa1' : '#00f0ff';
      ctx.stroke();
      ctx.shadowBlur = 0;

      if (currentTarget) {
        const targetY = midY - currentTarget.k * (plotH / 2);
        
        ctx.beginPath();
        ctx.moveTo(padLeft, targetY);
        ctx.lineTo(w - padRight, targetY);
        ctx.strokeStyle = `rgba(255, 42, 109, ${0.45 + pulseAlpha * 0.55})`;
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 6]);
        ctx.shadowBlur = 8 + pulseAlpha * 10;
        ctx.shadowColor = '#ff2a6d';
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.shadowBlur = 0;

        const targetLabel = `SASARAN (${currentTarget.mode.toLowerCase()}): y = ${currentTarget.kText}`;
        ctx.font = 'bold 11px monospace';
        const targetLabelW = measureCanvasMathTextWidth(ctx, targetLabel);
        const targetBadgeY = targetY - 26 < 6 ? targetY + 8 : targetY - 26;
        ctx.fillStyle = 'rgba(4, 10, 20, 0.92)';
        ctx.fillRect(padLeft + 8, targetBadgeY, targetLabelW + 14, 22);
        ctx.strokeStyle = 'rgba(255, 42, 109, 0.7)';
        ctx.lineWidth = 1;
        ctx.strokeRect(padLeft + 8, targetBadgeY, targetLabelW + 14, 22);

        ctx.fillStyle = `rgba(255, 95, 145, ${0.85 + pulseAlpha * 0.15})`;
        drawCanvasMathText(ctx, targetLabel, padLeft + 15, targetBadgeY + 14);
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
          ctx.arc(wx, wy, 13 + (1 - fade) * 8, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 42, 109, ${fade * 0.9})`;
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(wx - 7, wy - 7);
          ctx.lineTo(wx + 7, wy + 7);
          ctx.moveTo(wx + 7, wy - 7);
          ctx.lineTo(wx - 7, wy + 7);
          ctx.strokeStyle = `rgba(255, 200, 215, ${fade})`;
          ctx.lineWidth = 2.5;
          ctx.stroke();
        }
      }

      const currentRad = (angle * Math.PI) / 180;
      const currentVal = activeMode === 'SIN' ? Math.sin(currentRad) : Math.cos(currentRad);
      const pointX = padLeft + (angle / 360) * plotW;
      const pointY = midY - currentVal * (plotH / 2);

      ctx.beginPath();
      ctx.moveTo(pointX, midY);
      ctx.lineTo(pointX, pointY);
      ctx.strokeStyle = activeMode === 'SIN' ? 'rgba(5, 255, 161, 0.55)' : 'rgba(0, 240, 255, 0.55)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const isHit = Boolean(
        currentTarget &&
        activeMode === currentTarget.mode &&
        Math.abs(currentVal - currentTarget.k) < 1e-9
      );

      ctx.beginPath();
      ctx.arc(pointX, pointY, isHit ? 7 : 6, 0, Math.PI * 2);
      ctx.fillStyle = isHit ? '#05ffa1' : activeMode === 'SIN' ? '#05ffa1' : '#00f0ff';
      if (isHit) {
        ctx.shadowBlur = 15 + pulseAlpha * 15;
        ctx.shadowColor = '#05ffa1';
      }
      ctx.fill();
      ctx.shadowBlur = 0;

      const pointLabel = `${activeMode.toLowerCase()}(${angle}°) = ${formatTrigValue(activeMode, angle)}`;
      ctx.font = 'bold 11px monospace';
      const labelW = measureCanvasMathTextWidth(ctx, pointLabel) + 14;
      const labelH = 24;
      const labelX = pointX + 12 + labelW > w - 8 ? Math.max(8, pointX - 12 - labelW) : pointX + 12;
      const labelY = pointY - labelH - 6 < 6 ? Math.min(h - labelH - 6, pointY + 10) : pointY - labelH - 6;

      ctx.fillStyle = 'rgba(3, 8, 16, 0.94)';
      ctx.fillRect(labelX, labelY, labelW, labelH);
      ctx.strokeStyle = isHit ? '#05ffa1' : activeMode === 'SIN' ? 'rgba(5, 255, 161, 0.65)' : 'rgba(0, 240, 255, 0.65)';
      ctx.lineWidth = 1;
      ctx.strokeRect(labelX, labelY, labelW, labelH);

      ctx.fillStyle = '#E5F5FF';
      drawCanvasMathText(ctx, pointLabel, labelX + 7, labelY + 15);

      animFrameRef.current = requestAnimationFrame(renderGraph);
    };

    renderGraph();
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [angle, mode, currentScene, currentTarget]);

  const triggerWrongScanFeedback = (message: string) => {
    setScanStatusAlert(true);
    setScanStatusMsg(message);
    setScanShakeKey(prev => prev + 1);
    setWrongScanMarker({ angle, mode, timestamp: Date.now() });
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate([120, 60, 120]);
    }
  };

  const handleScan = () => {
    if (!currentTarget) return;

    if (mode !== currentTarget.mode) {
      triggerWrongScanFeedback(
        `FUNGSI SALAH! Misi meminta ${currentTarget.mode.toLowerCase()}(θ), tekan tombol ${currentTarget.mode.toLowerCase()}(θ) dulu.`
      );
      return;
    }

    const hitVal = mode === 'SIN' ? Math.sin((angle * Math.PI) / 180) : Math.cos((angle * Math.PI) / 180);
    
    if (Math.abs(hitVal - currentTarget.k) < 1e-9) {
      const newTargets = [...radarTargets];
      newTargets[currentTargetIndex].found = true;
      setRadarTargets(newTargets);
      setScanStatusAlert(false);
      setWrongScanMarker(null);

      const remaining = newTargets.filter(t => !t.found).length;
      setScanStatusMsg(
        remaining === 0
          ? 'SEMUA SASARAN TERKUNCI!'
          : `SASARAN ${currentTarget.name} TERKUNCI! Lanjutkan pemindaian berikutnya.`
      );
    } else {
      triggerWrongScanFeedback(
        `SUDUT ${angle}° SALAH! Nilai ${mode.toLowerCase()}(${angle}°) belum menyentuh garis sasaran merah.`
      );
    }
  };

  // ==========================================================================
  // MENAMPILKAN DIALOG CERITA
  // ==========================================================================
  if (currentScene.type === 'dialogue') {
    return (
      <div className="w-screen h-screen relative bg-black text-white flex flex-col justify-end select-none overflow-hidden cursor-pointer" onClick={handleScreenClick}>
        <CyberGlobalStyles />
        <img src={currentScene.bg || ''} className="absolute inset-0 w-full h-full object-cover opacity-60 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none"></div>
        
        <div className="absolute top-6 left-6 z-50 pointer-events-auto">
          <button onClick={(e) => { e.stopPropagation(); navigate('/map'); }} className="cyber-btn-anim cyber-btn-cut px-4 py-2 bg-black/70 border border-cyan-500/60 text-cyan-300 text-xs font-bold font-orbitron flex items-center gap-2 hover:bg-cyan-400 hover:text-black cursor-pointer">
            <ArrowLeft className="w-4 h-4" /> PETA
          </button>
        </div>

        <div className="absolute bottom-[10%] left-1/2 -translate-x-1/2 w-[90%] max-w-4xl flex items-end gap-4 z-30">
          {currentScene.tail === 'left' && (
            <img src={currentScene.char || ''} className="w-24 h-24 md:w-36 md:h-36 rounded-full border-4 border-cyan-400 bg-slate-900 object-cover object-top shadow-[0_0_20px_rgba(6,182,212,0.6)] flex-shrink-0" />
          )}
          
          <div className="flex-1 bg-white/95 backdrop-blur-sm text-slate-900 p-5 md:p-6 rounded-2xl md:rounded-3xl border-4 border-slate-300 relative pointer-events-auto">
            <div className={`font-black text-sm md:text-lg border-b-2 pb-2 mb-2 uppercase ${currentScene.tail === 'left' ? 'text-cyan-700 border-cyan-200' : 'text-fuchsia-700 border-fuchsia-200'}`}>
              {currentScene.speaker}
            </div>
            <div className="text-sm md:text-lg font-semibold font-rajdhani text-slate-800 min-h-[60px]">
              <MathText text={displayedText} />
              {isTyping && <span className="inline-block w-2 h-4 ml-1 bg-blue-500 animate-pulse align-middle" />}
            </div>
            {currentScene.tail === 'left' ? (
              <div className="absolute top-[50%] -left-5 w-0 h-0 border-t-[10px] border-t-transparent border-r-[20px] border-r-white border-b-[10px] border-b-transparent -translate-y-1/2"></div>
            ) : (
              <div className="absolute top-[50%] -right-5 w-0 h-0 border-t-[10px] border-t-transparent border-l-[20px] border-l-white border-b-[10px] border-b-transparent -translate-y-1/2"></div>
            )}
          </div>

          {currentScene.tail === 'right' && (
            <img src={currentScene.char || ''} className="w-24 h-24 md:w-36 md:h-36 rounded-full border-4 border-fuchsia-400 bg-slate-900 object-cover object-top shadow-[0_0_20px_rgba(217,70,239,0.6)] flex-shrink-0" />
          )}
        </div>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/50 text-[10px] font-mono animate-pulse">KLIK LAYAR UNTUK MELANJUTKAN</div>
      </div>
    );
  }

  // ==========================================================================
  // MENAMPILKAN MATERI & KUIS HOLOGRAM (CYBERPUNK HUD)
  // ==========================================================================
  if (currentScene.type === 'materi') {
    const activeShakeKey =
      currentScene.materiType === 'segitiga45'
        ? s45ShakeKey
        : currentScene.materiType === 'segitiga3060_split'
          ? splitShakeKey
          : s3060ShakeKey;

    const hasActiveFeedback =
      currentScene.materiType === 'segitiga45'
        ? Boolean(s45Feedback)
        : currentScene.materiType === 'segitiga3060_split'
          ? Boolean(splitFeedback)
          : Boolean(s3060Feedback);

    return (
      <div className="w-screen h-screen relative bg-[#03060c] text-white flex flex-col items-center justify-center p-2.5 md:p-5 select-none overflow-hidden">
        <CyberGlobalStyles />

        <img src={currentScene.bg || ''} className="absolute inset-0 w-full h-full object-cover opacity-20 contrast-125 pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.06)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.16)_0%,rgba(255,42,109,0.06)_45%,rgba(3,6,12,0.95)_85%)] pointer-events-none"></div>

        <div
          key={activeShakeKey}
          className={`relative z-10 w-full max-w-6xl max-h-full bg-[#060d18]/95 border border-[#00f0ff]/60 p-[1px] shadow-[0_0_40px_rgba(0,240,255,0.22)] flex flex-col justify-between overflow-hidden cyber-hud-frame ${activeShakeKey > 0 && hasActiveFeedback ? 'trigoverse-shake' : ''}`}
        >
          <div className="pointer-events-none absolute top-0 left-10 right-10 h-[2px] bg-gradient-to-r from-[#ff2a6d] via-[#00f0ff] to-[#fcee0a]"></div>
          <div className="pointer-events-none absolute bottom-0 left-10 right-10 h-[2px] bg-gradient-to-r from-[#00f0ff] via-[#ff2a6d] to-[#00f0ff]"></div>
          <div className="pointer-events-none absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-[#00f0ff]/5 to-transparent animate-[cyberScan_6s_linear_infinite]"></div>

          <div className="w-full h-full bg-[#050b14]/90 p-3.5 md:p-5 flex flex-col justify-between overflow-hidden cyber-hud-frame">
            {/* HEADER TELEMETRI CYBERPUNK */}
            <header className="relative z-10 w-full flex items-center justify-between gap-3 border-b border-[#00f0ff]/25 pb-2 mb-2.5 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-[#00f0ff]/10 border border-[#00f0ff]/60 flex items-center justify-center text-[#00f0ff] cyber-btn-cut shadow-[0_0_14px_rgba(0,240,255,0.3)]">
                  <Cpu className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-orbitron font-bold text-xs md:text-sm tracking-[0.22em] text-[#00f0ff]">AEGIS // HOLO-DECK v4.2</span>
                    <span className="hidden sm:inline-block px-1.5 py-0.5 bg-[#ff2a6d]/20 border border-[#ff2a6d]/60 text-[#ff2a6d] font-mono text-[9px] font-bold">
                      SEC-01
                    </span>
                  </div>
                  <p className="font-mono text-[9px] tracking-[0.2em] text-slate-400">
                    SYS.0x4F // REKONSTRUKSI GEOMETRI SUDUT ISTIMEWA
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="hidden md:flex flex-col items-end font-mono text-[9px] text-slate-400 leading-tight">
                  <span>SYNC: <strong className="text-[#05ffa1]">99.8%</strong></span>
                  <span>MATRIX: <strong className="text-[#fcee0a]">TRIG-45/30/60</strong></span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 bg-[#05ffa1]/10 border border-[#05ffa1]/50 text-[10px] font-mono tracking-wider text-[#05ffa1] cyber-btn-cut">
                  <span className="w-1.5 h-1.5 bg-[#05ffa1] animate-ping"></span>
                  ONLINE
                </div>
              </div>
            </header>

            <div className="relative z-10 w-full flex-1 flex flex-col items-center justify-center min-h-0">
            
            {/* ================================================================= */}
            {/* HOLOGRAM 1: SEGITIGA 45°-45°-90° (BUSUR JURING + AKAR VINCULUM)    */}
            {/* ================================================================= */}
            {currentScene.materiType === 'segitiga45' && (
              <div className="w-full h-full flex flex-col justify-between gap-2.5 min-h-0">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 shrink-0 bg-[#081324] border-l-4 border-[#fcee0a] px-3.5 py-1.5">
                  <div>
                    <h2 className="font-orbitron text-sm md:text-base text-white font-bold tracking-wider flex items-center gap-2">
                      <Crosshair className="w-4 h-4 text-[#fcee0a]" />
                      DEKRIPSI SEGITIGA SIKU-SIKU SAMA KAKI (45°–45°–90°)
                    </h2>
                    <p className="font-mono text-[10px] md:text-xs text-slate-300">
                      Hitung sisi miring dengan Pythagoras, lalu lengkapi rasionalisasi <span className="text-[#00f0ff] font-bold">sin(45°)</span> dan <span className="text-[#ff2a6d] font-bold">cos(45°)</span>.
                    </p>
                  </div>
                  <div className="font-mono text-[10px] text-[#fcee0a] bg-[#fcee0a]/10 border border-[#fcee0a]/40 px-2.5 py-1 shrink-0 self-start sm:self-center">
                    TARGET AKTIF: <strong className="uppercase">{activeS45Field}</strong>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch flex-1 min-h-0">
                  {/* KIRI: SEGITIGA SIKU-SIKU SAMA KAKI DENGAN BUSUR JURING SUDUT 45° DI DALAM */}
                  <div className="lg:col-span-4 flex flex-col items-center justify-between bg-[#040a14] border border-[#00f0ff]/35 p-3 relative cyber-panel-cut shadow-[inset_0_0_30px_rgba(0,240,255,0.08)]">
                    <span className="absolute top-2 left-2.5 font-mono text-[9px] text-[#00f0ff]/70">FIG.01 // ISO-RIGHT</span>
                    <span className="absolute top-2 right-2.5 font-mono text-[9px] text-[#ff2a6d]">ΔABC</span>

                    <div className="relative flex-1 flex items-center justify-center w-full min-h-0">
                      <svg viewBox="0 0 130 122" className="w-36 h-36 md:w-44 md:h-44 drop-shadow-[0_0_14px_rgba(0,240,255,0.5)]">
                        <defs>
                          <linearGradient id="cyberTriFill45" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.28" />
                            <stop offset="100%" stopColor="#ff2a6d" stopOpacity="0.16" />
                          </linearGradient>
                        </defs>
                        {/* Segitiga siku-siku sama kaki */}
                        <polygon points="20,104 108,104 20,16" fill="url(#cyberTriFill45)" stroke="#00f0ff" strokeWidth="2.2"/>
                        {/* Tanda sudut siku-siku */}
                        <rect x="20" y="93" width="11" height="11" fill="none" stroke="#00f0ff" strokeWidth="1.4"/>
                        {/* Busur juring sudut 45° (bukan lingkaran penuh) dengan label 45° di DALAM busur */}
                        <path d="M 20 48 A 32 32 0 0 0 42.6 38.6" fill="rgba(252,238,10,0.14)" stroke="#fcee0a" strokeWidth="1.6"/>
                        <text x="22" y="36" fill="#fcee0a" fontSize="7.5" fontFamily="monospace" fontWeight="bold">45°</text>
                        {/* Panjang sisi siku-siku */}
                        <text x="9" y="63" fill="#E5F5FF" fontSize="11" fontFamily="monospace" fontWeight="bold">1</text>
                        <text x="62" y="117" fill="#E5F5FF" fontSize="11" fontFamily="monospace" fontWeight="bold">1</text>
                        {/* Callout sisi miring ? */}
                        <line x1="66" y1="60" x2="88" y2="40" stroke="#fcee0a" strokeWidth="1" strokeDasharray="2,1.5" />
                        <circle cx="66" cy="60" r="2.5" fill="#fcee0a" />
                        <rect x="88" y="29" width="32" height="15" fill="#060d18" stroke="#fcee0a" strokeWidth="1" />
                        <text x="104" y="39.5" textAnchor="middle" fill="#fcee0a" fontSize="9.5" fontFamily="monospace" fontWeight="bold">c = ?</text>
                      </svg>
                    </div>

                    <div className="w-full flex items-center justify-between gap-2 bg-[#081526] border border-[#fcee0a]/50 px-3 py-1.5 cyber-btn-cut">
                      <span className="font-mono text-[11px] text-[#fcee0a] font-bold tracking-wider">SISI MIRING (?) =</span>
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
                  <div className="lg:col-span-8 flex flex-col justify-center gap-3 bg-[#040a14] border border-[#00f0ff]/35 p-3.5 md:p-4 relative cyber-panel-cut">
                    <div className="flex items-center justify-between font-mono text-[9px] text-slate-400 border-b border-slate-800 pb-1">
                      <span>// PROSES RASIONALISASI PENYEBUT</span>
                      <span className="text-[#00f0ff]">NOTASI PECAHAN &amp; AKAR TEGAK</span>
                    </div>

                    {/* BARIS 1: sin(45°) */}
                    <div className="bg-[#071324] border-l-4 border-[#00f0ff] border-y border-r border-[#00f0ff]/25 px-3 py-2.5 flex flex-wrap items-center gap-2 md:gap-2.5 font-mono text-xs md:text-sm">
                      <span className="font-orbitron font-bold text-[#00f0ff] tracking-wide mr-1">sin(45°) =</span>
                      <MathFraction top="Depan" bottom="Miring" lineClassName="border-[#00f0ff]" />
                      <span className="text-slate-400">=</span>

                      <div className="inline-flex flex-col items-center leading-none">
                        <span className="border-b-[1.6px] border-[#00f0ff] px-2.5 pb-1 text-white">1</span>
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

                      <span className="text-slate-400">=</span>

                      <div className="inline-flex flex-col items-center leading-none">
                        <span className="border-b-[1.6px] border-[#00f0ff] px-2.5 pb-1 text-white">1</span>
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

                      <span className="text-[#fcee0a] font-bold">×</span>

                      <div className="inline-flex flex-col items-center leading-none gap-1">
                        <RadicalInput
                          inputRef={(el) => { s45InputRefs.current.sinRatNum = el; }}
                          value={s45Answers.sinRatNum}
                          onFocus={() => setActiveS45Field('sinRatNum')}
                          onChange={(v) => updateS45Field('sinRatNum', v)}
                          isActive={activeS45Field === 'sinRatNum'}
                          status={s45Status.sinRatNum}
                        />
                        <span className="w-full border-t-[1.6px] border-[#00f0ff]"></span>
                        <RadicalInput
                          inputRef={(el) => { s45InputRefs.current.sinRatDen = el; }}
                          value={s45Answers.sinRatDen}
                          onFocus={() => setActiveS45Field('sinRatDen')}
                          onChange={(v) => updateS45Field('sinRatDen', v)}
                          isActive={activeS45Field === 'sinRatDen'}
                          status={s45Status.sinRatDen}
                        />
                      </div>

                      <span className="text-slate-400">=</span>

                      <div className="inline-flex flex-col items-center leading-none gap-1 bg-[#00f0ff]/5 p-1 border border-[#00f0ff]/30">
                        <RadicalInput
                          inputRef={(el) => { s45InputRefs.current.sinFinalNum = el; }}
                          value={s45Answers.sinFinalNum}
                          onFocus={() => setActiveS45Field('sinFinalNum')}
                          onChange={(v) => updateS45Field('sinFinalNum', v)}
                          isActive={activeS45Field === 'sinFinalNum'}
                          status={s45Status.sinFinalNum}
                        />
                        <span className="w-full border-t-[1.6px] border-[#00f0ff]"></span>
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
                    <div className="bg-[#120818] border-l-4 border-[#ff2a6d] border-y border-r border-[#ff2a6d]/25 px-3 py-2.5 flex flex-wrap items-center gap-2 md:gap-2.5 font-mono text-xs md:text-sm">
                      <span className="font-orbitron font-bold text-[#ff2a6d] tracking-wide mr-1">cos(45°) =</span>
                      <MathFraction top="Samping" bottom="Miring" lineClassName="border-[#ff2a6d]" />
                      <span className="text-slate-400">=</span>

                      <div className="inline-flex flex-col items-center leading-none">
                        <span className="border-b-[1.6px] border-[#ff2a6d] px-2.5 pb-1 text-white">1</span>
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

                      <span className="text-slate-400">=</span>

                      <div className="inline-flex flex-col items-center leading-none">
                        <span className="border-b-[1.6px] border-[#ff2a6d] px-2.5 pb-1 text-white">1</span>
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

                      <span className="text-[#fcee0a] font-bold">×</span>

                      <div className="inline-flex flex-col items-center leading-none gap-1">
                        <RadicalInput
                          inputRef={(el) => { s45InputRefs.current.cosRatNum = el; }}
                          value={s45Answers.cosRatNum}
                          onFocus={() => setActiveS45Field('cosRatNum')}
                          onChange={(v) => updateS45Field('cosRatNum', v)}
                          isActive={activeS45Field === 'cosRatNum'}
                          status={s45Status.cosRatNum}
                        />
                        <span className="w-full border-t-[1.6px] border-[#ff2a6d]"></span>
                        <RadicalInput
                          inputRef={(el) => { s45InputRefs.current.cosRatDen = el; }}
                          value={s45Answers.cosRatDen}
                          onFocus={() => setActiveS45Field('cosRatDen')}
                          onChange={(v) => updateS45Field('cosRatDen', v)}
                          isActive={activeS45Field === 'cosRatDen'}
                          status={s45Status.cosRatDen}
                        />
                      </div>

                      <span className="text-slate-400">=</span>

                      <div className="inline-flex flex-col items-center leading-none gap-1 bg-[#ff2a6d]/5 p-1 border border-[#ff2a6d]/30">
                        <RadicalInput
                          inputRef={(el) => { s45InputRefs.current.cosFinalNum = el; }}
                          value={s45Answers.cosFinalNum}
                          onFocus={() => setActiveS45Field('cosFinalNum')}
                          onChange={(v) => updateS45Field('cosFinalNum', v)}
                          isActive={activeS45Field === 'cosFinalNum'}
                          status={s45Status.cosFinalNum}
                        />
                        <span className="w-full border-t-[1.6px] border-[#ff2a6d]"></span>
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

                {/* BARIS KONTROL CYBERDECK */}
                <div className={`shrink-0 flex flex-wrap items-center justify-between gap-2 border px-4 py-2 transition-colors ${
                  s45Feedback ? 'border-[#ff2a6d] cyber-hazard-stripe' : 'border-[#00f0ff]/35 bg-[#071120]'
                }`}>
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[10px] tracking-widest text-slate-400">CYBER-KEY:</span>
                    <button
                      type="button"
                      onClick={toggleRootS45}
                      className="cyber-btn-anim cyber-btn-cut bg-[#00f0ff]/15 hover:bg-[#00f0ff] text-[#00f0ff] hover:text-[#03060c] font-mono font-bold text-xs md:text-sm px-3.5 py-1 border border-[#00f0ff] cursor-pointer shadow-[0_0_10px_rgba(0,240,255,0.25)] inline-flex items-center gap-1"
                    >
                      <span>[</span>
                      <MathSqrt>n</MathSqrt>
                      <span>]</span>
                    </button>
                    {s45Feedback && (
                      <span className="font-mono text-xs font-bold text-[#ff8aa8] tracking-wide">
                        ⚠ {s45Feedback}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleS45Submit}
                    className="cyber-btn-anim cyber-btn-cut bg-[#fcee0a] hover:bg-white text-[#03060c] font-orbitron text-xs md:text-sm px-6 py-2 font-black tracking-widest cursor-pointer shadow-[0_0_20px_rgba(252,238,10,0.45)]"
                  >
                    VERIFIKASI DATA //
                  </button>
                </div>
              </div>
            )}

            {/* ================================================================= */}
            {/* HOLOGRAM 2A (FILE 20.JPG): SEGITIGA SAMA SISI DIBAGI DUA          */}
            {/* ================================================================= */}
            {currentScene.materiType === 'segitiga3060_split' && (
              <div className="w-full h-full flex flex-col justify-between gap-2.5 min-h-0">
                <div className="flex items-center justify-between shrink-0 bg-[#081324] border-l-4 border-[#00f0ff] px-3.5 py-1.5">
                  <div>
                    <h2 className="font-orbitron text-sm md:text-base text-white font-bold tracking-wider flex items-center gap-2">
                      <Crosshair className="w-4 h-4 text-[#00f0ff]" />
                      REKONSTRUKSI SEGITIGA SAMA SISI (30°–60°–90°) — TAHAP 01
                    </h2>
                    <p className="font-mono text-[10px] md:text-xs text-slate-300">
                      Segitiga sama sisi bersisi <span className="text-[#fcee0a] font-bold">2</span> dibagi dua tepat di tengah menjadi dua segitiga siku-siku.
                    </p>
                  </div>
                  <span className="font-mono text-[10px] text-[#00f0ff] border border-[#00f0ff]/40 bg-[#00f0ff]/10 px-2.5 py-1 hidden sm:inline">
                    FIG.02A // BISECT
                  </span>
                </div>

                {/* Diagram persis seperti file 20.jpg */}
                <div className="flex-1 grid grid-cols-1 md:grid-cols-11 gap-3 items-center bg-[#040a14] border border-[#00f0ff]/35 p-4 cyber-panel-cut shadow-[inset_0_0_30px_rgba(0,240,255,0.08)] min-h-0">
                  {/* Kiri: Segitiga sama sisi utuh (2, 2, 2) */}
                  <div className="md:col-span-4 flex flex-col items-center justify-center">
                    <svg viewBox="0 0 150 130" className="w-44 h-36 md:w-52 md:h-44 drop-shadow-[0_0_14px_rgba(0,240,255,0.45)]">
                      <polygon points="75,16 20,108 130,108" fill="rgba(56,189,248,0.28)" stroke="#00f0ff" strokeWidth="2.2" />
                      <text x="35" y="64" fill="#E5F5FF" fontSize="13" fontFamily="monospace" fontWeight="bold">2</text>
                      <text x="107" y="64" fill="#E5F5FF" fontSize="13" fontFamily="monospace" fontWeight="bold">2</text>
                      <text x="71" y="123" fill="#E5F5FF" fontSize="13" fontFamily="monospace" fontWeight="bold">2</text>
                    </svg>
                  </div>

                  {/* Tengah: "Bagi dua segitiga tersebut ->" */}
                  <div className="md:col-span-3 flex flex-col items-center justify-center text-center gap-1.5">
                    <p className="font-rajdhani font-bold text-sm md:text-base text-slate-100 leading-tight">
                      Bagi dua segitiga tersebut
                    </p>
                    <div className="flex items-center gap-1 text-[#fcee0a]">
                      <span className="h-[2px] w-14 md:w-20 bg-[#fcee0a] shadow-[0_0_8px_#fcee0a]"></span>
                      <ChevronRight className="w-5 h-5 -ml-2" />
                    </div>
                  </div>

                  {/* Kanan: Segitiga sama sisi terbagi dua (2, 2, dan alas 1 | 1) */}
                  <div className="md:col-span-4 flex flex-col items-center justify-center">
                    <svg viewBox="0 0 150 130" className="w-44 h-36 md:w-52 md:h-44 drop-shadow-[0_0_14px_rgba(0,240,255,0.45)]">
                      <polygon points="75,16 20,108 130,108" fill="rgba(56,189,248,0.28)" stroke="#00f0ff" strokeWidth="2.2" />
                      {/* Garis tinggi pembagi di tengah */}
                      <line x1="75" y1="16" x2="75" y2="108" stroke="#ff2a6d" strokeWidth="2.2" />
                      {/* Simbol siku-siku di kaki garis tinggi */}
                      <rect x="75" y="99" width="9" height="9" fill="none" stroke="#00f0ff" strokeWidth="1.2" />
                      <text x="35" y="64" fill="#E5F5FF" fontSize="13" fontFamily="monospace" fontWeight="bold">2</text>
                      <text x="107" y="64" fill="#E5F5FF" fontSize="13" fontFamily="monospace" fontWeight="bold">2</text>
                      <text x="45" y="123" fill="#E5F5FF" fontSize="13" fontFamily="monospace" fontWeight="bold">1</text>
                      <text x="99" y="123" fill="#E5F5FF" fontSize="13" fontFamily="monospace" fontWeight="bold">1</text>
                    </svg>
                  </div>
                </div>

                {/* Pertanyaan bawah persis seperti file 20.jpg + Cyber-Key */}
                <div className={`shrink-0 flex flex-wrap items-center justify-between gap-3 border px-4 py-2.5 transition-colors ${
                  splitFeedback ? 'border-[#ff2a6d] cyber-hazard-stripe' : 'border-[#00f0ff]/35 bg-[#071120]'
                }`}>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={toggleRootSplit}
                      className="cyber-btn-anim cyber-btn-cut bg-[#00f0ff]/15 hover:bg-[#00f0ff] text-[#00f0ff] hover:text-[#03060c] font-mono font-bold text-xs md:text-sm px-3 py-1 border border-[#00f0ff] cursor-pointer inline-flex items-center gap-1"
                    >
                      <span>[</span>
                      <MathSqrt>n</MathSqrt>
                      <span>]</span>
                    </button>
                    <span className="font-rajdhani font-semibold text-sm md:text-base text-slate-100">
                      Menggunakan Teorema Pythagoras, maka panjang sisi tegaknya adalah
                    </span>
                    <RadicalInput
                      inputRef={(el) => { splitInputRef.current = el; }}
                      value={splitInput}
                      onChange={(v) => {
                        setSplitInput(v);
                        if (splitStatus) setSplitStatus(undefined);
                        if (splitFeedback) setSplitFeedback(null);
                      }}
                      isActive={true}
                      status={splitStatus}
                      placeholder="..."
                      widthClass="w-16"
                    />
                    <span className="font-rajdhani font-bold text-base text-white">?</span>
                    {splitFeedback && (
                      <span className="font-mono text-xs font-bold text-[#ff8aa8]">⚠ {splitFeedback}</span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleSplitSubmit}
                    className="cyber-btn-anim cyber-btn-cut bg-[#fcee0a] hover:bg-white text-[#03060c] font-orbitron text-xs md:text-sm px-6 py-2 font-black tracking-widest cursor-pointer shadow-[0_0_20px_rgba(252,238,10,0.45)]"
                  >
                    VERIFIKASI DATA //
                  </button>
                </div>
              </div>
            )}

            {/* ================================================================= */}
            {/* HOLOGRAM 2B (FILE 21.JPG): NILAI sin(60°), cos(30°), cos(60°)     */}
            {/* ================================================================= */}
            {currentScene.materiType === 'segitiga3060_values' && (
              <div className="w-full h-full flex flex-col justify-between gap-2 min-h-0">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 shrink-0 bg-[#081324] border-l-4 border-[#fcee0a] px-3.5 py-1.5">
                  <div>
                    <h2 className="font-orbitron text-sm md:text-base text-white font-bold tracking-wider flex items-center gap-2">
                      <Crosshair className="w-4 h-4 text-[#fcee0a]" />
                      DEKRIPSI PERBANDINGAN SUDUT 30° DAN 60° — TAHAP 02
                    </h2>
                    <p className="font-mono text-[10px] md:text-xs text-slate-300">
                      Isi panjang sisi tegak <span className="text-[#fcee0a] font-bold">(?)</span> lalu lengkapi bentuk pecahan <span className="text-[#00f0ff] font-bold">sin(60°)</span>, <span className="text-[#05ffa1] font-bold">cos(30°)</span>, dan <span className="text-[#ff2a6d] font-bold">cos(60°)</span>.
                    </p>
                  </div>
                  <div className="font-mono text-[10px] text-[#fcee0a] bg-[#fcee0a]/10 border border-[#fcee0a]/40 px-2.5 py-1 shrink-0 self-start sm:self-center">
                    TARGET AKTIF: <strong className="uppercase">{activeS3060Field}</strong>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch flex-1 min-h-0">
                  {/* KIRI: SEGITIGA SIKU-SIKU 30°-60°-90° SESUAI FILE 21.JPG */}
                  <div className="lg:col-span-4 flex flex-col items-center justify-between bg-[#040a14] border border-[#00f0ff]/35 p-3 relative cyber-panel-cut shadow-[inset_0_0_30px_rgba(0,240,255,0.08)]">
                    <span className="absolute top-2 left-2.5 font-mono text-[9px] text-[#00f0ff]/70">FIG.02B // 30-60-90</span>
                    <span className="absolute top-2 right-2.5 font-mono text-[9px] text-[#ff2a6d]">ΔRST</span>

                    <div className="relative flex-1 flex items-center justify-center w-full min-h-0">
                      <svg viewBox="0 0 120 124" className="w-36 h-36 md:w-44 md:h-44 drop-shadow-[0_0_14px_rgba(0,240,255,0.5)]">
                        <defs>
                          <linearGradient id="cyberTriFill3060" x1="0" y1="1" x2="1" y2="0">
                            <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.28" />
                            <stop offset="100%" stopColor="#05ffa1" stopOpacity="0.16" />
                          </linearGradient>
                        </defs>
                        {/* Segitiga siku-siku: alas bawah 1, sisi miring kiri 2, sisi tegak kanan ? */}
                        <polygon points="16,104 86,104 86,14" fill="url(#cyberTriFill3060)" stroke="#00f0ff" strokeWidth="2.2" />
                        {/* Kotak siku-siku di kanan bawah */}
                        <rect x="75" y="93" width="11" height="11" fill="none" stroke="#00f0ff" strokeWidth="1.4" />
                        {/* Busur juring sudut 60° (kiri bawah) dengan angka 60° di DALAM busur */}
                        <path d="M 44 104 A 28 28 0 0 0 33.2 81.9" fill="rgba(252,238,10,0.14)" stroke="#fcee0a" strokeWidth="1.5" />
                        <text x="24" y="99" fill="#fcee0a" fontSize="7.2" fontFamily="monospace" fontWeight="bold">60°</text>
                        {/* Busur juring sudut 30° (kanan atas) dengan angka 30° di DALAM busur */}
                        <path d="M 67.6 37.7 A 30 30 0 0 0 86 44" fill="rgba(5,255,161,0.14)" stroke="#05ffa1" strokeWidth="1.5" />
                        <text x="72" y="36" fill="#05ffa1" fontSize="7.2" fontFamily="monospace" fontWeight="bold">30°</text>
                        {/* Label sisi: miring = 2, alas = 1, tegak = ? */}
                        <text x="41" y="55" fill="#E5F5FF" fontSize="11" fontFamily="monospace" fontWeight="bold">2</text>
                        <text x="49" y="117" fill="#E5F5FF" fontSize="11" fontFamily="monospace" fontWeight="bold">1</text>
                        <text x="94" y="64" fill="#fcee0a" fontSize="13" fontFamily="monospace" fontWeight="bold">?</text>
                      </svg>
                    </div>

                    <div className="w-full flex items-center justify-between gap-2 bg-[#081526] border border-[#fcee0a]/50 px-3 py-1.5 cyber-btn-cut">
                      <span className="font-mono text-[11px] text-[#fcee0a] font-bold tracking-wider">SISI TEGAK (?) =</span>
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

                  {/* KANAN: 4 PERSAMAAN SESUAI FILE 21.JPG */}
                  <div className="lg:col-span-8 flex flex-col justify-center gap-2 bg-[#040a14] border border-[#00f0ff]/35 p-3 md:p-3.5 relative cyber-panel-cut">
                    {/* Baris 1: sin(30°) = Depan / Miring = 1 / 2 (Contoh sudah terisi seperti file 21.jpg) */}
                    <div className="bg-[#071324]/70 border-l-4 border-slate-500 px-3 py-1.5 flex items-center gap-2.5 font-mono text-xs md:text-sm text-slate-200">
                      <span className="font-orbitron font-bold text-slate-300 w-24">sin(30°) =</span>
                      <MathFraction top="Depan" bottom="Miring" lineClassName="border-slate-400" />
                      <span>=</span>
                      <MathFraction top="1" bottom="2" lineClassName="border-slate-400" />
                      <span className="ml-auto text-[10px] text-slate-400 hidden sm:inline">// CONTOH</span>
                    </div>

                    {/* Baris 2: sin(60°) = Depan / Miring = [√3] / 2 = [1] / [2] [√3] */}
                    <div className="bg-[#071324] border-l-4 border-[#00f0ff] px-3 py-1.5 flex flex-wrap items-center gap-2 font-mono text-xs md:text-sm">
                      <span className="font-orbitron font-bold text-[#00f0ff] w-24">sin(60°) =</span>
                      <MathFraction top="Depan" bottom="Miring" lineClassName="border-[#00f0ff]" />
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
                        <span className="w-full border-t-[1.6px] border-[#00f0ff] mt-1"></span>
                        <span className="pt-1 text-white">2</span>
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
                          <span className="w-full border-t-[1.6px] border-[#00f0ff]"></span>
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

                    {/* Baris 3: cos(30°) = Samping / Miring = [√3] / [2] = [1] / [2] [√3] */}
                    <div className="bg-[#061816] border-l-4 border-[#05ffa1] px-3 py-1.5 flex flex-wrap items-center gap-2 font-mono text-xs md:text-sm">
                      <span className="font-orbitron font-bold text-[#05ffa1] w-24">cos(30°) =</span>
                      <MathFraction top="Samping" bottom="Miring" lineClassName="border-[#05ffa1]" />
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
                        <span className="w-full border-t-[1.6px] border-[#05ffa1]"></span>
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
                          <span className="w-full border-t-[1.6px] border-[#05ffa1]"></span>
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

                    {/* Baris 4: cos(60°) = Samping / Miring = [1] / [2] */}
                    <div className="bg-[#120818] border-l-4 border-[#ff2a6d] px-3 py-1.5 flex flex-wrap items-center gap-2 font-mono text-xs md:text-sm">
                      <span className="font-orbitron font-bold text-[#ff2a6d] w-24">cos(60°) =</span>
                      <MathFraction top="Samping" bottom="Miring" lineClassName="border-[#ff2a6d]" />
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
                        <span className="w-full border-t-[1.6px] border-[#ff2a6d]"></span>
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

                {/* BARIS KONTROL CYBERDECK */}
                <div className={`shrink-0 flex flex-wrap items-center justify-between gap-2 border px-4 py-2 transition-colors ${
                  s3060Feedback ? 'border-[#ff2a6d] cyber-hazard-stripe' : 'border-[#00f0ff]/35 bg-[#071120]'
                }`}>
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[10px] tracking-widest text-slate-400">CYBER-KEY:</span>
                    <button
                      type="button"
                      onClick={toggleRootS3060}
                      className="cyber-btn-anim cyber-btn-cut bg-[#00f0ff]/15 hover:bg-[#00f0ff] text-[#00f0ff] hover:text-[#03060c] font-mono font-bold text-xs md:text-sm px-3.5 py-1 border border-[#00f0ff] cursor-pointer shadow-[0_0_10px_rgba(0,240,255,0.25)] inline-flex items-center gap-1"
                    >
                      <span>[</span>
                      <MathSqrt>n</MathSqrt>
                      <span>]</span>
                    </button>
                    {s3060Feedback && (
                      <span className="font-mono text-xs font-bold text-[#ff8aa8] tracking-wide">
                        ⚠ {s3060Feedback}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleS3060Submit}
                    className="cyber-btn-anim cyber-btn-cut bg-[#fcee0a] hover:bg-white text-[#03060c] font-orbitron text-xs md:text-sm px-6 py-2 font-black tracking-widest cursor-pointer shadow-[0_0_20px_rgba(252,238,10,0.45)]"
                  >
                    VERIFIKASI DATA //
                  </button>
                </div>
              </div>
            )}

            {/* ================================================================= */}
            {/* HOLOGRAM 3, 4, 5: TABEL, RUMUS CEPAT, KUADRAN (DENGAN MathSqrt)   */}
            {/* ================================================================= */}
            {['tabel', 'cheatcode', 'kuadran'].includes(currentScene.materiType as string) && (
              <div className="w-full flex flex-col items-center">
                <p className="font-mono text-[10px] tracking-[0.28em] text-[#fcee0a] mb-0.5">DATABASE TRIGONOMETRI AEGIS</p>
                <h2 className="font-orbitron text-lg md:text-2xl text-[#00f0ff] font-bold mb-3 pb-2 border-b border-[#00f0ff]/30 text-center tracking-wider">
                  {currentScene.materiType === 'tabel' && 'TABEL SUDUT ISTIMEWA'}
                  {currentScene.materiType === 'cheatcode' && 'ALGORITMA POLA SINUS & KOSINUS'}
                  {currentScene.materiType === 'kuadran' && 'MATRIKS TANDA KUADRAN KOORDINAT'}
                </h2>
                
                {currentScene.materiType === 'tabel' && (
                  <div className="w-full max-w-3xl">
                    <div className="overflow-x-auto border border-[#00f0ff]/50 bg-[#040a14] cyber-panel-cut shadow-[0_0_24px_rgba(0,240,255,0.16)]">
                    <table className="w-full min-w-[540px] border-collapse text-sm md:text-lg">
                      <thead>
                        <tr className="bg-[#08192e] text-[#00f0ff] font-orbitron">
                          <th className="border-b border-r border-[#00f0ff]/30 p-2.5">θ</th>
                          <th className="border-b border-r border-[#00f0ff]/30 p-2.5">0°</th>
                          <th className="border-b border-r border-[#00f0ff]/30 p-2.5">30°</th>
                          <th className="border-b border-r border-[#00f0ff]/30 p-2.5">45°</th>
                          <th className="border-b border-r border-[#00f0ff]/30 p-2.5">60°</th>
                          <th className="border-b border-[#00f0ff]/30 p-2.5">90°</th>
                        </tr>
                      </thead>
                      <tbody className="text-center font-mono text-cyan-50">
                        <tr className="bg-[#00f0ff]/5 hover:bg-[#00f0ff]/15 transition-colors">
                          <td className="border-b border-r border-[#00f0ff]/25 p-2.5 font-bold text-[#05ffa1] font-sans">sin θ</td>
                          <td className="border-b border-r border-[#00f0ff]/25 p-2.5">0</td>
                          <td className="border-b border-r border-[#00f0ff]/25 p-2.5"><MathFraction top="1" bottom="2" lineClassName="border-[#05ffa1]" /></td>
                          <td className="border-b border-r border-[#00f0ff]/25 p-2.5"><MathFraction top={<MathSqrt>2</MathSqrt>} bottom="2" lineClassName="border-[#05ffa1]" /></td>
                          <td className="border-b border-r border-[#00f0ff]/25 p-2.5"><MathFraction top={<MathSqrt>3</MathSqrt>} bottom="2" lineClassName="border-[#05ffa1]" /></td>
                          <td className="border-b border-[#00f0ff]/25 p-2.5">1</td>
                        </tr>
                        <tr className="hover:bg-[#ff2a6d]/10 transition-colors">
                          <td className="border-r border-[#00f0ff]/25 p-2.5 font-bold text-[#ff2a6d] font-sans">cos θ</td>
                          <td className="border-r border-[#00f0ff]/25 p-2.5">1</td>
                          <td className="border-r border-[#00f0ff]/25 p-2.5"><MathFraction top={<MathSqrt>3</MathSqrt>} bottom="2" lineClassName="border-[#ff2a6d]" /></td>
                          <td className="border-r border-[#00f0ff]/25 p-2.5"><MathFraction top={<MathSqrt>2</MathSqrt>} bottom="2" lineClassName="border-[#ff2a6d]" /></td>
                          <td className="border-r border-[#00f0ff]/25 p-2.5"><MathFraction top="1" bottom="2" lineClassName="border-[#ff2a6d]" /></td>
                          <td className="p-2.5">0</td>
                        </tr>
                      </tbody>
                    </table>
                    </div>
                  </div>
                )}

                {currentScene.materiType === 'cheatcode' && (
                   <div className="w-full max-w-2xl p-5 bg-[#040a14] border border-[#ff2a6d]/50 cyber-panel-cut text-center shadow-[0_0_28px_rgba(255,42,109,0.2)] relative overflow-hidden">
                     <h3 className="relative font-orbitron text-xl md:text-2xl text-[#fcee0a] mb-3 flex items-center justify-center gap-3">
                       RUMUS CEPAT: <MathFraction top={<MathSqrt>n</MathSqrt>} bottom="2" lineClassName="border-[#fcee0a]" />
                     </h3>
                     <p className="relative font-mono text-xs md:text-sm text-slate-300 mb-3">Untuk θ = 0°, 30°, 45°, 60°, 90°, substitusi indeks n secara berurutan:</p>
                     <div className="relative grid sm:grid-cols-2 gap-3 text-sm">
                       <div className="border-l-4 border-[#05ffa1] bg-[#071324] p-3">
                         <p className="font-bold text-[#05ffa1] mb-1">sin θ</p>
                         <p className="font-mono text-white">n = 0, 1, 2, 3, 4</p>
                       </div>
                       <div className="border-l-4 border-[#ff2a6d] bg-[#120818] p-3">
                         <p className="font-bold text-[#ff2a6d] mb-1">cos θ</p>
                         <p className="font-mono text-white">n = 4, 3, 2, 1, 0</p>
                       </div>
                     </div>
                   </div>
                )}

                {currentScene.materiType === 'kuadran' && (
                  <div className="w-full max-w-2xl flex flex-col items-center">
                    <div className="relative w-full h-56 md:h-60 border border-[#00f0ff]/45 overflow-hidden bg-[#02060d] cyber-panel-cut shadow-[0_0_24px_rgba(0,240,255,0.14)]">
                      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.07)_1px,transparent_1px)] bg-[size:28px_28px]"></div>
                      <div className="absolute top-0 bottom-0 left-1/2 w-px bg-[#00f0ff] shadow-[0_0_10px_#00f0ff]"></div>
                      <div className="absolute left-0 right-0 top-1/2 h-px bg-[#00f0ff] shadow-[0_0_10px_#00f0ff]"></div>
                      <span className="absolute top-1 left-1/2 -translate-x-1/2 text-[10px] font-mono text-[#00f0ff]">y</span>
                      <span className="absolute right-1 top-1/2 -translate-y-1/2 text-[10px] font-mono text-[#00f0ff]">x</span>
                      <div className="absolute top-2.5 right-2.5 text-right w-[46%] border-r-2 border-[#05ffa1] bg-[#05ffa1]/10 p-2 backdrop-blur-sm"><span className="text-[#05ffa1] font-bold text-[10px] md:text-xs">KUADRAN I · 0° &lt; θ &lt; 90°</span><br/><span className="text-[9px] md:text-[10px] text-slate-200">sin, cos, tan positif<br/>θ = α</span></div>
                      <div className="absolute top-2.5 left-2.5 text-left w-[46%] border-l-2 border-[#00f0ff] bg-[#00f0ff]/10 p-2 backdrop-blur-sm"><span className="text-[#00f0ff] font-bold text-[10px] md:text-xs">KUADRAN II · 90° &lt; θ &lt; 180°</span><br/><span className="text-[9px] md:text-[10px] text-slate-200">sin positif; cos dan tan negatif<br/>θ = 180° − α</span></div>
                      <div className="absolute bottom-2.5 left-2.5 text-left w-[46%] border-l-2 border-[#fcee0a] bg-[#fcee0a]/10 p-2 backdrop-blur-sm"><span className="text-[#fcee0a] font-bold text-[10px] md:text-xs">KUADRAN III · 180° &lt; θ &lt; 270°</span><br/><span className="text-[9px] md:text-[10px] text-slate-200">tan positif; sin dan cos negatif<br/>θ = 180° + α</span></div>
                      <div className="absolute bottom-2.5 right-2.5 text-right w-[46%] border-r-2 border-[#ff2a6d] bg-[#ff2a6d]/10 p-2 backdrop-blur-sm"><span className="text-[#ff2a6d] font-bold text-[10px] md:text-xs">KUADRAN IV · 270° &lt; θ &lt; 360°</span><br/><span className="text-[9px] md:text-[10px] text-slate-200">cos positif; sin dan tan negatif<br/>θ = 360° − α</span></div>
                    </div>
                    <p className="text-xs text-slate-300 mt-2 text-center">α adalah sudut acuan, dengan 0° &lt; α &lt; 90°. Sudut yang terletak tepat pada sumbu koordinat bukan bagian dari kuadran.</p>
                  </div>
                )}

                <button onClick={advanceStory} className="cyber-btn-anim cyber-btn-cut mt-4 px-8 py-2.5 bg-[#00f0ff] hover:bg-white text-[#03060c] font-orbitron font-black tracking-widest shadow-[0_0_20px_rgba(0,240,255,0.45)] flex items-center gap-2 cursor-pointer">
                  LANJUTKAN // <ChevronRight className="w-5 h-5"/>
                </button>
              </div>
            )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // TAMPILAN SIMULASI RADAR (DENGAN GETARAN, TANDA SALAH, & ANIMASI TOMBOL)
  // ==========================================================================
  if (currentScene.type === 'simulation') {
    const rad = (angle * Math.PI) / 180;
    const tipX = 50 + 44 * Math.cos(rad);
    const tipY = 50 - 44 * Math.sin(rad);

    return (
      <div className="w-screen h-screen bg-[#03060c] text-[#E5F5FF] flex flex-col relative overflow-hidden select-none font-sans">
        <CyberGlobalStyles />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"></div>
        
        <header className="relative z-10 shrink-0 px-4 py-3 md:px-7 border-b border-[#00f0ff]/35 bg-[#060d18]/95 backdrop-blur-xl flex justify-between items-center shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 border flex items-center justify-center transition-colors cyber-btn-cut ${
              scanStatusAlert
                ? 'border-[#ff2a6d] bg-[#ff2a6d]/15 shadow-[0_0_16px_rgba(255,42,109,0.4)]'
                : 'border-[#05ffa1]/60 bg-[#05ffa1]/10 shadow-[0_0_16px_rgba(5,255,161,0.2)]'
            }`}>
              <Activity className={scanStatusAlert ? 'text-[#ff2a6d] w-5 h-5' : 'text-[#05ffa1] w-5 h-5'} />
            </div>
            <div>
              <h1 className="font-orbitron font-bold text-xs md:text-base text-[#05ffa1] tracking-widest uppercase">PEMANTAU SINYAL RADAR TRIGOVERSE</h1>
              <p className="text-[10px] text-[#00f0ff] font-mono uppercase">STATUS MISI: {isSimulationComplete ? 'SELESAI' : 'SEDANG BERLANGSUNG'}</p>
            </div>
          </div>
          <div className="flex items-center gap-2" aria-label="Kemajuan sasaran radar">
            <span className="font-mono text-[10px] text-slate-400 hidden sm:inline">RANJAU TERDETEKSI:</span>
            {radarTargets.map((t, i) => (
              <div key={i} title={`Sasaran ${t.name}: ${t.found ? 'ditemukan' : 'belum ditemukan'}`} className={`w-3.5 h-3.5 rounded-full border ${t.found ? 'border-[#05ffa1] bg-[#05ffa1] shadow-[0_0_12px_#05ffa1]' : 'border-slate-600 bg-slate-800'}`}></div>
            ))}
          </div>
        </header>

        <main
          key={scanShakeKey}
          className={`relative z-10 flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 p-3 md:p-5 items-stretch min-h-0 overflow-hidden ${scanShakeKey > 0 && scanStatusAlert ? 'trigoverse-shake' : ''}`}
        >
          {/* PANEL RADAR SUDUT */}
          <section className={`bg-[#060f1d]/95 p-4 flex flex-col justify-between items-center border transition-colors relative overflow-hidden cyber-panel-cut ${
            scanStatusAlert
              ? 'border-[#ff2a6d] shadow-[0_0_28px_rgba(255,42,109,0.3)]'
              : 'border-[#00f0ff]/35 shadow-[0_0_28px_rgba(0,240,255,0.12)]'
          }`}>
            <div className="w-full flex items-center justify-between">
              <h2 className="font-orbitron text-[10px] md:text-xs text-[#00f0ff] tracking-[0.2em]">PENGATUR SUDUT</h2>
              <span className="font-mono text-[10px] text-slate-200 bg-[#030811] px-2.5 py-0.5 border border-[#00f0ff]/35">
                {mode.toLowerCase()}({angle}°) = <MathText text={formatTrigValue(mode, angle)} />
              </span>
            </div>

            {scanStatusAlert && (
              <div className="mt-1.5 px-3 py-1 bg-[#ff2a6d]/20 border border-[#ff2a6d] text-[#ff9bb6] font-mono text-[10px] tracking-wider flex items-center gap-1.5 animate-pulse cyber-btn-cut">
                <span>✕</span>
                <span>SINYAL TIDAK COCOK</span>
              </div>
            )}
            
            <div className={`relative w-48 h-48 md:w-56 md:h-56 rounded-full border-2 flex items-center justify-center my-auto transition-colors bg-[#030913]/85 ${
              scanStatusAlert
                ? 'border-[#ff2a6d] shadow-[0_0_34px_rgba(255,42,109,0.38)]'
                : 'border-[#05ffa1]/55 shadow-[0_0_34px_rgba(5,255,161,0.18)]'
            }`}>
              <div className={`absolute inset-0 rounded-full border border-dashed animate-[spin_10s_linear_infinite] ${scanStatusAlert ? 'border-[#ff2a6d]/60' : 'border-[#05ffa1]/30'}`}></div>
              <div className="absolute w-36 h-36 md:w-44 md:h-44 rounded-full border border-[#05ffa1]/20" />
              <div className="absolute w-24 h-24 md:w-28 md:h-28 rounded-full border border-[#05ffa1]/20" />
              
              <span className="absolute right-1.5 top-1/2 -translate-y-1/2 font-mono text-[9px] text-cyan-200/80">0°</span>
              <span className="absolute top-1 left-1/2 -translate-x-1/2 font-mono text-[9px] text-cyan-200/80">90°</span>
              <span className="absolute left-1.5 top-1/2 -translate-y-1/2 font-mono text-[9px] text-cyan-200/80">180°</span>
              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 font-mono text-[9px] text-cyan-200/80">270°</span>

              <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none">
                <line x1="6" y1="50" x2="94" y2="50" stroke="rgba(0,240,255,0.25)" strokeWidth="0.6" />
                <line x1="50" y1="6" x2="50" y2="94" stroke="rgba(0,240,255,0.25)" strokeWidth="0.6" />
                <line
                  x1={tipX}
                  y1="50"
                  x2={tipX}
                  y2={tipY}
                  stroke={scanStatusAlert ? '#ff2a6d' : mode === 'SIN' ? '#05ffa1' : 'rgba(5,255,161,0.2)'}
                  strokeWidth={mode === 'SIN' ? '2.2' : '0.8'}
                  strokeDasharray={mode === 'SIN' ? undefined : '2,2'}
                />
                <line
                  x1="50"
                  y1={tipY}
                  x2={tipX}
                  y2={tipY}
                  stroke={scanStatusAlert ? '#ff2a6d' : mode === 'COS' ? '#00f0ff' : 'rgba(0,240,255,0.2)'}
                  strokeWidth={mode === 'COS' ? '2.2' : '0.8'}
                  strokeDasharray={mode === 'COS' ? undefined : '2,2'}
                />
                <line
                  x1="50"
                  y1="50"
                  x2={tipX}
                  y2={tipY}
                  stroke={scanStatusAlert ? '#ff2a6d' : mode === 'SIN' ? '#05ffa1' : '#00f0ff'}
                  strokeWidth="1.8"
                />
                <circle
                  cx={tipX}
                  cy={tipY}
                  r="3.2"
                  fill={scanStatusAlert ? '#ff2a6d' : mode === 'SIN' ? '#05ffa1' : '#00f0ff'}
                />
              </svg>
              
              <div className={`relative z-20 w-14 h-14 flex items-center justify-center bg-[#061121] rounded-full border shadow-[0_0_15px_#03060c] ${
                scanStatusAlert ? 'border-[#ff2a6d]' : 'border-[#00f0ff]/50'
              }`}>
                <div className={`text-base md:text-lg font-bold font-orbitron ${scanStatusAlert ? 'text-[#ff8aa8]' : 'text-[#E5F5FF]'}`}>{angle}°</div>
              </div>
            </div>

            <div className="w-full space-y-2.5">
              <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                <span>0°</span><span className="text-[#00f0ff] tracking-widest">GESER BESAR SUDUT θ</span><span>360°</span>
              </div>
              <input 
                type="range" min="0" max="360" step="1" 
                value={angle} 
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setAngle(Number(e.target.value));
                  if (scanStatusAlert) setScanStatusAlert(false);
                }} 
                className="w-full accent-[#00f0ff] cursor-pointer" 
                disabled={isSimulationComplete} 
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMode('SIN');
                    setScanStatusAlert(false);
                    setScanStatusMsg('Mode grafik sin(θ) aktif. Sesuaikan sudut θ lalu pindai sinyal.');
                  }}
                  className={`cyber-btn-anim cyber-btn-cut flex-1 py-2 font-orbitron text-xs md:text-sm font-bold border cursor-pointer ${
                    mode === 'SIN'
                      ? 'bg-[#05ffa1]/20 border-[#05ffa1] text-[#05ffa1] shadow-[0_0_15px_rgba(5,255,161,0.35)]'
                      : 'bg-[#030913] border-slate-700 text-slate-400 hover:border-[#05ffa1]/50 hover:text-slate-200'
                  }`}
                >
                  sin(θ)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('COS');
                    setScanStatusAlert(false);
                    setScanStatusMsg('Mode grafik cos(θ) aktif. Sesuaikan sudut θ lalu pindai sinyal.');
                  }}
                  className={`cyber-btn-anim cyber-btn-cut flex-1 py-2 font-orbitron text-xs md:text-sm font-bold border cursor-pointer ${
                    mode === 'COS'
                      ? 'bg-[#00f0ff]/20 border-[#00f0ff] text-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.35)]'
                      : 'bg-[#030913] border-slate-700 text-slate-400 hover:border-[#00f0ff]/50 hover:text-slate-200'
                  }`}
                >
                  cos(θ)
                </button>
              </div>
            </div>
          </section>

          {/* PANEL GRAFIK SINYAL */}
          <section className={`bg-[#060f1d]/95 border flex flex-col p-4 transition-colors relative overflow-hidden min-h-0 cyber-panel-cut ${
            scanStatusAlert
              ? 'border-[#ff2a6d] shadow-[0_0_28px_rgba(255,42,109,0.3)]'
              : 'border-[#00f0ff]/35 shadow-[0_0_28px_rgba(0,240,255,0.12)]'
          }`}>
            <div className="flex items-center justify-between gap-2 mb-1">
              <h2 className="font-orbitron font-bold text-[#00f0ff] text-sm md:text-base tracking-widest uppercase">GRAFIK SINYAL TRIGOVERSE</h2>
              <span className={`font-mono text-[10px] px-2 py-0.5 border ${mode === 'SIN' ? 'border-[#05ffa1]/60 text-[#05ffa1] bg-[#05ffa1]/10' : 'border-[#00f0ff]/60 text-[#00f0ff] bg-[#00f0ff]/10'}`}>
                GRAFIK: y = {mode.toLowerCase()}(θ)
              </span>
            </div>
            <p className="text-[11px] md:text-xs font-mono text-slate-200 mb-2.5">
              MISI ({currentTarget ? currentTarget.name : 'SELESAI'}): {isSimulationComplete ? 'Semua sasaran telah ditemukan.' : <>Pilih fungsi &amp; sudut agar <span className="text-[#fcee0a] font-bold"><MathText text={currentTarget?.mathText ?? ''} /></span></>}
            </p>
            
            <div className="flex-1 w-full bg-[#020710] border border-[#00f0ff]/30 relative overflow-hidden shadow-[inset_0_0_24px_rgba(0,0,0,0.65)] min-h-0">
               <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block"></canvas>
            </div>
            
            <div className={`mt-3 p-3 flex items-center justify-between gap-3 transition-colors border ${
              isSimulationComplete
                ? 'bg-[#05ffa1]/10 border-[#05ffa1]/60'
                : scanStatusAlert
                  ? 'bg-[#ff2a6d]/20 border-[#ff2a6d] shadow-[0_0_16px_rgba(255,42,109,0.28)]'
                  : 'bg-[#030913]/90 border-[#00f0ff]/25'
            }`}>
              <div className="min-w-0">
                <p className={`text-[9px] font-mono tracking-widest ${scanStatusAlert ? 'text-[#ff8aa8] font-bold' : 'text-slate-400'}`}>
                  {scanStatusAlert ? '✕ PERINGATAN PEMINDAIAN' : 'STATUS PEMINDAIAN'}
                </p>
                <p className={`text-xs font-orbitron font-bold mt-0.5 truncate ${
                  isSimulationComplete ? 'text-[#05ffa1]' : scanStatusAlert ? 'text-[#ffd0dc]' : 'text-[#E5F5FF]'
                }`}>
                  {isSimulationComplete ? 'SEMUA SASARAN TEREKAM.' : scanStatusMsg}
                </p>
              </div>
              
              {!isSimulationComplete ? (
                <button onClick={handleScan} className="cyber-btn-anim cyber-btn-cut shrink-0 px-4 py-2 bg-[#ff2a6d] hover:bg-[#ff4781] text-white font-orbitron font-bold text-xs shadow-[0_0_15px_rgba(255,42,109,0.45)] flex items-center gap-1.5 cursor-pointer">
                  <Target className="w-4 h-4"/> PINDAI SINYAL
                </button>
              ) : (
                <button onClick={advanceStory} className="cyber-btn-anim cyber-btn-cut shrink-0 px-5 py-2 bg-[#05ffa1] text-[#03060c] font-orbitron font-bold text-xs shadow-[0_0_15px_#05ffa1] flex items-center gap-1.5 cursor-pointer">
                  LANJUTKAN <ChevronRight className="w-4 h-4" />
                </button>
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

  const question = {
    prompt: "Perangkat lunak perusak Kastolan mengunci katup turbin. Jika tan θ = 1 di Kuadran I, berapakah besar sudut θ?",
    options: [
      { id: 1, text: `30° (sin 30° = ${HALF_FRACTION_TOKEN})`, correct: false },
      { id: 2, text: "45° (sin 45° = cos 45°)", correct: true },
      { id: 3, text: `60° (tan 60° = ${SQRT_3_TOKEN})`, correct: false },
      { id: 4, text: "90° (tan 90° tidak terdefinisi)", correct: false },
    ]
  };

  const handleAttack = () => {
    if (selectedAnswer === null) return;
    const opt = question.options.find(o => o.id === selectedAnswer);
    if (opt?.correct) {
      setBossHp(0);
      setFeedback("SERANGAN BERHASIL! Enkripsi Kastolan runtuh sepenuhnya!");
      localStorage.setItem('trigoverse_progress', '5');
    } else {
      setFeedback("SALAH! Pertahanan Kastolan masih aktif.");
    }
  };

  return (
    <div className="w-screen h-screen relative overflow-hidden bg-gradient-to-b from-red-950/40 via-black to-black text-white flex flex-col justify-between p-6 select-none">
      <CyberGlobalStyles />
      <div className="absolute inset-0 bg-[radial-gradient(#ef4444_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />

      <header className="relative z-10 flex items-center justify-between border-b border-red-900/60 pb-3">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/map')} className="cyber-btn-anim cyber-btn-cut cursor-pointer p-1.5 border border-red-700 hover:border-red-400 text-red-300 flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /><span className="text-xs font-mono hidden sm:inline">PETA</span>
          </button>
          <ShieldAlert className="w-6 h-6 text-red-500 animate-pulse hidden md:block" />
          <h1 className="font-orbitron font-bold text-sm md:text-xl text-red-400">AMBIL ALIH KILANG!</h1>
        </div>
      </header>

      <main className="relative z-10 max-w-3xl mx-auto w-full my-auto space-y-6">
        <div className="bg-black/70 border border-red-500/50 rounded-2xl p-6 backdrop-blur-md shadow-[0_0_40px_rgba(239,68,68,0.3)]">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-orbitron font-bold text-red-300 text-lg">PENGUASA UTAMA KASTOLAN V.3</h2>
            <span className="font-mono text-sm text-red-400 font-bold">DAYA TAHAN: {bossHp}%</span>
          </div>

          <div className="w-full h-4 bg-slate-900 rounded-full overflow-hidden border border-red-900 mb-6">
            <div style={{ width: `${bossHp}%` }} className="h-full bg-gradient-to-r from-red-600 via-rose-500 to-amber-500 transition-all duration-500" />
          </div>

          {bossHp > 0 ? (
            <div>
              <p className="font-rajdhani text-lg text-slate-200 mb-4">{question.prompt}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {question.options.map((opt) => (
                  <button key={opt.id} onClick={() => setSelectedAnswer(opt.id)} className={`cyber-btn-anim cyber-btn-cut cursor-pointer p-3.5 border text-left text-sm font-mono ${selectedAnswer === opt.id ? 'border-cyan-400 bg-cyan-950/80 text-cyan-200' : 'border-slate-800 bg-slate-900/60'}`}>
                    <MathText text={opt.text} />
                  </button>
                ))}
              </div>
              {feedback && (
                <div className={`p-3 rounded-lg text-sm font-mono mb-4 ${feedback.includes('BERHASIL') ? 'bg-emerald-950 text-emerald-300' : 'bg-red-950 text-red-300'}`}>{feedback}</div>
              )}
              <button onClick={handleAttack} disabled={selectedAnswer === null} className="cyber-btn-anim cyber-btn-cut cursor-pointer w-full py-3 bg-red-600 hover:bg-red-500 text-white font-orbitron font-bold text-sm">EKSEKUSI PEMULIHAN</button>
            </div>
          ) : (
            <div className="text-center py-6 space-y-4">
              <h3 className="font-orbitron font-bold text-2xl text-emerald-300">PROGRAM PERUSAK DIBERSIHKAN!</h3>
              <button onClick={() => navigate('/quotes')} className="cyber-btn-anim cyber-btn-cut cursor-pointer px-8 py-3 bg-cyan-500 text-slate-950 font-orbitron font-bold flex items-center justify-center mx-auto gap-2">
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
    <div className="w-screen h-screen relative overflow-hidden bg-[radial-gradient(ellipse_at_center,_#1e1b4b_0%,_#090d16_60%,_#020617_100%)] text-white flex flex-col justify-between p-6 select-none">
      <CyberGlobalStyles />
      <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:32px_32px] opacity-20 pointer-events-none" />

      <header className="relative z-10 flex items-center justify-between border-b border-indigo-900/60 pb-3">
        <div className="flex items-center gap-2 text-cyan-400 font-orbitron text-sm">
          <Sparkles className="w-4 h-4" />
          <span>PENUTUP MISI // MISI SELESAI</span>
        </div>
        <button
          onClick={() => navigate('/menu')}
          className="cyber-btn-anim cyber-btn-cut cursor-pointer px-3.5 py-1.5 border border-slate-700 hover:border-cyan-400 text-xs font-mono text-slate-300 flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" /> MENU UTAMA
        </button>
      </header>

      <main className="relative z-10 max-w-2xl mx-auto w-full text-center my-auto bg-slate-950/80 border border-indigo-500/40 rounded-3xl p-8 md:p-12 backdrop-blur-md shadow-[0_0_50px_rgba(99,102,241,0.25)]">
        <div className="w-14 h-14 rounded-full bg-cyan-500/10 border border-cyan-400/50 flex items-center justify-center mx-auto mb-6 text-cyan-300">
          <Award className="w-7 h-7" />
        </div>

        <blockquote className="font-orbitron text-xl sm:text-2xl md:text-3xl font-bold text-slate-100 leading-snug mb-6 drop-shadow-[0_0_15px_rgba(6,182,212,0.8)]">
          &ldquo;Matematika bukanlah tentang angka, rumus, atau komputasi; matematika adalah tentang pemahaman.&rdquo;
        </blockquote>

        <cite className="block font-rajdhani text-base md:text-lg text-cyan-300 font-semibold mb-6 not-italic">
          — William Paul Thurston (Peraih Medali Fields)
        </cite>

        <p className="font-rajdhani text-sm sm:text-base text-slate-400 max-w-lg mx-auto leading-relaxed mb-8">
          Dengan menguasai trigonometri, kamu tidak hanya memecahkan soal ujian sekolah—kamu menguasai bahasa yang digunakan para insinyur, pelaut, dan penjelajah antariksa untuk mengubah dunia.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={handlePlayAgain}
            className="cyber-btn-anim cyber-btn-cut cursor-pointer w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-orbitron text-xs font-bold tracking-wider uppercase shadow-[0_0_20px_rgba(6,182,212,0.4)]"
          >
            MAIN LAGI DARI AWAL
          </button>
          <button
            onClick={() => navigate('/menu')}
            className="cyber-btn-anim cyber-btn-cut cursor-pointer w-full sm:w-auto px-6 py-3 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-orbitron text-xs font-bold tracking-wider uppercase"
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
    <div className="w-screen h-screen relative overflow-hidden bg-[radial-gradient(ellipse_at_center,_#0b132b_0%,_#020617_100%)] text-white flex flex-col justify-between p-6 select-none">
      <CyberGlobalStyles />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e915_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e915_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <header className="relative z-10 flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <button onClick={() => navigate('/')} className="cyber-btn-anim cyber-btn-cut cursor-pointer p-1.5 border border-slate-700 hover:border-cyan-400 text-slate-300 mr-2">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
          <span className="font-orbitron font-bold text-white text-base tracking-wider">PUSAT TRIGOVERSE</span>
        </div>
        <span className="font-mono text-xs text-slate-400 hidden sm:block">AKADEMI OCEANIC // PUSAT KONTROL</span>
      </header>

      <main className="relative z-10 max-w-md mx-auto w-full my-auto space-y-3">
        <div className="text-center mb-6">
          <h1 className="font-orbitron font-black text-3xl sm:text-4xl text-white drop-shadow-[0_0_15px_rgba(6,182,212,0.8)] uppercase mb-1">
            MENU UTAMA
          </h1>
          <p className="font-rajdhani text-sm text-cyan-300">Pilih modul operasional Trigoverse</p>
        </div>

        <button
          onClick={() => navigate('/')}
          className="cyber-btn-anim cyber-btn-cut cursor-pointer w-full p-4 bg-slate-900/90 hover:bg-cyan-950/80 border border-cyan-500/40 hover:border-cyan-400 text-left font-orbitron text-sm font-bold flex items-center justify-between shadow-lg group"
        >
          <div className="flex items-center gap-3">
            <Play className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span>HALAMAN PEMBUKA</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-400" />
        </button>

        <button
          onClick={() => navigate('/intro')}
          className="cyber-btn-anim cyber-btn-cut cursor-pointer w-full p-4 bg-slate-900/90 hover:bg-cyan-950/80 border border-cyan-500/40 hover:border-cyan-400 text-left font-orbitron text-sm font-bold flex items-center justify-between shadow-lg group"
        >
          <div className="flex items-center gap-3">
            <Terminal className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span>PENGANTAR CERITA INTERAKTIF</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-400" />
        </button>

        <button
          onClick={() => navigate('/confirmation')}
          className="cyber-btn-anim cyber-btn-cut cursor-pointer w-full p-4 bg-slate-900/90 hover:bg-cyan-950/80 border border-cyan-500/40 hover:border-cyan-400 text-left font-orbitron text-sm font-bold flex items-center justify-between shadow-lg group"
        >
          <div className="flex items-center gap-3">
            <ShieldAlert className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span>KONFIRMASI MISI</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-400" />
        </button>

        <button
          onClick={() => navigate('/map')}
          className="cyber-btn-anim cyber-btn-cut cursor-pointer w-full p-4 bg-slate-900/90 hover:bg-cyan-950/80 border border-cyan-500/40 hover:border-cyan-400 text-left font-orbitron text-sm font-bold flex items-center justify-between shadow-lg group"
        >
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span>PETA SEKTOR KILANG</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-400" />
        </button>

        <button
          onClick={() => navigate('/boss')}
          className="cyber-btn-anim cyber-btn-cut cursor-pointer w-full p-4 bg-red-950/40 hover:bg-red-950/70 border border-red-500/40 hover:border-red-400 text-left font-orbitron text-sm font-bold flex items-center justify-between shadow-lg group"
        >
          <div className="flex items-center gap-3">
            <Cpu className="w-5 h-5 text-red-400 group-hover:scale-110 transition-transform" />
            <span className="text-red-300">PERTARUNGAN PUNCAK: KASTOLAN</span>
          </div>
          <ChevronRight className="w-4 h-4 text-red-400" />
        </button>
      </main>

      <footer className="relative z-10 text-center text-xs font-mono text-slate-500">
        TRIGOVERSE 2026 // DIBANGUN DENGAN REACT, VITE, DAN TAILWIND CSS
      </footer>
    </div>
  );
};
