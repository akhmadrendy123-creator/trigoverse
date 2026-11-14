import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShieldAlert, MapPin, Award, ArrowLeft, Play, Cpu, 
  ChevronRight, Terminal, ScanFace, LineChart, Target, Factory, Sparkles, Activity, Compass, HelpCircle
} from 'lucide-react';

// ============================================================================
// KONFIGURASI FONT & GAYA VISUAL KONTRAST TINGGI (MUDAH DIBACA)
// ============================================================================

const SpaceCyberStyles: React.FC = () => {
  useEffect(() => {
    const fontLinkId = 'trigoverse-readable-fonts';
    if (!document.getElementById(fontLinkId)) {
      const link = document.createElement('link');
      link.id = fontLinkId;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Exo+2:wght@600;700&family=Inter:wght@400;500;600;700;800&family=Oxanium:wght@700;800&family=Share+Tech+Mono&display=swap';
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

      .space-btn {
        position: relative;
        overflow: hidden;
        transition: transform 0.16s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.22s ease, background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
      }
      .space-btn::before {
        content: '';
        position: absolute;
        top: 0;
        left: -135%;
        width: 60%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.32), transparent);
        transform: skewX(-22deg);
        transition: left 0.5s ease;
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

      .space-bg {
        background-color: #060C18;
        background-image:
          radial-gradient(circle at 20% 20%, rgba(56, 189, 248, 0.1) 0%, transparent 45%),
          radial-gradient(circle at 80% 80%, rgba(217, 70, 239, 0.08) 0%, transparent 45%);
      }
      .space-grid-subtle {
        background-image:
          linear-gradient(rgba(56, 189, 248, 0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(56, 189, 248, 0.04) 1px, transparent 1px);
        background-size: 40px 40px;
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
  <span className="inline-flex items-stretch font-body font-bold align-middle leading-none select-none">
    <svg
      viewBox="0 0 14 22"
      className="w-[0.76em] h-[1.18em] shrink-0 overflow-visible"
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
    <span className={`border-t-[1.8px] ${barClassName} pl-0.5 pr-1 pt-[1px] inline-flex items-center`}>
      {children}
    </span>
  </span>
);

const MathFraction: React.FC<{
  top: React.ReactNode;
  bottom: React.ReactNode;
  lineClassName?: string;
}> = ({ top, bottom, lineClassName = 'border-white' }) => (
  <div className="inline-flex items-center gap-1 font-body font-semibold align-middle">
    <div className="flex flex-col items-center leading-tight">
      <span className={`border-b-[1.8px] ${lineClassName} px-2 pb-0.5 inline-flex items-center justify-center`}>
        {top}
      </span>
      <span className="px-2 pt-0.5 inline-flex items-center justify-center">{bottom}</span>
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
  widthClass = 'w-14 md:w-16',
  inputRef,
}) => {
  const hasRoot = value.startsWith('√');
  const innerRadicand = hasRoot ? value.slice(1) : value;

  const stateStyle =
    status === 'err'
      ? 'border-rose-400 bg-rose-950/90 text-white shadow-[0_0_12px_rgba(244,63,94,0.45)]'
      : status === 'ok'
        ? 'border-emerald-400 bg-emerald-950/80 text-white shadow-[0_0_10px_rgba(52,211,153,0.35)]'
        : isActive
          ? 'border-sky-300 bg-slate-900 text-white ring-2 ring-sky-400/50'
          : 'border-slate-500 bg-slate-950 text-white hover:border-sky-400';

  if (hasRoot) {
    return (
      <div
        onClick={onFocus}
        className={`${widthClass} h-8 md:h-9 rounded-lg border-2 px-1.5 inline-flex items-center justify-center font-body text-sm md:text-base font-bold transition-all ${stateStyle}`}
      >
        <svg
          viewBox="0 0 14 22"
          className="w-3.5 h-4 shrink-0 overflow-visible"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M 1 12.5 L 4 12.5 L 7.2 20.5 L 13.5 1.5"
            stroke="currentColor"
            strokeWidth="2.1"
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
          className="w-full min-w-0 bg-transparent text-center font-body text-sm md:text-base font-bold text-white outline-none border-t-[1.8px] border-current pt-[1px] leading-none"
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
      className={`${widthClass} h-8 md:h-9 rounded-lg text-center font-body text-sm md:text-base font-bold outline-none border-2 transition-all ${stateStyle}`}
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
    <div className="w-screen h-screen space-bg relative overflow-hidden select-none font-body text-white flex flex-col">
      <SpaceCyberStyles />
      <div className="absolute inset-0 space-grid-subtle pointer-events-none"></div>

      <header className="relative z-10 w-full px-6 py-4 md:px-12 md:py-6 flex justify-between items-center border-b border-slate-700 bg-slate-900/90 backdrop-blur-md">
        <div className="flex items-center gap-3 md:gap-4">
          <button
            onClick={() => navigate('/intro')}
            className="space-btn rounded-lg p-2.5 bg-slate-800 border border-sky-400/50 text-sky-300 hover:bg-sky-400 hover:text-slate-950 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          
          <div className="w-11 h-11 rounded-lg bg-slate-800 border border-sky-400/40 flex items-center justify-center">
            <ShieldAlert className="w-6 h-6 text-sky-400" />
          </div>
          <div>
            <h2 className="font-heading font-bold text-white tracking-wider text-base md:text-lg">PUSAT KOMANDO AEGIS</h2>
            <div className="font-tech text-xs md:text-sm text-slate-200 flex items-center gap-2 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              TELEMETRI ORBIT TERHUBUNG
            </div>
          </div>
        </div>
        
        <div className="text-right hidden sm:block">
          <div className="font-tech text-xs text-slate-300 tracking-widest">WAKTU SISTEM</div>
          <div className="font-heading text-sky-300 tracking-wider text-base">
            2026.11.10 // 06:03:00
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1 flex items-center px-6 md:px-16 lg:px-24">
        <div className="max-w-4xl w-full flex flex-col gap-5 md:gap-6">
          <div className="flex items-center gap-3">
            <span className="px-3.5 py-1.5 bg-rose-500/20 border border-rose-400 text-rose-200 font-tech text-xs md:text-sm tracking-[0.2em] rounded-lg flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse"></span> OTORISASI OMEGA
            </span>
          </div>

          <div className="flex flex-col">
            <h3 className="font-ui text-lg md:text-2xl text-sky-300 font-semibold tracking-[0.18em] mb-1">MISI KELAS OMEGA:</h3>
            <h1 className="font-heading font-extrabold text-4xl md:text-6xl lg:text-7xl text-white uppercase tracking-tight leading-[1.1]">
              ULTRA OCEANIC-X
            </h1>
            <h2 className="font-ui font-bold text-xl md:text-3xl text-slate-200 uppercase tracking-[0.22em] mt-2 md:mt-3">
              AMBIL ALIH KILANG
            </h2>
          </div>

          <div className="mt-4 md:mt-6 relative inline-block w-fit">
            <button 
              onClick={() => navigate('/map')} 
              className="space-btn rounded-xl relative flex items-stretch bg-sky-400 hover:bg-white text-slate-950 cursor-pointer shadow-[0_0_24px_rgba(56,189,248,0.3)]"
            >
              <div className="px-8 py-4 md:px-10 md:py-5 font-ui font-extrabold text-base md:text-xl tracking-[0.15em]">MULAI MISI</div>
              <div className="px-4 py-4 md:px-6 md:py-5 border-l border-slate-950/20 flex items-center justify-center bg-sky-300">
                <ChevronRight className="w-6 h-6 md:w-7 md:h-7" />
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
    { id: 1, route: '/story/1', title: 'RADAR SUDUT ISTIMEWA', icon: Target, isBoss: false, code: 'SEKTOR 01' },
    { id: 2, route: '/story/2', title: 'KODE IDENTITAS', icon: ScanFace, isBoss: false, code: 'SEKTOR 02' },
    { id: 3, route: '/story/3', title: 'JEBAKAN TRIGONOMETRI', icon: LineChart, isBoss: false, code: 'SEKTOR 03' },
    { id: 4, route: '/boss', title: 'AMBIL ALIH KILANG!', icon: Factory, isBoss: true, code: 'INTI KILANG' },
  ];

  const handleNodeClick = (nodeId: number, route: string) => {
    if (nodeId <= progress) navigate(route);
  };

  return (
    <div className="w-screen h-screen space-bg relative overflow-hidden select-none flex flex-col font-body text-white">
      <SpaceCyberStyles />
      <div className="absolute inset-0 space-grid-subtle pointer-events-none"></div>

      <div className="absolute top-4 left-4 right-4 md:top-7 md:left-8 md:right-8 flex justify-between items-start z-20 pointer-events-none">
        <div className="flex flex-col gap-2">
          <button 
            onClick={() => navigate('/confirmation')}
            className="space-btn rounded-lg pointer-events-auto px-4 py-2.5 bg-slate-900 border border-sky-400/50 text-sky-300 hover:bg-sky-400 hover:text-slate-950 text-xs md:text-sm font-bold font-ui tracking-wider flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> KEMBALI KE ARAHAN MISI
          </button>
          <div className="pointer-events-auto">
            <button onClick={resetProgress} className="space-btn rounded-lg px-3 py-1 bg-slate-900 border border-slate-600 text-slate-300 hover:text-white hover:border-rose-400 text-xs font-tech cursor-pointer">
              [ATUR ULANG KEMAJUAN]
            </button>
          </div>
        </div>

        <div className="text-right hidden sm:flex flex-col items-end gap-1">
          <span className="font-tech text-xs text-slate-300 tracking-widest">NAVIGASI SEKTOR</span>
          <span className="font-heading font-bold text-sky-300 text-base tracking-wider">PETA TAKTIS OCEANIC</span>
        </div>
      </div>

      <div className="flex-1 relative z-10 flex flex-col items-center justify-center w-full px-4 md:px-12 mt-8">
        <div className="relative w-full max-w-6xl p-8 md:p-14 bg-slate-900/95 border-2 border-slate-700 rounded-2xl shadow-2xl">
          <div className="absolute top-1/2 left-[10%] right-[10%] h-1 bg-slate-700 -translate-y-1/2 z-0 hidden sm:block rounded-full">
            <div 
              className="h-full bg-sky-400 transition-all duration-700 ease-out relative rounded-full" 
              style={{ width: `${((progress - 1) / 3) * 100}%` }}
            />
          </div>

          <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-8 sm:gap-2 relative z-10">
            {nodes.map((node) => {
              const isUnlocked = node.id <= progress;
              const isCurrent = node.id === progress;
              const NodeIcon = isUnlocked ? node.icon : ShieldAlert; 
              
              const baseColor = !isUnlocked 
                ? 'border-slate-600 text-slate-400 bg-slate-800' 
                : (node.isBoss 
                    ? 'border-rose-400 text-white bg-rose-950 shadow-[0_0_24px_rgba(244,63,94,0.35)]' 
                    : 'border-sky-400 text-white bg-sky-950 shadow-[0_0_24px_rgba(56,189,248,0.28)]');

              return (
                <div key={node.id} className="relative flex flex-col items-center flex-1">
                  <div className={`font-tech text-xs mb-2.5 tracking-widest font-bold ${isUnlocked ? (node.isBoss ? 'text-rose-300' : 'text-sky-300') : 'text-slate-400'}`}>
                    {node.code}
                  </div>
                  <button
                    onClick={() => handleNodeClick(node.id, node.route)}
                    disabled={!isUnlocked}
                    className={`relative group flex flex-col items-center justify-center outline-none transition-transform active:scale-95 ${!isUnlocked ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                  >
                    <div className={`
                      relative w-18 h-18 md:w-24 md:h-24 rounded-full border-2 flex items-center justify-center transition-all duration-300 z-10
                      ${baseColor}
                      ${isUnlocked ? 'group-hover:scale-105' : ''}
                    `}>
                      <NodeIcon className={`w-8 h-8 md:w-10 md:h-10 ${isCurrent ? 'animate-pulse' : ''}`} strokeWidth={1.8} />
                    </div>
                  </button>
                  <div className={`mt-4 font-ui font-bold text-center text-sm md:text-base max-w-[160px] md:max-w-[190px] leading-snug
                    ${isUnlocked && node.isBoss ? 'text-rose-200' : (isUnlocked ? 'text-white' : 'text-slate-400')}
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
           <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
             <div className="h-full bg-sky-400 transition-all duration-700" style={{ width: `${(progress / 4) * 100}%` }}></div>
           </div>
           <span className="font-tech text-xs text-slate-200 tracking-widest">KEMAJUAN DEKRIPSI SEKTOR</span>
        </div>

        <div className={`font-tech text-xs md:text-sm px-4 py-2 border rounded-lg
          ${progress === 4 ? 'bg-rose-950 border-rose-400 text-rose-200' : 'bg-slate-900 border-sky-400/50 text-sky-300'}
        `}>
          {progress === 4 ? 'SINYAL INTI KASTOLAN TERDETEKSI' : 'STATUS: MENUNGGU PENYELESAIAN SEKTOR'}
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
      const textColor = typeof ctx.fillStyle === 'string' ? ctx.fillStyle : '#FFFFFF';
      ctx.fillText('1', centerX - ctx.measureText('1').width / 2, y - fontSize * 0.42);
      ctx.beginPath();
      ctx.moveTo(cursorX + 1, y - fontSize * 0.12);
      ctx.lineTo(cursorX + fractionWidth - 1, y - fontSize * 0.12);
      ctx.strokeStyle = textColor;
      ctx.lineWidth = 1.4;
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

  // State Hologram Segitiga 2 — Tahap 1
  const [splitInput, setSplitInput] = useState('');
  const [splitStatus, setSplitStatus] = useState<'ok' | 'err' | undefined>(undefined);
  const [splitHint, setSplitHint] = useState<string | null>(null);
  const [splitShakeKey, setSplitShakeKey] = useState<number>(0);
  const splitInputRef = useRef<HTMLInputElement | null>(null);

  // State Hologram Segitiga 2 — Tahap 2
  const [s3060Answers, setS3060Answers] = useState<Segitiga3060Fields>(initialSegitiga3060Answers);
  const [s3060Status, setS3060Status] = useState<Partial<Record<keyof Segitiga3060Fields, 'ok' | 'err'>>>({});
  const [activeS3060Field, setActiveS3060Field] = useState<keyof Segitiga3060Fields>('tegak');
  const [s3060Hint, setS3060Hint] = useState<string | null>(null);
  const [s3060ShakeKey, setS3060ShakeKey] = useState<number>(0);
  const s3060InputRefs = useRef<Partial<Record<keyof Segitiga3060Fields, HTMLInputElement | null>>>({});

  const currentScene = sektor1Sequence[currentStep];

  useEffect(() => {
    if (currentScene.type !== 'dialogue') return;
    setIsTyping(true);
    setDisplayedText('');
    let charIndex = 0;
    const speed = 20; 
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

  // === HANDLER SEGITIGA 45° ===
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
      setS45Hint('Bantuan: Untuk merasionalkan penyebut berbentuk akar, kalikan pecahan dengan penyebut dibagi dirinya sendiri agar nilainya tetap 1.');
    } else {
      setS45Hint('Bantuan: Kalikan pembilang dengan pembilang (1 × bentuk akar), dan ingat bahwa perkalian dua akar kembar menghilangkan tanda akarnya.');
    }
  };

  // === HANDLER SEGITIGA 30°-60°-90° TAHAP 1 ===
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

  // === HANDLER SEGITIGA 30°-60°-90° TAHAP 2 ===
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

  // ==========================================================================
  // KANVAS GRAFIK RADAR (GARIS TARGET MERAH MENYALA REDUP-TERANG SEPERTI ECG DATAR)
  // ==========================================================================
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
      const padLeft = 52;
      const padRight = 34;
      const padTop = 36;
      const padBottom = 36;
      const plotW = w - padLeft - padRight;
      const plotH = h - padTop - padBottom;
      const midY = padTop + plotH / 2;
      
      const time = Date.now();
      // Denyut redup-terang-redup-terang halus seperti monitor detak jantung
      const pulse = (Math.sin(time / 260) + 1) / 2; // 0.0 -> 1.0 -> 0.0

      ctx.clearRect(0, 0, w, h);

      // Kisi bantu latar
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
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

      // Sumbu X dan Y yang jelas dan tegas
      ctx.beginPath();
      ctx.moveTo(padLeft, padTop);
      ctx.lineTo(padLeft, h - padBottom);
      ctx.moveTo(padLeft, midY);
      ctx.lineTo(w - padRight, midY);
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Label angka sumbu besar & terang
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 13px "Inter", sans-serif';
      ctx.textBaseline = 'middle';

      ctx.textAlign = 'right';
      ctx.fillText('1', padLeft - 10, padTop);
      ctx.fillText('0', padLeft - 10, midY);
      ctx.fillText('−1', padLeft - 10, h - padBottom);

      ctx.textBaseline = 'top';
      [0, 90, 180, 270, 360].forEach(deg => {
        const gx = padLeft + (deg / 360) * plotW;
        ctx.textAlign = deg === 0 ? 'left' : deg === 360 ? 'right' : 'center';
        ctx.fillText(`${deg}°`, gx, midY + 9);
      });

      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';

      // Kurva gelombang sin (Biru Langit Terang) / cos (Kuning Emas Terang)
      const activeMode = mode;
      const curveColor = activeMode === 'SIN' ? '#38BDF8' : '#FBBF24';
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
      ctx.lineWidth = 3;
      ctx.stroke();

      // ======================================================================
      // GARIS TARGET SASARAN: GARIS LURUS MENDATAR (SEPERTI GARIS MONITOR DETAK
      // JANTUNG DATAR) BERWARNA MERAH MENYALA REDUP-TERANG-REDUP-TERANG
      // ======================================================================
      if (currentTarget) {
        const targetY = midY - currentTarget.k * (plotH / 2);
        const glowAlpha = 0.25 + pulse * 0.75; // Redup (0.25) -> Terang Menyala (1.0)

        // Lapisan cahaya luar merah menyala (outer glow)
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(padLeft, targetY);
        ctx.lineTo(w - padRight, targetY);
        ctx.strokeStyle = `rgba(255, 24, 67, ${0.15 + pulse * 0.35})`;
        ctx.lineWidth = 6 + pulse * 4;
        ctx.shadowBlur = 10 + pulse * 18;
        ctx.shadowColor = '#FF1843';
        ctx.stroke();

        // Garis inti lurus merah menyala (solid lurus tidak bergelombang)
        ctx.beginPath();
        ctx.moveTo(padLeft, targetY);
        ctx.lineTo(w - padRight, targetY);
        ctx.strokeStyle = `rgba(255, 45, 85, ${glowAlpha})`;
        ctx.lineWidth = 2.4 + pulse * 0.8;
        ctx.shadowBlur = 8 + pulse * 14;
        ctx.shadowColor = '#FF1843';
        ctx.stroke();

        // Titik pemindai monitor ECG bergerak mendatar di sepanjang garis merah
        const sweepRatio = ((time % 2400) / 2400);
        const sweepX = padLeft + sweepRatio * plotW;
        ctx.beginPath();
        ctx.arc(sweepX, targetY, 3.2 + pulse * 1.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 210, 220, ${0.45 + pulse * 0.55})`;
        ctx.fill();
        ctx.restore();

        // Lencana teks sasaran kontras tinggi
        const targetLabel = `SASARAN (${currentTarget.mode.toLowerCase()}): y = ${currentTarget.kText}`;
        ctx.font = 'bold 12px "Inter", sans-serif';
        const targetLabelW = measureCanvasMathTextWidth(ctx, targetLabel);
        const targetBadgeY = targetY - 28 < 6 ? targetY + 10 : targetY - 28;
        ctx.fillStyle = '#0F172A';
        ctx.fillRect(padLeft + 8, targetBadgeY, targetLabelW + 16, 24);
        ctx.strokeStyle = `rgba(255, 45, 85, ${0.55 + pulse * 0.45})`;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(padLeft + 8, targetBadgeY, targetLabelW + 16, 24);

        ctx.fillStyle = '#FFFFFF';
        drawCanvasMathText(ctx, targetLabel, padLeft + 16, targetBadgeY + 15);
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
          ctx.strokeStyle = `rgba(255, 45, 85, ${fade * 0.9})`;
          ctx.lineWidth = 2.2;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(wx - 6, wy - 6);
          ctx.lineTo(wx + 6, wy + 6);
          ctx.moveTo(wx + 6, wy - 6);
          ctx.lineTo(wx - 6, wy + 6);
          ctx.strokeStyle = `rgba(255, 255, 255, ${fade})`;
          ctx.lineWidth = 2.4;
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
      ctx.strokeStyle = activeMode === 'SIN' ? 'rgba(56, 189, 248, 0.55)' : 'rgba(251, 191, 36, 0.55)';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      const isHit = Boolean(
        currentTarget &&
        activeMode === currentTarget.mode &&
        Math.abs(currentVal - currentTarget.k) < 1e-9
      );

      ctx.beginPath();
      ctx.arc(pointX, pointY, isHit ? 7.5 : 6, 0, Math.PI * 2);
      ctx.fillStyle = isHit ? '#34D399' : curveColor;
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const pointLabel = `${activeMode.toLowerCase()}(${angle}°) = ${formatTrigValue(activeMode, angle)}`;
      ctx.font = 'bold 12px "Inter", sans-serif';
      const labelW = measureCanvasMathTextWidth(ctx, pointLabel) + 16;
      const labelH = 26;
      const labelX = pointX + 12 + labelW > w - 8 ? Math.max(8, pointX - 12 - labelW) : pointX + 12;
      const labelY = pointY - labelH - 6 < 6 ? Math.min(h - labelH - 6, pointY + 10) : pointY - labelH - 6;

      ctx.fillStyle = '#0F172A';
      ctx.fillRect(labelX, labelY, labelW, labelH);
      ctx.strokeStyle = isHit ? '#34D399' : '#94A3B8';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(labelX, labelY, labelW, labelH);

      ctx.fillStyle = '#FFFFFF';
      drawCanvasMathText(ctx, pointLabel, labelX + 8, labelY + 16);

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
  // MENAMPILKAN DIALOG CERITA (KONTRAS TINGGI & TULISAN BESAR)
  // ==========================================================================
  if (currentScene.type === 'dialogue') {
    const isLeft = currentScene.tail === 'left';
    return (
      <div className="w-screen h-screen relative bg-slate-950 text-white flex flex-col justify-end select-none overflow-hidden cursor-pointer" onClick={handleScreenClick}>
        <SpaceCyberStyles />
        <img src={currentScene.bg || ''} className="absolute inset-0 w-full h-full object-cover opacity-55 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent pointer-events-none"></div>
        
        <div className="absolute top-5 left-5 z-50 pointer-events-auto">
          <button
            onClick={(e) => { e.stopPropagation(); navigate('/map'); }}
            className="space-btn rounded-lg px-4 py-2.5 bg-slate-900 border-2 border-sky-400/60 text-sky-300 text-xs md:text-sm font-bold font-ui tracking-wider flex items-center gap-2 hover:bg-sky-400 hover:text-slate-950 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> PETA SEKTOR
          </button>
        </div>

        <div className="absolute bottom-[8%] left-1/2 -translate-x-1/2 w-[92%] max-w-4xl flex items-end gap-4 z-30">
          {isLeft && (
            <img
              src={currentScene.char || ''}
              className="w-24 h-24 md:w-32 md:h-32 rounded-2xl border-2 border-sky-400 bg-slate-900 object-cover object-top shadow-xl flex-shrink-0"
            />
          )}
          
          <div className={`flex-1 bg-slate-900/95 text-white p-5 md:p-7 rounded-2xl border-2 relative pointer-events-auto shadow-2xl ${
            isLeft ? 'border-sky-400' : 'border-fuchsia-400'
          }`}>
            <div className="flex items-center justify-between border-b border-slate-700 pb-2.5 mb-3">
              <span className={`font-heading font-bold text-base md:text-lg tracking-wider uppercase ${
                isLeft ? 'text-sky-300' : 'text-fuchsia-300'
              }`}>
                {currentScene.speaker}
              </span>
              <span className="font-tech text-xs text-slate-300">KOMUNIKASI // AKTIF</span>
            </div>
            <div className="font-body text-base md:text-lg leading-relaxed text-white min-h-[68px]">
              <MathText text={displayedText} />
              {isTyping && <span className="inline-block w-2 h-5 ml-1 bg-sky-400 animate-pulse align-middle" />}
            </div>
          </div>

          {!isLeft && (
            <img
              src={currentScene.char || ''}
              className="w-24 h-24 md:w-32 md:h-32 rounded-2xl border-2 border-fuchsia-400 bg-slate-900 object-cover object-top shadow-xl flex-shrink-0"
            />
          )}
        </div>
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-slate-200 text-xs md:text-sm font-tech tracking-widest">
          KLIK LAYAR UNTUK MELANJUTKAN
        </div>
      </div>
    );
  }

  // ==========================================================================
  // MENAMPILKAN MATERI & KUIS HOLOGRAM (BERSIH, BESAR, & SANGAT JELAS)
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
      <div className="w-screen h-screen relative space-bg text-white flex flex-col items-center justify-center p-3 md:p-5 select-none overflow-hidden">
        <SpaceCyberStyles />

        <img src={currentScene.bg || ''} className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none" />
        <div className="absolute inset-0 space-grid-subtle pointer-events-none"></div>

        {/* Wadah Utama Solid Gelap Kontras Tinggi */}
        <div
          key={activeShakeKey}
          className={`relative z-10 w-full max-w-6xl max-h-full bg-slate-900/95 border-2 border-sky-400/50 rounded-2xl p-4 md:p-6 shadow-2xl flex flex-col justify-between overflow-hidden ${
            activeShakeKey > 0 && hasActiveHint ? 'trigoverse-shake' : ''
          }`}
        >
          {/* HEADER SEDERHANA & TEGAS */}
          <header className="relative z-10 w-full flex items-center justify-between gap-3 border-b border-slate-700 pb-3 mb-3 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-800 border border-sky-400/50 flex items-center justify-center text-sky-300">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="font-heading font-bold text-base md:text-lg tracking-wider text-white">
                    AEGIS HOLO-DECK
                  </span>
                  <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-md bg-sky-500/20 border border-sky-400/60 text-sky-200 font-tech text-xs font-bold">
                    SEKTOR 01
                  </span>
                </div>
                <p className="font-body text-xs md:text-sm text-slate-200">
                  Modul Analisis Trigonometri Sudut Istimewa
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-600 text-xs font-tech text-emerald-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              AKTIF
            </div>
          </header>

          <div className="relative z-10 w-full flex-1 flex flex-col items-center justify-center min-h-0">
            
            {/* ================================================================= */}
            {/* HOLOGRAM 1: SEGITIGA 45°-45°-90°                                  */}
            {/* ================================================================= */}
            {currentScene.materiType === 'segitiga45' && (
              <div className="w-full h-full flex flex-col justify-between gap-3 min-h-0">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 shrink-0 bg-slate-800 border border-slate-600 rounded-xl px-4 py-2.5">
                  <div>
                    <h2 className="font-heading text-base md:text-lg text-white font-bold">
                      Segitiga Siku-Siku Sama Kaki (45°–45°–90°)
                    </h2>
                    <p className="font-body text-sm md:text-base text-slate-100 mt-0.5">
                      Tentukan panjang sisi miring menggunakan Teorema Pythagoras, lalu lengkapi rasionalisasi <span className="text-sky-300 font-bold">sin(45°)</span> dan <span className="text-amber-300 font-bold">cos(45°)</span>.
                    </p>
                  </div>
                  <div className="font-tech text-xs md:text-sm text-sky-200 bg-slate-950 border border-sky-400/50 px-3 py-1.5 rounded-lg shrink-0 self-start sm:self-center">
                    KOTAK AKTIF: <strong className="uppercase">{activeS45Field}</strong>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch flex-1 min-h-0">
                  {/* KIRI: SEGITIGA DENGAN BUSUR JURING SUDUT 45° */}
                  <div className="lg:col-span-4 flex flex-col items-center justify-between bg-slate-800/90 border border-slate-600 rounded-xl p-4 relative">
                    <span className="self-start font-tech text-xs text-slate-200">DIAGRAM 01 // Δ SIKU-SIKU</span>

                    <div className="relative flex-1 flex items-center justify-center w-full min-h-0">
                      <svg viewBox="0 0 130 122" className="w-40 h-40 md:w-48 md:h-48">
                        <polygon points="20,104 108,104 20,16" fill="rgba(56, 189, 248, 0.25)" stroke="#38BDF8" strokeWidth="2.4"/>
                        <rect x="20" y="93" width="11" height="11" fill="none" stroke="#38BDF8" strokeWidth="1.6"/>
                        {/* Busur juring 45° dengan angka di dalam */}
                        <path d="M 20 16 L 20 50 A 34 34 0 0 0 44 40 Z" fill="rgba(251,191,36,0.22)" stroke="#FBBF24" strokeWidth="1.6"/>
                        <text x="22.5" y="37" fill="#FFFFFF" fontSize="8" fontFamily="Inter, sans-serif" fontWeight="700">45°</text>
                        <text x="9" y="63" fill="#FFFFFF" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="700">1</text>
                        <text x="62" y="117" fill="#FFFFFF" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="700">1</text>
                        <line x1="66" y1="60" x2="88" y2="40" stroke="#FBBF24" strokeWidth="1.5" strokeDasharray="2,2" />
                        <circle cx="66" cy="60" r="3" fill="#FBBF24" />
                        <rect x="86" y="28" width="36" height="18" rx="4" fill="#0F172A" stroke="#FBBF24" strokeWidth="1.4" />
                        <text x="104" y="40" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="700">c = ?</text>
                      </svg>
                    </div>

                    <div className="w-full flex items-center justify-between gap-2 bg-slate-950 border border-slate-600 rounded-xl px-3.5 py-2.5">
                      <span className="font-body text-sm md:text-base text-white font-semibold">Panjang sisi miring (?):</span>
                      <RadicalInput
                        inputRef={(el) => { s45InputRefs.current.miring = el; }}
                        value={s45Answers.miring}
                        onFocus={() => setActiveS45Field('miring')}
                        onChange={(v) => updateS45Field('miring', v)}
                        isActive={activeS45Field === 'miring'}
                        status={s45Status.miring}
                        placeholder="?"
                        widthClass="w-18"
                      />
                    </div>
                  </div>

                  {/* KANAN: PERSAMAAN sin(45°) & cos(45°) */}
                  <div className="lg:col-span-8 flex flex-col justify-center gap-3.5 bg-slate-800/90 border border-slate-600 rounded-xl p-4 relative">
                    <div className="flex items-center justify-between font-tech text-xs text-slate-200 border-b border-slate-600 pb-2">
                      <span>PERBANDINGAN TRIGONOMETRI &amp; RASIONALISASI</span>
                      <span className="text-sky-300 font-bold">LENGKAPI KOTAK KOSONG</span>
                    </div>

                    {/* BARIS 1: sin(45°) */}
                    <div className="bg-slate-950 border-l-4 border-sky-400 rounded-r-xl px-4 py-3 flex flex-wrap items-center gap-3 font-body text-sm md:text-base text-white">
                      <span className="font-ui font-bold text-sky-300 text-base md:text-lg mr-1">sin(45°) =</span>
                      <MathFraction top="Depan" bottom="Miring" lineClassName="border-white" />
                      <span className="text-slate-300 font-bold">=</span>

                      <div className="inline-flex flex-col items-center leading-none">
                        <span className="border-b-[1.8px] border-white px-3 pb-1 font-bold">1</span>
                        <div className="mt-1.5">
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

                      <span className="text-slate-300 font-bold">=</span>

                      <div className="inline-flex flex-col items-center leading-none">
                        <span className="border-b-[1.8px] border-white px-3 pb-1 font-bold">1</span>
                        <div className="mt-1.5">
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

                      <span className="text-sky-300 font-bold text-lg">×</span>

                      <div className="inline-flex flex-col items-center leading-none gap-1.5">
                        <RadicalInput
                          inputRef={(el) => { s45InputRefs.current.sinRatNum = el; }}
                          value={s45Answers.sinRatNum}
                          onFocus={() => setActiveS45Field('sinRatNum')}
                          onChange={(v) => updateS45Field('sinRatNum', v)}
                          isActive={activeS45Field === 'sinRatNum'}
                          status={s45Status.sinRatNum}
                        />
                        <span className="w-full border-t-[1.8px] border-white"></span>
                        <RadicalInput
                          inputRef={(el) => { s45InputRefs.current.sinRatDen = el; }}
                          value={s45Answers.sinRatDen}
                          onFocus={() => setActiveS45Field('sinRatDen')}
                          onChange={(v) => updateS45Field('sinRatDen', v)}
                          isActive={activeS45Field === 'sinRatDen'}
                          status={s45Status.sinRatDen}
                        />
                      </div>

                      <span className="text-slate-300 font-bold">=</span>

                      <div className="inline-flex flex-col items-center leading-none gap-1.5 bg-slate-900 p-1.5 rounded-lg border border-sky-400/40">
                        <RadicalInput
                          inputRef={(el) => { s45InputRefs.current.sinFinalNum = el; }}
                          value={s45Answers.sinFinalNum}
                          onFocus={() => setActiveS45Field('sinFinalNum')}
                          onChange={(v) => updateS45Field('sinFinalNum', v)}
                          isActive={activeS45Field === 'sinFinalNum'}
                          status={s45Status.sinFinalNum}
                        />
                        <span className="w-full border-t-[1.8px] border-white"></span>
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
                    <div className="bg-slate-950 border-l-4 border-amber-400 rounded-r-xl px-4 py-3 flex flex-wrap items-center gap-3 font-body text-sm md:text-base text-white">
                      <span className="font-ui font-bold text-amber-300 text-base md:text-lg mr-1">cos(45°) =</span>
                      <MathFraction top="Samping" bottom="Miring" lineClassName="border-white" />
                      <span className="text-slate-300 font-bold">=</span>

                      <div className="inline-flex flex-col items-center leading-none">
                        <span className="border-b-[1.8px] border-white px-3 pb-1 font-bold">1</span>
                        <div className="mt-1.5">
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

                      <span className="text-slate-300 font-bold">=</span>

                      <div className="inline-flex flex-col items-center leading-none">
                        <span className="border-b-[1.8px] border-white px-3 pb-1 font-bold">1</span>
                        <div className="mt-1.5">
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

                      <span className="text-amber-300 font-bold text-lg">×</span>

                      <div className="inline-flex flex-col items-center leading-none gap-1.5">
                        <RadicalInput
                          inputRef={(el) => { s45InputRefs.current.cosRatNum = el; }}
                          value={s45Answers.cosRatNum}
                          onFocus={() => setActiveS45Field('cosRatNum')}
                          onChange={(v) => updateS45Field('cosRatNum', v)}
                          isActive={activeS45Field === 'cosRatNum'}
                          status={s45Status.cosRatNum}
                        />
                        <span className="w-full border-t-[1.8px] border-white"></span>
                        <RadicalInput
                          inputRef={(el) => { s45InputRefs.current.cosRatDen = el; }}
                          value={s45Answers.cosRatDen}
                          onFocus={() => setActiveS45Field('cosRatDen')}
                          onChange={(v) => updateS45Field('cosRatDen', v)}
                          isActive={activeS45Field === 'cosRatDen'}
                          status={s45Status.cosRatDen}
                        />
                      </div>

                      <span className="text-slate-300 font-bold">=</span>

                      <div className="inline-flex flex-col items-center leading-none gap-1.5 bg-slate-900 p-1.5 rounded-lg border border-amber-400/40">
                        <RadicalInput
                          inputRef={(el) => { s45InputRefs.current.cosFinalNum = el; }}
                          value={s45Answers.cosFinalNum}
                          onFocus={() => setActiveS45Field('cosFinalNum')}
                          onChange={(v) => updateS45Field('cosFinalNum', v)}
                          isActive={activeS45Field === 'cosFinalNum'}
                          status={s45Status.cosFinalNum}
                        />
                        <span className="w-full border-t-[1.8px] border-white"></span>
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
                <div className={`shrink-0 flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 px-4 py-2.5 transition-colors ${
                  s45Hint ? 'border-rose-400 bg-rose-950/60' : 'border-slate-600 bg-slate-800'
                }`}>
                  <div className="flex items-center gap-3 flex-1 min-w-[240px]">
                    <button
                      type="button"
                      onClick={toggleRootS45}
                      className="space-btn rounded-lg shrink-0 bg-slate-900 hover:bg-sky-400 text-sky-300 hover:text-slate-950 font-body font-bold text-sm md:text-base px-4 py-2 border-2 border-sky-400 cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <span>Simbol</span>
                      <MathSqrt>n</MathSqrt>
                    </button>
                    {s45Hint ? (
                      <div className="flex items-start gap-2 font-body text-sm md:text-base text-white font-medium leading-snug">
                        <HelpCircle className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" />
                        <span>{s45Hint}</span>
                      </div>
                    ) : (
                      <span className="font-body text-sm text-slate-200">
                        Klik kotak input lalu tekan tombol simbol akar jika membutuhkan tanda akar.
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleS45Submit}
                    className="space-btn rounded-xl shrink-0 bg-sky-400 hover:bg-white text-slate-950 font-ui text-sm md:text-base px-6 py-2.5 font-extrabold tracking-wider cursor-pointer"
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
              <div className="w-full h-full flex flex-col justify-between gap-3 min-h-0">
                <div className="flex items-center justify-between shrink-0 bg-slate-800 border border-slate-600 rounded-xl px-4 py-2.5">
                  <div>
                    <h2 className="font-heading text-base md:text-lg text-white font-bold">
                      Pembagian Segitiga Sama Sisi (30°–60°–90°) — Tahap 1
                    </h2>
                    <p className="font-body text-sm md:text-base text-slate-100 mt-0.5">
                      Segitiga sama sisi bersisi <strong className="text-sky-300">2</strong> dibagi dua tepat di tengah menjadi dua segitiga siku-siku.
                    </p>
                  </div>
                  <span className="font-tech text-xs text-sky-200 border border-sky-400/50 bg-slate-950 px-3 py-1 rounded-lg hidden sm:inline">
                    DIAGRAM 02A
                  </span>
                </div>

                <div className="flex-1 grid grid-cols-1 md:grid-cols-11 gap-3 items-center bg-slate-800/90 border border-slate-600 rounded-xl p-4 min-h-0">
                  <div className="md:col-span-4 flex flex-col items-center justify-center">
                    <svg viewBox="0 0 150 130" className="w-48 h-40 md:w-56 md:h-48">
                      <polygon points="75,16 20,108 130,108" fill="rgba(56, 189, 248, 0.25)" stroke="#38BDF8" strokeWidth="2.4" />
                      <text x="35" y="64" fill="#FFFFFF" fontSize="14" fontFamily="Inter, sans-serif" fontWeight="700">2</text>
                      <text x="107" y="64" fill="#FFFFFF" fontSize="14" fontFamily="Inter, sans-serif" fontWeight="700">2</text>
                      <text x="71" y="124" fill="#FFFFFF" fontSize="14" fontFamily="Inter, sans-serif" fontWeight="700">2</text>
                    </svg>
                  </div>

                  <div className="md:col-span-3 flex flex-col items-center justify-center text-center gap-2">
                    <p className="font-body font-bold text-base md:text-lg text-white leading-snug">
                      Bagi dua segitiga tersebut
                    </p>
                    <div className="flex items-center gap-1 text-sky-300">
                      <span className="h-[3px] w-16 md:w-20 bg-sky-300 rounded-full"></span>
                      <ChevronRight className="w-6 h-6 -ml-2" />
                    </div>
                  </div>

                  <div className="md:col-span-4 flex flex-col items-center justify-center">
                    <svg viewBox="0 0 150 130" className="w-48 h-40 md:w-56 md:h-48">
                      <polygon points="75,16 20,108 130,108" fill="rgba(56, 189, 248, 0.25)" stroke="#38BDF8" strokeWidth="2.4" />
                      <line x1="75" y1="16" x2="75" y2="108" stroke="#FBBF24" strokeWidth="2.4" />
                      <rect x="75" y="99" width="9" height="9" fill="none" stroke="#38BDF8" strokeWidth="1.5" />
                      <text x="35" y="64" fill="#FFFFFF" fontSize="14" fontFamily="Inter, sans-serif" fontWeight="700">2</text>
                      <text x="107" y="64" fill="#FFFFFF" fontSize="14" fontFamily="Inter, sans-serif" fontWeight="700">2</text>
                      <text x="45" y="124" fill="#FFFFFF" fontSize="14" fontFamily="Inter, sans-serif" fontWeight="700">1</text>
                      <text x="99" y="124" fill="#FFFFFF" fontSize="14" fontFamily="Inter, sans-serif" fontWeight="700">1</text>
                    </svg>
                  </div>
                </div>

                <div className={`shrink-0 flex flex-col gap-2 rounded-xl border-2 px-4 py-3 transition-colors ${
                  splitHint ? 'border-rose-400 bg-rose-950/60' : 'border-slate-600 bg-slate-800'
                }`}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={toggleRootSplit}
                        className="space-btn rounded-lg bg-slate-900 hover:bg-sky-400 text-sky-300 hover:text-slate-950 font-body font-bold text-sm md:text-base px-4 py-2 border-2 border-sky-400 cursor-pointer inline-flex items-center gap-1.5"
                      >
                        <span>Simbol</span>
                        <MathSqrt>n</MathSqrt>
                      </button>
                      <span className="font-body font-semibold text-sm md:text-base text-white">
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
                        widthClass="w-18"
                      />
                      <span className="font-body font-bold text-base text-white">?</span>
                    </div>

                    <button
                      type="button"
                      onClick={handleSplitSubmit}
                      className="space-btn rounded-xl bg-sky-400 hover:bg-white text-slate-950 font-ui text-sm md:text-base px-6 py-2.5 font-extrabold tracking-wider cursor-pointer"
                    >
                      PERIKSA JAWABAN
                    </button>
                  </div>

                  {splitHint && (
                    <div className="flex items-start gap-2 font-body text-sm md:text-base text-white font-medium border-t border-rose-400/40 pt-2">
                      <HelpCircle className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" />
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
              <div className="w-full h-full flex flex-col justify-between gap-2.5 min-h-0">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 shrink-0 bg-slate-800 border border-slate-600 rounded-xl px-4 py-2">
                  <div>
                    <h2 className="font-heading text-base md:text-lg text-white font-bold">
                      Perbandingan Trigonometri Sudut 30° dan 60° — Tahap 2
                    </h2>
                    <p className="font-body text-sm text-slate-100 mt-0.5">
                      Isi panjang sisi tegak <strong className="text-amber-300">(?)</strong> lalu lengkapi <span className="text-sky-300 font-bold">sin(60°)</span>, <span className="text-emerald-300 font-bold">cos(30°)</span>, dan <span className="text-amber-300 font-bold">cos(60°)</span>.
                    </p>
                  </div>
                  <div className="font-tech text-xs text-sky-200 bg-slate-950 border border-sky-400/50 px-3 py-1 rounded-lg shrink-0 self-start sm:self-center">
                    KOTAK AKTIF: <strong className="uppercase">{activeS3060Field}</strong>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch flex-1 min-h-0">
                  {/* KIRI: SEGITIGA SIKU-SIKU 30°-60°-90° */}
                  <div className="lg:col-span-4 flex flex-col items-center justify-between bg-slate-800/90 border border-slate-600 rounded-xl p-3.5 relative">
                    <span className="self-start font-tech text-xs text-slate-200">DIAGRAM 02B // 30°–60°–90°</span>

                    <div className="relative flex-1 flex items-center justify-center w-full min-h-0">
                      <svg viewBox="0 0 120 124" className="w-40 h-40 md:w-48 md:h-48">
                        <polygon points="16,106 88,106 88,14" fill="rgba(56, 189, 248, 0.25)" stroke="#38BDF8" strokeWidth="2.4" />
                        <rect x="77" y="95" width="11" height="11" fill="none" stroke="#38BDF8" strokeWidth="1.6" />
                        {/* Busur juring 60° dengan label di dalam */}
                        <path d="M 16 106 L 48 106 A 32 32 0 0 0 35.7 80.8 Z" fill="rgba(56,189,248,0.22)" stroke="#38BDF8" strokeWidth="1.6" />
                        <text x="23" y="100" fill="#FFFFFF" fontSize="8" fontFamily="Inter, sans-serif" fontWeight="700">60°</text>
                        {/* Busur juring 30° dengan label di dalam */}
                        <path d="M 88 14 L 67 40.8 A 34 34 0 0 0 88 48 Z" fill="rgba(251,191,36,0.22)" stroke="#FBBF24" strokeWidth="1.6" />
                        <text x="72" y="39" fill="#FFFFFF" fontSize="8" fontFamily="Inter, sans-serif" fontWeight="700">30°</text>
                        <text x="41" y="55" fill="#FFFFFF" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="700">2</text>
                        <text x="49" y="120" fill="#FFFFFF" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="700">1</text>
                        <text x="96" y="64" fill="#FDE68A" fontSize="14" fontFamily="Inter, sans-serif" fontWeight="800">?</text>
                      </svg>
                    </div>

                    <div className="w-full flex items-center justify-between gap-2 bg-slate-950 border border-slate-600 rounded-xl px-3.5 py-2">
                      <span className="font-body text-sm md:text-base text-white font-semibold">Panjang sisi tegak (?):</span>
                      <RadicalInput
                        inputRef={(el) => { s3060InputRefs.current.tegak = el; }}
                        value={s3060Answers.tegak}
                        onFocus={() => setActiveS3060Field('tegak')}
                        onChange={(v) => updateS3060Field('tegak', v)}
                        isActive={activeS3060Field === 'tegak'}
                        status={s3060Status.tegak}
                        placeholder="?"
                        widthClass="w-18"
                      />
                    </div>
                  </div>

                  {/* KANAN: 4 PERSAMAAN */}
                  <div className="lg:col-span-8 flex flex-col justify-center gap-2 bg-slate-800/90 border border-slate-600 rounded-xl p-3.5 relative">
                    {/* Baris 1: sin(30°) = 1/2 (Contoh) */}
                    <div className="bg-slate-950/90 border-l-4 border-slate-400 rounded-r-xl px-3.5 py-2 flex items-center gap-3 font-body text-sm md:text-base text-white">
                      <span className="font-ui font-bold text-slate-200 w-24">sin(30°) =</span>
                      <MathFraction top="Depan" bottom="Miring" lineClassName="border-slate-300" />
                      <span className="font-bold">=</span>
                      <MathFraction top="1" bottom="2" lineClassName="border-slate-300" />
                      <span className="ml-auto font-tech text-xs text-slate-300 hidden sm:inline">CONTOH</span>
                    </div>

                    {/* Baris 2: sin(60°) */}
                    <div className="bg-slate-950 border-l-4 border-sky-400 rounded-r-xl px-3.5 py-2 flex flex-wrap items-center gap-2.5 font-body text-sm md:text-base text-white">
                      <span className="font-ui font-bold text-sky-300 w-24">sin(60°) =</span>
                      <MathFraction top="Depan" bottom="Miring" lineClassName="border-white" />
                      <span className="font-bold">=</span>
                      <div className="inline-flex flex-col items-center leading-none">
                        <RadicalInput
                          inputRef={(el) => { s3060InputRefs.current.sin60Num1 = el; }}
                          value={s3060Answers.sin60Num1}
                          onFocus={() => setActiveS3060Field('sin60Num1')}
                          onChange={(v) => updateS3060Field('sin60Num1', v)}
                          isActive={activeS3060Field === 'sin60Num1'}
                          status={s3060Status.sin60Num1}
                          widthClass="w-14"
                        />
                        <span className="w-full border-t-[1.8px] border-white mt-1"></span>
                        <span className="pt-1 font-bold">2</span>
                      </div>
                      <span className="font-bold">=</span>
                      <div className="inline-flex items-center gap-2">
                        <div className="inline-flex flex-col items-center leading-none gap-1">
                          <RadicalInput
                            inputRef={(el) => { s3060InputRefs.current.sin60FracNum = el; }}
                            value={s3060Answers.sin60FracNum}
                            onFocus={() => setActiveS3060Field('sin60FracNum')}
                            onChange={(v) => updateS3060Field('sin60FracNum', v)}
                            isActive={activeS3060Field === 'sin60FracNum'}
                            status={s3060Status.sin60FracNum}
                            widthClass="w-12"
                          />
                          <span className="w-full border-t-[1.8px] border-white"></span>
                          <RadicalInput
                            inputRef={(el) => { s3060InputRefs.current.sin60FracDen = el; }}
                            value={s3060Answers.sin60FracDen}
                            onFocus={() => setActiveS3060Field('sin60FracDen')}
                            onChange={(v) => updateS3060Field('sin60FracDen', v)}
                            isActive={activeS3060Field === 'sin60FracDen'}
                            status={s3060Status.sin60FracDen}
                            widthClass="w-12"
                          />
                        </div>
                        <RadicalInput
                          inputRef={(el) => { s3060InputRefs.current.sin60CoefRad = el; }}
                          value={s3060Answers.sin60CoefRad}
                          onFocus={() => setActiveS3060Field('sin60CoefRad')}
                          onChange={(v) => updateS3060Field('sin60CoefRad', v)}
                          isActive={activeS3060Field === 'sin60CoefRad'}
                          status={s3060Status.sin60CoefRad}
                          widthClass="w-14"
                        />
                      </div>
                    </div>

                    {/* Baris 3: cos(30°) */}
                    <div className="bg-slate-950 border-l-4 border-emerald-400 rounded-r-xl px-3.5 py-2 flex flex-wrap items-center gap-2.5 font-body text-sm md:text-base text-white">
                      <span className="font-ui font-bold text-emerald-300 w-24">cos(30°) =</span>
                      <MathFraction top="Samping" bottom="Miring" lineClassName="border-white" />
                      <span className="font-bold">=</span>
                      <div className="inline-flex flex-col items-center leading-none gap-1">
                        <RadicalInput
                          inputRef={(el) => { s3060InputRefs.current.cos30Num1 = el; }}
                          value={s3060Answers.cos30Num1}
                          onFocus={() => setActiveS3060Field('cos30Num1')}
                          onChange={(v) => updateS3060Field('cos30Num1', v)}
                          isActive={activeS3060Field === 'cos30Num1'}
                          status={s3060Status.cos30Num1}
                          widthClass="w-14"
                        />
                        <span className="w-full border-t-[1.8px] border-white"></span>
                        <RadicalInput
                          inputRef={(el) => { s3060InputRefs.current.cos30Den1 = el; }}
                          value={s3060Answers.cos30Den1}
                          onFocus={() => setActiveS3060Field('cos30Den1')}
                          onChange={(v) => updateS3060Field('cos30Den1', v)}
                          isActive={activeS3060Field === 'cos30Den1'}
                          status={s3060Status.cos30Den1}
                          widthClass="w-14"
                        />
                      </div>
                      <span className="font-bold">=</span>
                      <div className="inline-flex items-center gap-2">
                        <div className="inline-flex flex-col items-center leading-none gap-1">
                          <RadicalInput
                            inputRef={(el) => { s3060InputRefs.current.cos30FracNum = el; }}
                            value={s3060Answers.cos30FracNum}
                            onFocus={() => setActiveS3060Field('cos30FracNum')}
                            onChange={(v) => updateS3060Field('cos30FracNum', v)}
                            isActive={activeS3060Field === 'cos30FracNum'}
                            status={s3060Status.cos30FracNum}
                            widthClass="w-12"
                          />
                          <span className="w-full border-t-[1.8px] border-white"></span>
                          <RadicalInput
                            inputRef={(el) => { s3060InputRefs.current.cos30FracDen = el; }}
                            value={s3060Answers.cos30FracDen}
                            onFocus={() => setActiveS3060Field('cos30FracDen')}
                            onChange={(v) => updateS3060Field('cos30FracDen', v)}
                            isActive={activeS3060Field === 'cos30FracDen'}
                            status={s3060Status.cos30FracDen}
                            widthClass="w-12"
                          />
                        </div>
                        <RadicalInput
                          inputRef={(el) => { s3060InputRefs.current.cos30CoefRad = el; }}
                          value={s3060Answers.cos30CoefRad}
                          onFocus={() => setActiveS3060Field('cos30CoefRad')}
                          onChange={(v) => updateS3060Field('cos30CoefRad', v)}
                          isActive={activeS3060Field === 'cos30CoefRad'}
                          status={s3060Status.cos30CoefRad}
                          widthClass="w-14"
                        />
                      </div>
                    </div>

                    {/* Baris 4: cos(60°) */}
                    <div className="bg-slate-950 border-l-4 border-amber-400 rounded-r-xl px-3.5 py-2 flex flex-wrap items-center gap-2.5 font-body text-sm md:text-base text-white">
                      <span className="font-ui font-bold text-amber-300 w-24">cos(60°) =</span>
                      <MathFraction top="Samping" bottom="Miring" lineClassName="border-white" />
                      <span className="font-bold">=</span>
                      <div className="inline-flex flex-col items-center leading-none gap-1">
                        <RadicalInput
                          inputRef={(el) => { s3060InputRefs.current.cos60Num = el; }}
                          value={s3060Answers.cos60Num}
                          onFocus={() => setActiveS3060Field('cos60Num')}
                          onChange={(v) => updateS3060Field('cos60Num', v)}
                          isActive={activeS3060Field === 'cos60Num'}
                          status={s3060Status.cos60Num}
                          widthClass="w-12"
                        />
                        <span className="w-full border-t-[1.8px] border-white"></span>
                        <RadicalInput
                          inputRef={(el) => { s3060InputRefs.current.cos60Den = el; }}
                          value={s3060Answers.cos60Den}
                          onFocus={() => setActiveS3060Field('cos60Den')}
                          onChange={(v) => updateS3060Field('cos60Den', v)}
                          isActive={activeS3060Field === 'cos60Den'}
                          status={s3060Status.cos60Den}
                          widthClass="w-12"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* BARIS KONTROL & BANTUAN */}
                <div className={`shrink-0 flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 px-4 py-2 transition-colors ${
                  s3060Hint ? 'border-rose-400 bg-rose-950/60' : 'border-slate-600 bg-slate-800'
                }`}>
                  <div className="flex items-center gap-3 flex-1 min-w-[240px]">
                    <button
                      type="button"
                      onClick={toggleRootS3060}
                      className="space-btn rounded-lg shrink-0 bg-slate-900 hover:bg-sky-400 text-sky-300 hover:text-slate-950 font-body font-bold text-sm md:text-base px-4 py-1.5 border-2 border-sky-400 cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <span>Simbol</span>
                      <MathSqrt>n</MathSqrt>
                    </button>
                    {s3060Hint ? (
                      <div className="flex items-start gap-2 font-body text-sm text-white font-medium leading-snug">
                        <HelpCircle className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" />
                        <span>{s3060Hint}</span>
                      </div>
                    ) : (
                      <span className="font-body text-sm text-slate-200">
                        Perhatikan posisi sudut 30° dan 60° untuk menentukan sisi Depan dan Samping.
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleS3060Submit}
                    className="space-btn rounded-xl shrink-0 bg-sky-400 hover:bg-white text-slate-950 font-ui text-sm md:text-base px-6 py-2 font-extrabold tracking-wider cursor-pointer"
                  >
                    PERIKSA JAWABAN
                  </button>
                </div>
              </div>
            )}

            {/* ================================================================= */}
            {/* HOLOGRAM 3: TABEL SUDUT ISTIMEWA                                  */}
            {/* ================================================================= */}
            {currentScene.materiType === 'tabel' && (
              <div className="w-full max-w-4xl flex flex-col items-center">
                <p className="font-tech text-xs tracking-[0.2em] text-sky-300 mb-1">ARSIP REFERENSI AEGIS</p>
                <h2 className="font-heading text-xl md:text-2xl text-white font-bold mb-4 pb-2 border-b border-slate-600 text-center">
                  Tabel Nilai Sudut Istimewa
                </h2>
                <div className="w-full overflow-x-auto border-2 border-slate-600 bg-slate-950 rounded-xl shadow-xl">
                  <table className="w-full min-w-[540px] border-collapse text-base md:text-lg">
                    <thead>
                      <tr className="bg-slate-800 text-sky-300 font-heading">
                        <th className="border-b-2 border-r border-slate-600 p-3.5">θ</th>
                        <th className="border-b-2 border-r border-slate-600 p-3.5">0°</th>
                        <th className="border-b-2 border-r border-slate-600 p-3.5">30°</th>
                        <th className="border-b-2 border-r border-slate-600 p-3.5">45°</th>
                        <th className="border-b-2 border-r border-slate-600 p-3.5">60°</th>
                        <th className="border-b-2 border-slate-600 p-3.5">90°</th>
                      </tr>
                    </thead>
                    <tbody className="text-center font-body text-white font-semibold">
                      <tr className="hover:bg-slate-900 transition-colors">
                        <td className="border-b border-r border-slate-700 p-3.5 font-ui font-bold text-sky-300">sin θ</td>
                        <td className="border-b border-r border-slate-700 p-3.5">0</td>
                        <td className="border-b border-r border-slate-700 p-3.5"><MathFraction top="1" bottom="2" lineClassName="border-white" /></td>
                        <td className="border-b border-r border-slate-700 p-3.5"><MathFraction top={<MathSqrt>2</MathSqrt>} bottom="2" lineClassName="border-white" /></td>
                        <td className="border-b border-r border-slate-700 p-3.5"><MathFraction top={<MathSqrt>3</MathSqrt>} bottom="2" lineClassName="border-white" /></td>
                        <td className="border-b border-slate-700 p-3.5">1</td>
                      </tr>
                      <tr className="hover:bg-slate-900 transition-colors">
                        <td className="border-r border-slate-700 p-3.5 font-ui font-bold text-amber-300">cos θ</td>
                        <td className="border-r border-slate-700 p-3.5">1</td>
                        <td className="border-r border-slate-700 p-3.5"><MathFraction top={<MathSqrt>3</MathSqrt>} bottom="2" lineClassName="border-white" /></td>
                        <td className="border-r border-slate-700 p-3.5"><MathFraction top={<MathSqrt>2</MathSqrt>} bottom="2" lineClassName="border-white" /></td>
                        <td className="border-r border-slate-700 p-3.5"><MathFraction top="1" bottom="2" lineClassName="border-white" /></td>
                        <td className="p-3.5">0</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <button onClick={advanceStory} className="space-btn rounded-xl mt-5 px-8 py-3 bg-sky-400 hover:bg-white text-slate-950 font-ui font-extrabold text-sm md:text-base tracking-wider flex items-center gap-2 cursor-pointer">
                  LANJUTKAN <ChevronRight className="w-5 h-5"/>
                </button>
              </div>
            )}

            {/* ================================================================= */}
            {/* HOLOGRAM 4: RUMUS CEPAT (DENGAN n KECIL)                          */}
            {/* ================================================================= */}
            {currentScene.materiType === 'cheatcode' && (
              <div className="w-full max-w-3xl flex flex-col items-center">
                <p className="font-tech text-xs tracking-[0.2em] text-sky-300 mb-1">ARSIP REFERENSI AEGIS</p>
                <h2 className="font-heading text-xl md:text-2xl text-white font-bold mb-4 pb-2 border-b border-slate-600 text-center">
                  Pola Cepat Sinus dan Kosinus
                </h2>
                <div className="w-full p-6 bg-slate-950 border-2 border-slate-600 rounded-2xl text-center shadow-xl">
                  <h3 className="font-heading text-2xl md:text-3xl text-white mb-3 flex items-center justify-center gap-3">
                    Rumus Pola: <MathFraction top={<MathSqrt>n</MathSqrt>} bottom="2" lineClassName="border-sky-400" />
                  </h3>
                  <p className="font-body text-base text-slate-100 mb-5">
                    Untuk sudut θ = 0°, 30°, 45°, 60°, 90°, substitusikan nilai <strong className="text-sky-300">n</strong> secara berurutan:
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4 text-base">
                    <div className="border-l-4 border-sky-400 bg-slate-900 rounded-r-xl p-4 text-left">
                      <p className="font-ui font-bold text-sky-300 text-lg mb-1">sin θ</p>
                      <p className="font-body font-semibold text-white">n = 0, 1, 2, 3, 4</p>
                    </div>
                    <div className="border-l-4 border-amber-400 bg-slate-900 rounded-r-xl p-4 text-left">
                      <p className="font-ui font-bold text-amber-300 text-lg mb-1">cos θ</p>
                      <p className="font-body font-semibold text-white">n = 4, 3, 2, 1, 0</p>
                    </div>
                  </div>
                </div>
                <button onClick={advanceStory} className="space-btn rounded-xl mt-5 px-8 py-3 bg-sky-400 hover:bg-white text-slate-950 font-ui font-extrabold text-sm md:text-base tracking-wider flex items-center gap-2 cursor-pointer">
                  LANJUTKAN <ChevronRight className="w-5 h-5"/>
                </button>
              </div>
            )}

            {/* ================================================================= */}
            {/* HOLOGRAM 5: BIDANG KOORDINAT EMPAT KUADRAN (BESAR & SANGAT JELAS) */}
            {/* ================================================================= */}
            {currentScene.materiType === 'kuadran' && (
              <div className="w-full max-w-5xl flex flex-col items-center justify-between gap-2.5">
                <div className="text-center">
                  <h2 className="font-heading text-lg md:text-2xl text-white font-bold">
                    Tanda Fungsi Trigonometri di Empat Kuadran
                  </h2>
                </div>

                {/* BIDANG KOORDINAT KARTESIUS YANG DIPERBESAR DENGAN GARIS SUMBU X & Y TEGAS */}
                <div className="relative w-full h-[300px] md:h-[330px] border-2 border-slate-500 rounded-2xl overflow-hidden bg-slate-950 shadow-2xl">
                  {/* Kisi koordinat halus */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.1)_1px,transparent_1px)] bg-[size:32px_32px]"></div>

                  {/* SVG Garis Sumbu X dan Sumbu Y Tebal Lengkap dengan Panah */}
                  <svg viewBox="0 0 800 320" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none">
                    {/* Garis Sumbu Y (Vertikal) */}
                    <line x1="400" y1="14" x2="400" y2="306" stroke="#38BDF8" strokeWidth="3" />
                    {/* Panah Atas & Bawah Sumbu Y */}
                    <polygon points="400,6 393,20 407,20" fill="#38BDF8" />
                    <polygon points="400,314 393,300 407,300" fill="#38BDF8" />

                    {/* Garis Sumbu X (Horizontal) */}
                    <line x1="16" y1="160" x2="784" y2="160" stroke="#38BDF8" strokeWidth="3" />
                    {/* Panah Kiri & Kanan Sumbu X */}
                    <polygon points="792,160 778,153 778,167" fill="#38BDF8" />
                    <polygon points="8,160 22,153 22,167" fill="#38BDF8" />

                    {/* Titik Pusat Asal O(0,0) */}
                    <circle cx="400" cy="160" r="5" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2" />
                  </svg>

                  {/* Label Sumbu Y & Sumbu X yang Besar dan Jelas */}
                  <div className="absolute top-2 left-1/2 translate-x-3 bg-slate-900 border border-sky-400 px-2.5 py-0.5 rounded-md font-heading font-bold text-xs md:text-sm text-sky-300 shadow">
                    Sumbu y (+)
                  </div>
                  <div className="absolute bottom-2 left-1/2 translate-x-3 bg-slate-900 border border-slate-600 px-2.5 py-0.5 rounded-md font-heading font-bold text-xs text-slate-200 shadow">
                    Sumbu y (−)
                  </div>
                  <div className="absolute right-3 top-1/2 -translate-y-9 bg-slate-900 border border-sky-400 px-2.5 py-0.5 rounded-md font-heading font-bold text-xs md:text-sm text-sky-300 shadow">
                    Sumbu x (+)
                  </div>
                  <div className="absolute left-3 top-1/2 -translate-y-9 bg-slate-900 border border-slate-600 px-2.5 py-0.5 rounded-md font-heading font-bold text-xs text-slate-200 shadow">
                    Sumbu x (−)
                  </div>
                  <div className="absolute left-1/2 top-1/2 translate-x-2 translate-y-1.5 font-heading font-bold text-xs text-white bg-slate-900/90 px-1.5 rounded">
                    O(0,0)
                  </div>

                  {/* KUADRAN II (Kiri Atas) */}
                  <div className="absolute top-4 left-4 md:left-8 w-[41%] md:w-[39%] rounded-xl border-2 border-sky-400/70 bg-slate-900/95 p-3 md:p-3.5 shadow-lg">
                    <div className="flex flex-wrap items-center justify-between gap-1 border-b border-slate-700 pb-1 mb-1.5">
                      <span className="text-sky-300 font-heading font-bold text-xs md:text-sm">KUADRAN II</span>
                      <span className="font-tech text-xs text-white bg-slate-800 px-2 py-0.5 rounded">90° &lt; θ &lt; 180°</span>
                    </div>
                    <p className="font-body text-xs md:text-sm text-white leading-snug">
                      <strong className="text-emerald-300">sin positif</strong>; cos dan tan negatif
                    </p>
                    <p className="font-body font-bold text-xs md:text-sm text-sky-200 mt-1">
                      θ = 180° − α
                    </p>
                  </div>

                  {/* KUADRAN I (Kanan Atas) */}
                  <div className="absolute top-4 right-4 md:right-8 w-[41%] md:w-[39%] rounded-xl border-2 border-emerald-400/70 bg-slate-900/95 p-3 md:p-3.5 shadow-lg">
                    <div className="flex flex-wrap items-center justify-between gap-1 border-b border-slate-700 pb-1 mb-1.5">
                      <span className="text-emerald-300 font-heading font-bold text-xs md:text-sm">KUADRAN I</span>
                      <span className="font-tech text-xs text-white bg-slate-800 px-2 py-0.5 rounded">0° &lt; θ &lt; 90°</span>
                    </div>
                    <p className="font-body text-xs md:text-sm text-white leading-snug">
                      <strong className="text-emerald-300">sin, cos, tan semua positif</strong>
                    </p>
                    <p className="font-body font-bold text-xs md:text-sm text-emerald-200 mt-1">
                      θ = α
                    </p>
                  </div>

                  {/* KUADRAN III (Kiri Bawah) */}
                  <div className="absolute bottom-4 left-4 md:left-8 w-[41%] md:w-[39%] rounded-xl border-2 border-amber-400/70 bg-slate-900/95 p-3 md:p-3.5 shadow-lg">
                    <div className="flex flex-wrap items-center justify-between gap-1 border-b border-slate-700 pb-1 mb-1.5">
                      <span className="text-amber-300 font-heading font-bold text-xs md:text-sm">KUADRAN III</span>
                      <span className="font-tech text-xs text-white bg-slate-800 px-2 py-0.5 rounded">180° &lt; θ &lt; 270°</span>
                    </div>
                    <p className="font-body text-xs md:text-sm text-white leading-snug">
                      <strong className="text-emerald-300">tan positif</strong>; sin dan cos negatif
                    </p>
                    <p className="font-body font-bold text-xs md:text-sm text-amber-200 mt-1">
                      θ = 180° + α
                    </p>
                  </div>

                  {/* KUADRAN IV (Kanan Bawah) */}
                  <div className="absolute bottom-4 right-4 md:right-8 w-[41%] md:w-[39%] rounded-xl border-2 border-fuchsia-400/70 bg-slate-900/95 p-3 md:p-3.5 shadow-lg">
                    <div className="flex flex-wrap items-center justify-between gap-1 border-b border-slate-700 pb-1 mb-1.5">
                      <span className="text-fuchsia-300 font-heading font-bold text-xs md:text-sm">KUADRAN IV</span>
                      <span className="font-tech text-xs text-white bg-slate-800 px-2 py-0.5 rounded">270° &lt; θ &lt; 360°</span>
                    </div>
                    <p className="font-body text-xs md:text-sm text-white leading-snug">
                      <strong className="text-emerald-300">cos positif</strong>; sin dan tan negatif
                    </p>
                    <p className="font-body font-bold text-xs md:text-sm text-fuchsia-200 mt-1">
                      θ = 360° − α
                    </p>
                  </div>
                </div>

                <p className="font-body text-xs md:text-sm text-white bg-slate-800 border border-slate-600 px-4 py-2 rounded-xl text-center">
                  <strong className="text-sky-300">α</strong> adalah sudut acuan dengan <strong className="text-white">0° &lt; α &lt; 90°</strong>. Sudut yang terletak tepat pada sumbu koordinat bukan bagian dari kuadran.
                </p>

                <button onClick={advanceStory} className="space-btn rounded-xl px-8 py-2.5 bg-sky-400 hover:bg-white text-slate-950 font-ui font-extrabold text-sm md:text-base tracking-wider flex items-center gap-2 cursor-pointer">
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
  // TAMPILAN SIMULASI RADAR (KONTRAS TINGGI + GARIS TARGET MERAH MENYALA)
  // ==========================================================================
  if (currentScene.type === 'simulation') {
    const rad = (angle * Math.PI) / 180;
    const tipX = 50 + 44 * Math.cos(rad);
    const tipY = 50 - 44 * Math.sin(rad);

    return (
      <div className="w-screen h-screen space-bg text-white flex flex-col relative overflow-hidden select-none font-body">
        <SpaceCyberStyles />
        <div className="absolute inset-0 space-grid-subtle pointer-events-none"></div>
        
        <header className="relative z-10 shrink-0 px-4 py-3 md:px-7 border-b border-slate-700 bg-slate-900/95 backdrop-blur-xl flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center transition-colors ${
              scanStatusAlert
                ? 'border-rose-400 bg-rose-950 text-rose-300'
                : 'border-sky-400 bg-slate-800 text-sky-300'
            }`}>
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-heading font-bold text-base md:text-lg text-white tracking-wider uppercase">
                PEMANTAU SINYAL RADAR TRIGOVERSE
              </h1>
              <p className="text-xs md:text-sm text-sky-300 font-tech uppercase">
                STATUS MISI: {isSimulationComplete ? 'SELESAI' : 'PEMINDAIAN AKTIF'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5" aria-label="Kemajuan sasaran radar">
            <span className="font-tech text-xs md:text-sm text-slate-200 hidden sm:inline">SASARAN TERKUNCI:</span>
            {radarTargets.map((t, i) => (
              <div
                key={i}
                title={`Sasaran ${t.name}: ${t.found ? 'ditemukan' : 'belum ditemukan'}`}
                className={`w-4 h-4 rounded-full border-2 transition-all ${
                  t.found
                    ? 'border-emerald-300 bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)]'
                    : 'border-slate-500 bg-slate-800'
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
          <section className={`bg-slate-900/95 rounded-2xl p-4 md:p-5 flex flex-col justify-between items-center border-2 transition-colors relative overflow-hidden ${
            scanStatusAlert
              ? 'border-rose-400'
              : 'border-slate-700'
          }`}>
            <div className="w-full flex items-center justify-between">
              <h2 className="font-ui font-bold text-sm md:text-base text-sky-300 tracking-wider uppercase">PENGATUR SUDUT θ</h2>
              <span className="font-body text-sm md:text-base font-bold text-white bg-slate-950 px-3.5 py-1 rounded-lg border border-slate-600">
                {mode.toLowerCase()}({angle}°) = <MathText text={formatTrigValue(mode, angle)} />
              </span>
            </div>

            {scanStatusAlert && (
              <div className="mt-1.5 px-3.5 py-1 rounded-lg bg-rose-950 border border-rose-400 text-rose-200 font-ui font-bold text-xs md:text-sm">
                Sinyal belum tepat — periksa bantuan di panel kanan
              </div>
            )}
            
            <div className={`relative w-48 h-48 md:w-56 md:h-56 rounded-full border-2 flex items-center justify-center my-auto transition-colors bg-slate-950 ${
              scanStatusAlert
                ? 'border-rose-400'
                : 'border-sky-400/70'
            }`}>
              <div className="absolute w-36 h-36 md:w-44 md:h-44 rounded-full border border-slate-700" />
              <div className="absolute w-24 h-24 md:w-28 md:h-28 rounded-full border border-slate-700" />
              
              <span className="absolute right-2 top-1/2 -translate-y-1/2 font-tech text-xs font-bold text-white">0°</span>
              <span className="absolute top-1.5 left-1/2 -translate-x-1/2 font-tech text-xs font-bold text-white">90°</span>
              <span className="absolute left-2 top-1/2 -translate-y-1/2 font-tech text-xs font-bold text-white">180°</span>
              <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 font-tech text-xs font-bold text-white">270°</span>

              <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none">
                <line x1="6" y1="50" x2="94" y2="50" stroke="rgba(148,163,184,0.35)" strokeWidth="0.8" />
                <line x1="50" y1="6" x2="50" y2="94" stroke="rgba(148,163,184,0.35)" strokeWidth="0.8" />
                <line
                  x1={tipX}
                  y1="50"
                  x2={tipX}
                  y2={tipY}
                  stroke={mode === 'SIN' ? '#38BDF8' : 'rgba(56,189,248,0.25)'}
                  strokeWidth={mode === 'SIN' ? '2.4' : '1'}
                  strokeDasharray={mode === 'SIN' ? undefined : '2,2'}
                />
                <line
                  x1="50"
                  y1={tipY}
                  x2={tipX}
                  y2={tipY}
                  stroke={mode === 'COS' ? '#FBBF24' : 'rgba(251,191,36,0.25)'}
                  strokeWidth={mode === 'COS' ? '2.4' : '1'}
                  strokeDasharray={mode === 'COS' ? undefined : '2,2'}
                />
                <line
                  x1="50"
                  y1="50"
                  x2={tipX}
                  y2={tipY}
                  stroke={mode === 'SIN' ? '#38BDF8' : '#FBBF24'}
                  strokeWidth="2"
                />
                <circle
                  cx={tipX}
                  cy={tipY}
                  r="3.5"
                  fill={mode === 'SIN' ? '#38BDF8' : '#FBBF24'}
                />
              </svg>
              
              <div className="relative z-20 w-16 h-16 flex items-center justify-center bg-slate-900 rounded-full border-2 border-sky-400">
                <div className="text-base md:text-lg font-extrabold font-heading text-white">{angle}°</div>
              </div>
            </div>

            <div className="w-full space-y-2.5">
              <div className="flex items-center justify-between font-tech text-xs md:text-sm text-slate-200">
                <span>0°</span><span className="text-sky-300 font-bold">GESER BESAR SUDUT θ</span><span>360°</span>
              </div>
              <input 
                type="range" min="0" max="360" step="1" 
                value={angle} 
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setAngle(Number(e.target.value));
                  if (scanStatusAlert) setScanStatusAlert(false);
                }} 
                className="w-full accent-sky-400 cursor-pointer" 
                disabled={isSimulationComplete} 
              />
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMode('SIN');
                    setScanStatusAlert(false);
                    setScanHintMsg(null);
                    setScanStatusMsg('Mode grafik sin(θ) aktif. Sesuaikan sudut θ lalu tekan Pindai Sinyal.');
                  }}
                  className={`space-btn rounded-xl flex-1 py-2.5 font-ui text-sm md:text-base font-extrabold border-2 cursor-pointer ${
                    mode === 'SIN'
                      ? 'bg-sky-400 border-sky-300 text-slate-950'
                      : 'bg-slate-950 border-slate-600 text-slate-200 hover:border-sky-400 hover:text-white'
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
                  className={`space-btn rounded-xl flex-1 py-2.5 font-ui text-sm md:text-base font-extrabold border-2 cursor-pointer ${
                    mode === 'COS'
                      ? 'bg-amber-400 border-amber-300 text-slate-950'
                      : 'bg-slate-950 border-slate-600 text-slate-200 hover:border-amber-400 hover:text-white'
                  }`}
                >
                  cos(θ)
                </button>
              </div>
            </div>
          </section>

          {/* PANEL GRAFIK SINYAL */}
          <section className={`bg-slate-900/95 rounded-2xl border-2 flex flex-col p-4 md:p-5 transition-colors relative overflow-hidden min-h-0 ${
            scanStatusAlert
              ? 'border-rose-400'
              : 'border-slate-700'
          }`}>
            <div className="flex items-center justify-between gap-2 mb-1">
              <h2 className="font-ui font-bold text-white text-base md:text-lg tracking-wide uppercase">GRAFIK SINYAL RADAR</h2>
              <span className={`font-tech text-xs md:text-sm font-bold px-3 py-0.5 rounded-lg border ${
                mode === 'SIN'
                  ? 'border-sky-400 text-sky-200 bg-sky-950'
                  : 'border-amber-400 text-amber-200 bg-amber-950'
              }`}>
                y = {mode.toLowerCase()}(θ)
              </span>
            </div>
            <p className="text-sm md:text-base font-body text-white mb-2.5">
              Target ({currentTarget ? currentTarget.name : 'SELESAI'}):{' '}
              {isSimulationComplete ? (
                'Semua sasaran telah ditemukan.'
              ) : (
                <>
                  Pilih fungsi dan sudut agar{' '}
                  <span className="text-rose-300 font-bold">
                    <MathText text={currentTarget?.mathText ?? ''} />
                  </span>
                </>
              )}
            </p>
            
            <div className="flex-1 w-full bg-slate-950 border-2 border-slate-700 rounded-xl relative overflow-hidden min-h-0">
               <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block"></canvas>
            </div>
            
            <div className={`mt-3 p-3.5 rounded-xl flex flex-col gap-2 transition-colors border-2 ${
              isSimulationComplete
                ? 'bg-emerald-950/80 border-emerald-400'
                : scanStatusAlert
                  ? 'bg-rose-950/70 border-rose-400'
                  : 'bg-slate-950 border-slate-700'
            }`}>
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className={`text-xs font-tech font-bold tracking-wider ${scanStatusAlert ? 'text-rose-300' : 'text-slate-300'}`}>
                    {scanStatusAlert ? 'PERINGATAN PEMINDAIAN' : 'STATUS PEMINDAIAN'}
                  </p>
                  <p className="text-sm md:text-base font-body font-semibold text-white mt-0.5">
                    {isSimulationComplete ? 'Semua koordinat ranjau berhasil direkam.' : scanStatusMsg}
                  </p>
                </div>
                
                {!isSimulationComplete ? (
                  <button onClick={handleScan} className="space-btn rounded-xl shrink-0 px-5 py-2.5 bg-rose-500 hover:bg-rose-400 text-white font-ui font-extrabold text-sm md:text-base flex items-center gap-2 cursor-pointer">
                    <Target className="w-5 h-5"/> PINDAI SINYAL
                  </button>
                ) : (
                  <button onClick={advanceStory} className="space-btn rounded-xl shrink-0 px-6 py-2.5 bg-emerald-400 hover:bg-white text-slate-950 font-ui font-extrabold text-sm md:text-base flex items-center gap-1.5 cursor-pointer">
                    LANJUTKAN <ChevronRight className="w-5 h-5" />
                  </button>
                )}
              </div>

              {scanHintMsg && !isSimulationComplete && (
                <div className="flex items-start gap-2 font-body text-sm text-white font-medium border-t border-rose-400/40 pt-2 leading-relaxed">
                  <HelpCircle className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" />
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
    <div className="w-screen h-screen relative overflow-hidden space-bg text-white flex flex-col justify-between p-6 select-none">
      <SpaceCyberStyles />
      <div className="absolute inset-0 space-grid-subtle pointer-events-none" />

      <header className="relative z-10 flex items-center justify-between border-b border-slate-700 pb-3">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/map')} className="space-btn rounded-lg cursor-pointer px-3.5 py-2 bg-slate-900 border border-slate-600 hover:border-sky-400 text-white flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /><span className="text-xs md:text-sm font-ui font-bold hidden sm:inline">PETA SEKTOR</span>
          </button>
          <ShieldAlert className="w-6 h-6 text-rose-400 animate-pulse hidden md:block" />
          <h1 className="font-heading font-bold text-base md:text-xl text-white">AMBIL ALIH KILANG!</h1>
        </div>
      </header>

      <main className="relative z-10 max-w-3xl mx-auto w-full my-auto space-y-6">
        <div className="bg-slate-900/95 border-2 border-rose-400/60 rounded-2xl p-6 md:p-8 shadow-2xl">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-heading font-bold text-rose-300 text-lg md:text-xl">SISTEM INDUK KASTOLAN V.3</h2>
            <span className="font-tech text-sm md:text-base text-rose-300 font-bold">INTEGRITAS: {bossHp}%</span>
          </div>

          <div className="w-full h-3.5 bg-slate-950 rounded-full overflow-hidden border border-slate-700 mb-6">
            <div style={{ width: `${bossHp}%` }} className="h-full bg-rose-500 transition-all duration-500" />
          </div>

          {bossHp > 0 ? (
            <div>
              <p className="font-body text-base md:text-lg text-white leading-relaxed mb-5">{question.prompt}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
                {question.options.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => {
                      setSelectedAnswer(opt.id);
                      setFeedback(null);
                    }}
                    className={`space-btn rounded-xl cursor-pointer p-4 border-2 text-left text-sm md:text-base font-body font-semibold ${
                      selectedAnswer === opt.id
                        ? 'border-sky-400 bg-sky-950 text-white'
                        : 'border-slate-600 bg-slate-950 text-slate-100 hover:border-sky-400/60'
                    }`}
                  >
                    <MathText text={opt.text} />
                  </button>
                ))}
              </div>
              {feedback && (
                <div className={`p-4 rounded-xl text-sm md:text-base font-body mb-4 border-2 flex items-start gap-2.5 ${
                  feedback.includes('BERHASIL')
                    ? 'bg-emerald-950 border-emerald-400 text-white'
                    : 'bg-rose-950 border-rose-400 text-white'
                }`}>
                  <HelpCircle className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" />
                  <span>{feedback}</span>
                </div>
              )}
              <button
                onClick={handleAttack}
                disabled={selectedAnswer === null}
                className="space-btn rounded-xl cursor-pointer w-full py-3.5 bg-sky-400 hover:bg-white disabled:opacity-50 text-slate-950 font-ui font-extrabold text-sm md:text-base tracking-wider"
              >
                EKSEKUSI PEMULIHAN
              </button>
            </div>
          ) : (
            <div className="text-center py-6 space-y-4">
              <h3 className="font-heading font-bold text-2xl text-emerald-300">PROGRAM PERUSAK BERHASIL DIBERSIHKAN!</h3>
              <button onClick={() => navigate('/quotes')} className="space-btn rounded-xl cursor-pointer px-8 py-3 bg-sky-400 text-slate-950 font-ui font-extrabold flex items-center justify-center mx-auto gap-2">
                LIHAT KESIMPULAN <ChevronRight className="w-5 h-5" />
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
    <div className="w-screen h-screen relative overflow-hidden space-bg text-white flex flex-col justify-between p-6 select-none">
      <SpaceCyberStyles />
      <div className="absolute inset-0 space-grid-subtle pointer-events-none" />

      <header className="relative z-10 flex items-center justify-between border-b border-slate-700 pb-3">
        <div className="flex items-center gap-2 text-sky-300 font-heading text-sm md:text-base">
          <Sparkles className="w-5 h-5" />
          <span>PENUTUP MISI // MISI SELESAI</span>
        </div>
        <button
          onClick={() => navigate('/menu')}
          className="space-btn rounded-lg cursor-pointer px-4 py-2 bg-slate-900 border border-slate-600 hover:border-sky-400 text-xs md:text-sm font-ui font-bold text-white flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" /> MENU UTAMA
        </button>
      </header>

      <main className="relative z-10 max-w-2xl mx-auto w-full text-center my-auto bg-slate-900/95 border-2 border-slate-700 rounded-3xl p-8 md:p-12 shadow-2xl">
        <div className="w-16 h-16 rounded-full bg-slate-800 border-2 border-sky-400 flex items-center justify-center mx-auto mb-6 text-sky-300">
          <Award className="w-8 h-8" />
        </div>

        <blockquote className="font-heading text-xl sm:text-2xl md:text-3xl font-bold text-white leading-snug mb-6">
          &ldquo;Matematika bukanlah tentang angka, rumus, atau komputasi; matematika adalah tentang pemahaman.&rdquo;
        </blockquote>

        <cite className="block font-ui text-base md:text-lg text-sky-300 font-bold mb-6 not-italic">
          — William Paul Thurston (Peraih Medali Fields)
        </cite>

        <p className="font-body text-base text-slate-200 max-w-lg mx-auto leading-relaxed mb-8">
          Dengan menguasai trigonometri, kamu tidak hanya memecahkan soal ujian sekolah—kamu menguasai bahasa yang digunakan para insinyur, pelaut, dan penjelajah antariksa untuk mengubah dunia.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={handlePlayAgain}
            className="space-btn rounded-xl cursor-pointer w-full sm:w-auto px-7 py-3.5 bg-sky-400 hover:bg-white text-slate-950 font-ui text-sm font-extrabold tracking-wider uppercase"
          >
            MAIN LAGI DARI AWAL
          </button>
          <button
            onClick={() => navigate('/menu')}
            className="space-btn rounded-xl cursor-pointer w-full sm:w-auto px-7 py-3.5 bg-slate-950 hover:bg-slate-800 border-2 border-slate-600 text-white font-ui text-sm font-bold tracking-wider uppercase"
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
    <div className="w-screen h-screen relative overflow-hidden space-bg text-white flex flex-col justify-between p-6 select-none">
      <SpaceCyberStyles />
      <div className="absolute inset-0 space-grid-subtle pointer-events-none" />

      <header className="relative z-10 flex items-center justify-between border-b border-slate-700 pb-3">
        <div className="flex items-center gap-2">
          <button onClick={() => navigate('/')} className="space-btn rounded-lg cursor-pointer p-2 bg-slate-900 border border-slate-600 hover:border-sky-400 text-sky-300 mr-2">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <span className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-pulse" />
          <span className="font-heading font-bold text-white text-base md:text-lg tracking-wider">PUSAT TRIGOVERSE</span>
        </div>
        <span className="font-tech text-xs md:text-sm text-slate-200 hidden sm:block">AKADEMI OCEANIC // KONTROL NAVIGASI</span>
      </header>

      <main className="relative z-10 max-w-md mx-auto w-full my-auto space-y-3.5">
        <div className="text-center mb-6">
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-white uppercase mb-1">
            MENU UTAMA
          </h1>
          <p className="font-body text-base text-slate-200">Pilih modul operasional Trigoverse</p>
        </div>

        <button
          onClick={() => navigate('/')}
          className="space-btn rounded-xl cursor-pointer w-full p-4 bg-slate-900 hover:bg-slate-800 border-2 border-slate-600 hover:border-sky-400 text-left font-ui text-base font-bold flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <Play className="w-5 h-5 text-sky-400 group-hover:scale-110 transition-transform" />
            <span>HALAMAN PEMBUKA</span>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-sky-400" />
        </button>

        <button
          onClick={() => navigate('/intro')}
          className="space-btn rounded-xl cursor-pointer w-full p-4 bg-slate-900 hover:bg-slate-800 border-2 border-slate-600 hover:border-sky-400 text-left font-ui text-base font-bold flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <Terminal className="w-5 h-5 text-sky-400 group-hover:scale-110 transition-transform" />
            <span>PENGANTAR CERITA INTERAKTIF</span>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-sky-400" />
        </button>

        <button
          onClick={() => navigate('/confirmation')}
          className="space-btn rounded-xl cursor-pointer w-full p-4 bg-slate-900 hover:bg-slate-800 border-2 border-slate-600 hover:border-sky-400 text-left font-ui text-base font-bold flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <ShieldAlert className="w-5 h-5 text-sky-400 group-hover:scale-110 transition-transform" />
            <span>KONFIRMASI MISI</span>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-sky-400" />
        </button>

        <button
          onClick={() => navigate('/map')}
          className="space-btn rounded-xl cursor-pointer w-full p-4 bg-slate-900 hover:bg-slate-800 border-2 border-slate-600 hover:border-sky-400 text-left font-ui text-base font-bold flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-sky-400 group-hover:scale-110 transition-transform" />
            <span>PETA SEKTOR KILANG</span>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-sky-400" />
        </button>

        <button
          onClick={() => navigate('/boss')}
          className="space-btn rounded-xl cursor-pointer w-full p-4 bg-slate-900 hover:bg-rose-950 border-2 border-rose-400/60 hover:border-rose-400 text-left font-ui text-base font-bold flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <Cpu className="w-5 h-5 text-rose-400 group-hover:scale-110 transition-transform" />
            <span className="text-rose-200">PERTARUNGAN PUNCAK: KASTOLAN</span>
          </div>
          <ChevronRight className="w-5 h-5 text-rose-400" />
        </button>
      </main>

      <footer className="relative z-10 text-center text-xs md:text-sm font-tech text-slate-300">
        TRIGOVERSE 2026 // MEDIA PEMBELAJARAN INTERAKTIF TRIGONOMETRI
      </footer>
    </div>
  );
};
