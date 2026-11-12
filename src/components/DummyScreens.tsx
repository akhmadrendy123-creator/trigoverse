import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  ShieldAlert, MapPin, Award, ArrowLeft, Play, Cpu, CheckCircle2, 
  ChevronRight, Terminal, Radio, Sparkles, Target, Activity, 
  Lock, User, TrendingUp, Factory, ScanFace, LineChart 
} from 'lucide-react';
import { calculateTrigRadar } from '../utils/trigoverse';

/**
 * 1. ConfirmationScreen (/confirmation)
 */
export const ConfirmationScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="w-screen h-screen bg-slate-950 relative overflow-hidden select-none font-sans text-slate-200 flex flex-col">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none"></div>
      </div>

      <header className="relative z-10 w-full px-6 py-5 md:px-12 md:py-8 flex justify-between items-start border-b border-cyan-500/20 bg-slate-950/30 backdrop-blur-sm shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-3 md:gap-4">
          <button
            onClick={() => navigate('/intro')}
            className="p-2 md:p-2.5 rounded-lg bg-slate-900 border border-cyan-500/40 text-cyan-400 hover:bg-cyan-500 hover:text-slate-900 transition-colors cursor-pointer shadow-[0_0_10px_rgba(6,182,212,0.2)] mr-1 md:mr-2"
          >
            <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" />
          </button>
          
          <div className="w-10 h-10 md:w-12 md:h-12 rounded bg-cyan-950/50 border border-cyan-500/40 flex items-center justify-center relative overflow-hidden">
            <ShieldAlert className="w-5 h-5 md:w-6 md:h-6 text-cyan-400 z-10" />
            <div className="absolute inset-0 bg-cyan-400/20 animate-pulse"></div>
          </div>
          <div>
            <h2 className="font-orbitron font-bold text-cyan-400 tracking-wider text-sm md:text-lg">AEGIS COMMAND</h2>
            <div className="font-mono text-[10px] md:text-xs text-slate-400 flex items-center gap-2 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              SECURE CONNECTION ESTABLISHED
            </div>
          </div>
        </div>
        
        <div className="text-right hidden sm:block">
          <div className="font-mono text-[10px] md:text-xs text-slate-500 mb-1 tracking-widest">LOCAL SYS. TIME</div>
          <div className="font-orbitron text-cyan-300/70 tracking-widest text-sm md:text-base">
            2026.11.10 // 06:03:00
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1 flex items-center px-6 md:px-16 lg:px-24">
        <div className="max-w-4xl w-full flex flex-col gap-6 md:gap-8 animate-[fadeInLeft_1s_ease-out]">
          <div className="flex items-center gap-4">
            <span className="px-3 py-1.5 bg-red-500/10 border border-red-500/30 text-red-400 font-mono text-[10px] md:text-xs tracking-[0.2em] font-bold rounded flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span> OMEGA CLEARANCE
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
              className="relative flex items-stretch bg-slate-900 border border-cyan-500 hover:border-cyan-300 text-cyan-400 hover:text-slate-900 overflow-hidden transition-all duration-300 cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.2)] active:scale-95"
            >
              <div className="absolute inset-0 bg-cyan-400 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300 ease-out z-0"></div>
              <div className="relative z-10 flex items-center">
                <div className="px-6 py-4 md:px-10 md:py-5 font-orbitron font-bold text-base md:text-2xl tracking-[0.2em]">START MISSION</div>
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

/**
 * 2. LevelMap (/map)
 */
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
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.08)_1px,transparent_1px)] bg-[size:30px_30px] opacity-70"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] rounded-[100%] bg-[radial-gradient(ellipse,rgba(6,182,212,0.07)_0%,transparent_60%)]"></div>
      </div>

      <div className="absolute top-4 left-4 right-4 md:top-8 md:left-8 md:right-8 flex justify-between items-start z-20 pointer-events-none">
        <div className="flex flex-col gap-2">
          <button 
            onClick={() => navigate('/confirmation')}
            className="pointer-events-auto px-4 py-2 bg-cyan-950/40 border-l-4 border-cyan-500 text-cyan-300 hover:text-white text-xs font-bold font-orbitron tracking-widest flex items-center gap-2 backdrop-blur-md transition-all hover:bg-cyan-500/20 hover:pl-6 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> KEMBALI KE BRIEFING
          </button>
          <div className="pointer-events-auto mt-2">
            <button onClick={resetProgress} className="px-2 py-1 bg-red-950/50 border border-red-900/50 text-red-500/50 hover:text-red-400 hover:border-red-500 text-[9px] font-mono rounded cursor-pointer transition-all">
              [DEV: RESET PROGRESS]
            </button>
          </div>
        </div>

        <div className="text-right hidden sm:flex flex-col items-end gap-1">
          <div className="flex gap-4 font-mono text-[9px] text-cyan-600 tracking-widest">
            <span>DATA FITTS</span>
            <span>MHL MAP 23.918 TM</span>
            <span>01.08 SYNC</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-[1px] w-20 bg-cyan-500/30"></div>
            <span className="font-orbitron font-bold text-cyan-400 text-sm tracking-widest">OCEANIC TACTICAL</span>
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
              const NodeIcon = isUnlocked ? node.icon : Lock;
              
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
                    className={`relative group flex flex-col items-center justify-center outline-none ${!isUnlocked ? 'cursor-not-allowed' : 'cursor-pointer'}`}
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
           <span className="font-mono text-[9px] text-cyan-600 tracking-widest">SYSTEM DECRYPTION PROGRESS</span>
        </div>

        <div className={`font-mono text-[10px] md:text-xs px-4 py-2 border rounded backdrop-blur-md animate-pulse
          ${progress === 4 ? 'bg-red-950/60 border-red-500/50 text-red-400' : 'bg-cyan-950/60 border-cyan-500/50 text-cyan-400'}
        `}>
          {progress === 4 ? 'WARNING: KASTOLAN MAINFRAME DETECTED!' : 'STATUS: MENUNGGU PENYELESAIAN SEKTOR...'}
        </div>
      </div>
    </div>
  );
};

/**
 * 3. StoryLevel (/story/:id)
 */
export const StoryLevel: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [phase, setPhase] = useState<'STORY' | 'MATERI' | 'SIMULATION'>('STORY');
  const [dialogueIdx, setDialogueIdx] = useState(0);
  const [materiIdx, setMateriIdx] = useState(0);

  const [angle, setAngle] = useState<number>(0);
  const [mode, setMode] = useState<'SIN' | 'COS'>('SIN');
  const [solved, setSolved] = useState<boolean>(false);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  // DATA CERITA (MENGGUNAKAN INISIAL KODE, BUKAN GAMBAR)
  const storyDialogues = [
    {
      speaker: 'MIKAEL',
      initials: 'MK',
      theme: 'border-cyan-500 text-cyan-400 shadow-[0_0_20px_#06b6d4]',
      text: 'Misi kita sangat penting untuk pasokan energi negara kita... Ada apa, El? Kenapa radarnya tiba-tiba berbunyi?',
    },
    {
      speaker: 'KAELA',
      initials: 'KL',
      theme: 'border-fuchsia-500 text-fuchsia-400 shadow-[0_0_20px_#d946ef]',
      text: 'Radar kita mendeteksi ada ranjau laut. Tapi kita belum tahu kedalaman pastinya. Kita harus memanfaatkan Radar Sudut Istimewa dan memasukkan sudutnya secara manual!',
    },
    {
      speaker: 'MIKAEL',
      initials: 'MK',
      theme: 'border-cyan-500 text-cyan-400 shadow-[0_0_20px_#06b6d4]',
      text: 'Kenapa radar baru bisa mendeteksinya secara manual? Ada apa dengan sudut-sudut tersebut?',
    }
  ];

  // DATA MATERI HOLOGRAM
  const materiSlides = [
    {
      title: "SUDUT ISTIMEWA",
      content: (
        <div className="space-y-4">
          <p className="text-slate-300 text-sm leading-relaxed">
            Sudut Istimewa adalah sudut yang nilai sin, cos, dan tan-nya berupa bilangan eksak (bukan desimal acak).
            Sudut dasar ini meliputi: <strong className="text-goldenYellow">0°, 30°, 45°, 60°, dan 90°</strong>.
          </p>
          <div className="grid grid-cols-6 gap-2 text-center text-xs font-mono bg-slate-900/50 p-4 rounded-xl border border-cyan-500/30">
            <div className="font-bold text-cyan-400">Sudut (θ)</div>
            <div>0°</div><div>30°</div><div>45°</div><div>60°</div><div>90°</div>
            <div className="font-bold text-cyan-400">Sin</div>
            <div>0</div><div>1/2</div><div>1/2√2</div><div>1/2√3</div><div>1</div>
            <div className="font-bold text-cyan-400">Cos</div>
            <div>1</div><div>1/2√3</div><div>1/2√2</div><div>1/2</div><div>0</div>
          </div>
        </div>
      )
    },
    {
      title: "CHEAT CODE: POLA 1/2√N",
      content: (
        <div className="space-y-4 text-center">
          <p className="text-slate-300 text-sm">
            Untuk menghafalnya dengan cepat, gunakan pola <strong className="text-neonMagenta text-lg font-orbitron">1/2√N</strong>
          </p>
          <div className="flex flex-col gap-2 font-mono text-xs text-slate-400 bg-slate-900/80 p-4 rounded-lg border border-neonMagenta/40">
            <div className="flex justify-between items-center border-b border-slate-700 pb-2">
              <span className="text-cyan-400">UNTUK SIN (N Naik)</span>
              <span className="text-white">N = 0, 1, 2, 3, 4</span>
            </div>
            <div className="flex justify-between items-center pt-2">
              <span className="text-goldenYellow">UNTUK COS (N Turun)</span>
              <span className="text-white">N = 4, 3, 2, 1, 0</span>
            </div>
          </div>
          <p className="text-xs text-slate-400 italic mt-2">
            Contoh Sin 30°: Berada di urutan kedua (N=1). Maka 1/2√1 = 1/2.
          </p>
        </div>
      )
    },
    {
      title: "KUADRAN TRIGONOMETRI",
      content: (
        <div className="space-y-3 text-xs md:text-sm text-slate-300">
          <p>Jika sudut lebih dari 90°, kita gunakan relasi Kuadran (I - IV):</p>
          <div className="grid grid-cols-2 gap-3 text-center font-mono">
            <div className="p-3 border border-cyan-500/40 rounded bg-cyan-950/30">
              <strong className="text-cyan-300 block mb-1">KUADRAN I (0-90°)</strong>
              SEMUA POSITIF
            </div>
            <div className="p-3 border border-neonMagenta/40 rounded bg-fuchsia-950/30">
              <strong className="text-neonMagenta block mb-1">KUADRAN II (90-180°)</strong>
              HANYA SINUS (+) <br/> Rumus: (180° - α)
            </div>
            <div className="p-3 border border-goldenYellow/40 rounded bg-yellow-950/30">
              <strong className="text-goldenYellow block mb-1">KUADRAN III (180-270°)</strong>
              HANYA TANGEN (+) <br/> Rumus: (180° + α)
            </div>
            <div className="p-3 border border-emerald-500/40 rounded bg-emerald-950/30">
              <strong className="text-emerald-400 block mb-1">KUADRAN IV (270-360°)</strong>
              HANYA KOSINUS (+) <br/> Rumus: (360° - α)
            </div>
          </div>
        </div>
      )
    }
  ];

  // LOGIKA CANVAS GRAFIK
  React.useEffect(() => {
    if (phase !== 'SIMULATION' || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width = canvas.offsetWidth;
    const h = canvas.height = canvas.offsetHeight;
    const pad = 30;

    ctx.clearRect(0, 0, w, h);

    const targetY = h/2 - (0.5 * (h/2 - pad));
    ctx.beginPath();
    ctx.moveTo(pad, targetY);
    ctx.lineTo(w - pad, targetY);
    ctx.strokeStyle = 'rgba(239, 68, 68, 0.5)'; 
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.stroke();

    ctx.fillStyle = 'rgba(239, 68, 68, 0.8)';
    ctx.font = '10px Orbitron';
    ctx.fillText('TARGET: k = 0.5', w - 120, targetY - 8);
    ctx.setLineDash([]); 

    ctx.beginPath();
    ctx.moveTo(pad, pad); ctx.lineTo(pad, h - pad); 
    ctx.moveTo(pad, h/2); ctx.lineTo(w - pad, h/2); 
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.beginPath();
    for (let x = 0; x <= 360; x += 2) {
      const rad = (x * Math.PI) / 180;
      const val = mode === 'SIN' ? Math.sin(rad) : Math.cos(rad);
      
      const plotX = pad + (x / 360) * (w - 2 * pad);
      const plotY = h/2 - (val * (h/2 - pad));

      if (x === 0) ctx.moveTo(plotX, plotY);
      else ctx.lineTo(plotX, plotY);
    }
    ctx.strokeStyle = mode === 'SIN' ? '#00EDFF' : '#F0C100';
    ctx.lineWidth = 3;
    ctx.shadowBlur = 10;
    ctx.shadowColor = mode === 'SIN' ? '#00EDFF' : '#F0C100';
    ctx.stroke();
    ctx.shadowBlur = 0; 

    const currentRad = (angle * Math.PI) / 180;
    const currentVal = mode === 'SIN' ? Math.sin(currentRad) : Math.cos(currentRad);
    const pointX = pad + (angle / 360) * (w - 2 * pad);
    const pointY = h/2 - (currentVal * (h/2 - pad));

    ctx.beginPath();
    ctx.moveTo(pointX, h/2);
    ctx.lineTo(pointX, pointY);
    ctx.strokeStyle = '#10B981'; 
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(pointX, pointY, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#10B981';
    ctx.fill();
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#10B981';
    ctx.stroke();

    if (mode === 'SIN' && (angle === 30 || angle === 150)) {
       setSolved(true);
       if(Number(localStorage.getItem('trigoverse_progress') || 1) < 2) {
         localStorage.setItem('trigoverse_progress', '2');
       }
    }
  }, [angle, mode, phase]);

  // FASE 1: STORY
  if (phase === 'STORY') {
    const currentStory = storyDialogues[dialogueIdx];
    return (
      <div className="w-screen h-screen relative bg-slate-950 text-white flex flex-col justify-end p-6 select-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_#0f172a_0%,_#020617_100%)] z-0"></div>
        <div className="relative z-10 w-full max-w-4xl mx-auto flex items-end gap-4 md:gap-6 mb-8">
          
          {/* AVATAR DENGAN KODE / INITIALS (BUKAN GAMBAR) */}
          <div className={`w-20 h-20 md:w-32 md:h-32 rounded-full border-[3px] md:border-4 bg-slate-950 flex items-center justify-center font-orbitron font-black text-3xl md:text-5xl flex-shrink-0 transition-all ${currentStory.theme}`}>
            {currentStory.initials}
          </div>

          <div className="flex-1 bg-slate-900/90 backdrop-blur-md p-6 rounded-2xl border border-cyan-500/50 shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
            <h3 className="font-orbitron font-bold text-cyan-400 tracking-widest text-sm md:text-lg mb-2">{currentStory.speaker}</h3>
            <p className="font-rajdhani text-base md:text-xl text-slate-200 leading-relaxed">{currentStory.text}</p>
            <div className="mt-4 text-right">
              <button 
                onClick={() => {
                  if (dialogueIdx < storyDialogues.length - 1) setDialogueIdx(prev => prev + 1);
                  else setPhase('MATERI');
                }}
                className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-orbitron text-xs tracking-wider rounded transition-colors cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.4)]"
              >
                LANJUT &gt;&gt;
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // FASE 2: MATERI
  if (phase === 'MATERI') {
    const slide = materiSlides[materiIdx];
    return (
      <div className="w-screen h-screen relative bg-slate-950 text-white flex flex-col items-center justify-center p-6 select-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#0f172a_0%,_#020617_100%)] z-0 pointer-events-none"></div>
        <div className="relative z-10 w-full max-w-3xl bg-slate-900/60 backdrop-blur-xl border border-cyan-400/50 rounded-3xl p-8 shadow-[0_0_50px_rgba(6,182,212,0.2)]">
          <div className="flex items-center gap-3 mb-6 border-b border-cyan-500/30 pb-4">
            <Cpu className="w-6 h-6 text-cyan-400 animate-pulse" />
            <h2 className="font-orbitron text-xl md:text-2xl font-bold text-cyan-400 tracking-widest">{slide.title}</h2>
          </div>
          <div className="min-h-[200px] flex items-center justify-center">{slide.content}</div>
          <div className="flex justify-between items-center mt-8 border-t border-cyan-500/30 pt-4">
            <span className="font-mono text-xs text-slate-500">DATABASE OCEANIC: {materiIdx + 1} / {materiSlides.length}</span>
            <button 
              onClick={() => {
                if (materiIdx < materiSlides.length - 1) setMateriIdx(prev => prev + 1);
                else setPhase('SIMULATION');
              }}
              className="px-6 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-orbitron font-bold text-xs tracking-widest rounded-lg transition-colors flex items-center gap-2 shadow-[0_0_15px_#06b6d4] cursor-pointer"
            >
              {materiIdx < materiSlides.length - 1 ? 'MEMAHAMI, LANJUT' : 'MULAI SIMULASI RADAR'} <ChevronRight className="w-4 h-4"/>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // FASE 3: SIMULASI RADAR
  const specialAngles = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360];

  return (
    <div className="w-screen h-screen bg-[#090A1A] text-white flex flex-col relative overflow-hidden select-none font-rajdhani">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(0,237,255,0.05)_0%,_transparent_80%),linear-gradient(to_bottom,_rgba(9,10,26,0.95),_rgba(1,1,1,0.98))] z-0"></div>
      
      <header className="relative z-10 p-4 border-b border-[#00EDFF]/30 bg-black/60 backdrop-blur-md flex justify-between items-center shadow-[0_0_15px_rgba(0,237,255,0.15)]">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/map')} className="p-2 rounded bg-slate-900 border border-[#00EDFF]/40 text-[#00EDFF] hover:bg-[#00EDFF] hover:text-black transition cursor-pointer">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="font-orbitron font-bold text-sm md:text-xl text-[#00EDFF] tracking-wider flex items-center gap-2">
              TRIGOVERSE <span className="text-[10px] bg-[#00EDFF]/20 px-2 py-0.5 rounded border border-[#00EDFF]">SEKTOR 1</span>
            </h1>
            <p className="text-[10px] md:text-xs text-slate-400 font-mono">PEMINDAI SONAR RANJAU AEGIS OCEAN-X</p>
          </div>
        </div>
        <div className="hidden sm:block px-3 py-1.5 bg-black/60 rounded border border-slate-700 text-xs font-mono">
          STATUS: <span className={solved ? "text-emerald-400 animate-pulse" : "text-[#00EDFF] animate-pulse"}>{solved ? 'TARGET TERKUNCI' : 'MENELUSURI...'}</span>
        </div>
      </header>

      <main className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 md:p-6 items-stretch">
        <section className="lg:col-span-5 bg-black/75 border border-[#00EDFF]/30 rounded-xl p-5 flex flex-col items-center shadow-[0_0_15px_rgba(0,237,255,0.1)]">
          <div className="w-full flex justify-between items-center mb-4">
            <h2 className="font-orbitron text-xs text-slate-300 tracking-wider">KONTROL RADAR SUDUT (θ)</h2>
          </div>
          <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full border-2 border-[#00EDFF]/50 bg-slate-950 flex items-center justify-center mb-6 shadow-[0_0_25px_rgba(0,237,255,0.2)]">
            <div className="absolute inset-0 rounded-full border border-dashed border-[#00EDFF]/30 animate-[spin_10s_linear_infinite]"></div>
            <div className="absolute inset-0 border-t border-b border-[#00EDFF]/20 top-1/2 -translate-y-1/2" />
            <div className="absolute inset-0 border-l border-r border-[#00EDFF]/20 left-1/2 -translate-x-1/2" />
            <div style={{ transform: `rotate(-${angle}deg)` }} className="absolute w-1/2 h-[2px] bg-gradient-to-r from-transparent to-[#F0C100] left-1/2 origin-left transition-transform duration-200 z-10">
              <div className="absolute right-0 -top-1.5 w-3 h-3 rounded-full bg-[#F0C100] shadow-[0_0_12px_#F0C100]" />
            </div>
            <div className="absolute z-20 text-center bg-black/60 rounded-full p-4 backdrop-blur-sm border border-slate-800">
              <div className="text-3xl md:text-4xl font-black font-orbitron text-[#00EDFF] drop-shadow-[0_0_8px_#00EDFF]">{angle}°</div>
            </div>
          </div>
          <div className="w-full mb-4 px-4">
             <input type="range" min="0" max="360" step="1" value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="w-full accent-[#00EDFF] cursor-pointer" />
          </div>
          <div className="w-full">
            <p className="text-[10px] font-mono text-slate-500 mb-2 text-center">SNAP SUDUT ISTIMEWA:</p>
            <div className="flex flex-wrap gap-1.5 justify-center">
              {specialAngles.map((a) => (
                <button key={a} onClick={() => setAngle(a)} className={`cursor-pointer px-2 py-1 text-xs rounded border font-mono transition-colors ${angle === a ? 'bg-[#F0C100] text-black border-[#F0C100]' : 'bg-slate-900 text-slate-400 border-slate-700 hover:border-[#00EDFF]'}`}>
                  {a}°
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="lg:col-span-7 flex flex-col gap-4">
          <div className="flex gap-2 w-full">
             <button onClick={() => setMode('SIN')} className={`cursor-pointer flex-1 py-2 font-orbitron font-bold text-sm rounded-lg transition-colors ${mode === 'SIN' ? 'bg-[#00EDFF] text-black shadow-[0_0_15px_#00EDFF]' : 'bg-slate-900 text-slate-500 border border-slate-700'}`}>GRAFIK SIN (y)</button>
             <button onClick={() => setMode('COS')} className={`cursor-pointer flex-1 py-2 font-orbitron font-bold text-sm rounded-lg transition-colors ${mode === 'COS' ? 'bg-[#F0C100] text-black shadow-[0_0_15px_#F0C100]' : 'bg-slate-900 text-slate-500 border border-slate-700'}`}>GRAFIK COS (x)</button>
          </div>
          <div className="flex-1 min-h-[250px] bg-black/90 rounded-xl border border-slate-800 p-2 relative overflow-hidden flex items-center justify-center">
             <canvas ref={canvasRef} className="w-full h-full block absolute inset-0"></canvas>
          </div>
          <div className={`p-4 rounded-xl border flex items-center justify-between transition-all ${solved ? 'bg-emerald-950/80 border-emerald-500' : 'bg-slate-900/90 border-slate-700'}`}>
            <div>
              <p className="text-xs font-mono text-slate-400">{solved ? 'MISI SELESAI' : 'MISI: TEMUKAN RANJAU (NILAI 0.5)'}</p>
              <p className={`text-sm md:text-base font-orbitron font-bold ${solved ? 'text-emerald-400' : 'text-white'}`}>
                {solved ? 'Ranjau berhasil dilacak dan diamankan!' : 'Putar dial hingga menyentuh garis merah.'}
              </p>
            </div>
            {solved && (
              <button onClick={() => navigate('/map')} className="cursor-pointer px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-orbitron text-xs rounded-lg flex items-center gap-2 shadow-[0_0_15px_#10B981]">
                KEMBALI KE PETA <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

/**
 * 4. BossStage (/boss)
 */
export const BossStage: React.FC = () => {
  const navigate = useNavigate();
  const [bossHp, setBossHp] = useState<number>(100);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const question = {
    prompt: "Malware Kastolan mengunci katup turbin: Jika tan(θ) = 1 pada kuadran I, berapa nilai sudut θ?",
    options: [
      { id: 1, text: "30° (sin 30° = 0.5)", correct: false },
      { id: 2, text: "45° (sin 45° = cos 45°)", correct: true },
      { id: 3, text: "60° (tan 60° = √3)", correct: false },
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
      <div className="absolute inset-0 bg-[radial-gradient(#ef4444_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />

      <header className="relative z-10 flex items-center justify-between border-b border-red-900/60 pb-3">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/map')} className="cursor-pointer p-1.5 rounded-lg border border-red-700 hover:border-red-400 text-red-300 transition-colors flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /><span className="text-xs font-mono hidden sm:inline">PETA</span>
          </button>
          <ShieldAlert className="w-6 h-6 text-red-500 animate-pulse hidden md:block" />
          <h1 className="font-orbitron font-bold text-sm md:text-xl text-red-400">AMBIL ALIH KILANG!</h1>
        </div>
      </header>

      <main className="relative z-10 max-w-3xl mx-auto w-full my-auto space-y-6">
        <div className="bg-black/70 border border-red-500/50 rounded-2xl p-6 backdrop-blur-md shadow-[0_0_40px_rgba(239,68,68,0.3)]">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-orbitron font-bold text-red-300 text-lg">AI ROOT OVERLORD: KASTOLAN V.3</h2>
            <span className="font-mono text-sm text-red-400 font-bold">HP: {bossHp}%</span>
          </div>

          <div className="w-full h-4 bg-slate-900 rounded-full overflow-hidden border border-red-900 mb-6">
            <div style={{ width: `${bossHp}%` }} className="h-full bg-gradient-to-r from-red-600 via-rose-500 to-amber-500 transition-all duration-500" />
          </div>

          {bossHp > 0 ? (
            <div>
              <p className="font-rajdhani text-lg text-slate-200 mb-4">{question.prompt}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {question.options.map((opt) => (
                  <button key={opt.id} onClick={() => setSelectedAnswer(opt.id)} className={`cursor-pointer p-3.5 rounded-xl border text-left text-sm font-mono transition-all ${selectedAnswer === opt.id ? 'border-cyan-400 bg-cyan-950/80 text-cyan-200' : 'border-slate-800 bg-slate-900/60'}`}>
                    {opt.text}
                  </button>
                ))}
              </div>
              {feedback && (
                <div className={`p-3 rounded-lg text-sm font-mono mb-4 ${feedback.includes('BERHASIL') ? 'bg-emerald-950 text-emerald-300' : 'bg-red-950 text-red-300'}`}>{feedback}</div>
              )}
              <button onClick={handleAttack} disabled={selectedAnswer === null} className="cursor-pointer w-full py-3 bg-red-600 hover:bg-red-500 text-white font-orbitron font-bold text-sm rounded-xl transition-all">EKSEKUSI PEMULIHAN</button>
            </div>
          ) : (
            <div className="text-center py-6 space-y-4">
              <h3 className="font-orbitron font-bold text-2xl text-emerald-300">MALWARE DIBERSIHKAN!</h3>
              <button onClick={() => navigate('/quotes')} className="cursor-pointer px-8 py-3 bg-cyan-500 text-slate-950 font-orbitron font-bold rounded-xl flex items-center justify-center mx-auto gap-2">
                LIHAT KESIMPULAN <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

/**
 * 5. EndQuotes (/quotes)
 */
export const EndQuotes: React.FC = () => {
  const navigate = useNavigate();

  const handlePlayAgain = () => {
    localStorage.setItem('trigoverse_progress', '1');
    navigate('/');
  };

  return (
    <div className="w-screen h-screen relative overflow-hidden bg-[radial-gradient(ellipse_at_center,_#1e1b4b_0%,_#090d16_60%,_#020617_100%)] text-white flex flex-col justify-between p-6 select-none">
      <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:32px_32px] opacity-20 pointer-events-none" />

      <header className="relative z-10 flex items-center justify-between border-b border-indigo-900/60 pb-3">
        <div className="flex items-center gap-2 text-cyan-400 font-orbitron text-sm">
          <Sparkles className="w-4 h-4" />
          <span>DEBRIEFING AKHIR // MISI SELESAI</span>
        </div>
        <button
          onClick={() => navigate('/menu')}
          className="cursor-pointer px-3.5 py-1.5 rounded-lg border border-slate-700 hover:border-cyan-400 text-xs font-mono text-slate-300 transition-colors flex items-center gap-2"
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
          — William Paul Thurston (Peraih Fields Medal)
        </cite>

        <p className="font-rajdhani text-sm sm:text-base text-slate-400 max-w-lg mx-auto leading-relaxed mb-8">
          Dengan menguasai trigonometri, kamu tidak hanya memecahkan soal ujian sekolah—kamu menguasai bahasa yang digunakan para insinyur, navigator maritim, dan penjelajah antariksa untuk mengubah dunia.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={handlePlayAgain}
            className="cursor-pointer w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-orbitron text-xs font-bold tracking-wider uppercase rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all"
          >
            MAIN LAGI DARI AWAL
          </button>
          <button
            onClick={() => navigate('/menu')}
            className="cursor-pointer w-full sm:w-auto px-6 py-3 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-orbitron text-xs font-bold tracking-wider uppercase rounded-xl transition-all"
          >
            MENU UTAMA
          </button>
        </div>
      </main>
    </div>
  );
};

/**
 * 6. MainMenu (/menu)
 */
export const MainMenu: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="w-screen h-screen relative overflow-hidden bg-[radial-gradient(ellipse_at_center,_#0b132b_0%,_#020617_100%)] text-white flex flex-col justify-between p-6 select-none">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e915_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e915_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <header className="relative z-10 flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <button onClick={() => navigate('/')} className="cursor-pointer p-1.5 rounded-lg border border-slate-700 hover:border-cyan-400 text-slate-300 transition-colors mr-2">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
          <span className="font-orbitron font-bold text-white text-base tracking-wider">TRIGOVERSE HUB</span>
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
          className="cursor-pointer w-full p-4 rounded-xl bg-slate-900/90 hover:bg-cyan-950/80 border border-cyan-500/40 hover:border-cyan-400 text-left font-orbitron text-sm font-bold flex items-center justify-between shadow-lg transition-all group"
        >
          <div className="flex items-center gap-3">
            <Play className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span>HALAMAN DEPAN (SPLASH)</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-400" />
        </button>

        <button
          onClick={() => navigate('/intro')}
          className="cursor-pointer w-full p-4 rounded-xl bg-slate-900/90 hover:bg-cyan-950/80 border border-cyan-500/40 hover:border-cyan-400 text-left font-orbitron text-sm font-bold flex items-center justify-between shadow-lg transition-all group"
        >
          <div className="flex items-center gap-3">
            <Terminal className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span>INTRO CERITA VISUAL NOVEL</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-400" />
        </button>

        <button
          onClick={() => navigate('/confirmation')}
          className="cursor-pointer w-full p-4 rounded-xl bg-slate-900/90 hover:bg-cyan-950/80 border border-cyan-500/40 hover:border-cyan-400 text-left font-orbitron text-sm font-bold flex items-center justify-between shadow-lg transition-all group"
        >
          <div className="flex items-center gap-3">
            <ShieldAlert className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span>KONFIRMASI MISI</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-400" />
        </button>

        <button
          onClick={() => navigate('/map')}
          className="cursor-pointer w-full p-4 rounded-xl bg-slate-900/90 hover:bg-cyan-950/80 border border-cyan-500/40 hover:border-cyan-400 text-left font-orbitron text-sm font-bold flex items-center justify-between shadow-lg transition-all group"
        >
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span>PETA SEKTOR KILANG</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-400" />
        </button>

        <button
          onClick={() => navigate('/boss')}
          className="cursor-pointer w-full p-4 rounded-xl bg-red-950/40 hover:bg-red-950/70 border border-red-500/40 hover:border-red-400 text-left font-orbitron text-sm font-bold flex items-center justify-between shadow-lg transition-all group"
        >
          <div className="flex items-center gap-3">
            <Cpu className="w-5 h-5 text-red-400 group-hover:scale-110 transition-transform" />
            <span className="text-red-300">BOSS STAGE: KASTOLAN</span>
          </div>
          <ChevronRight className="w-4 h-4 text-red-400" />
        </button>
      </main>

      <footer className="relative z-10 text-center text-xs font-mono text-slate-500">
        TRIGOVERSE 2026 // DIBANGUN DENGAN REACT, VITE & TAILWIND
      </footer>
    </div>
  );
};
