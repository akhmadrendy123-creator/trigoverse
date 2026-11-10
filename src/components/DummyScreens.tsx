import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { 
  ShieldAlert, 
  MapPin, 
  Crosshair, 
  Award, 
  ArrowLeft, 
  Play, 
  Cpu, 
  CheckCircle2, 
  ChevronRight,
  Terminal,
  Radio,
  Sparkles,
  Target,
  Activity
} from 'lucide-react';
import { calculateTrigRadar } from '../utils/trigoverse';

/**
 * 1. ConfirmationScreen (/confirmation)
 * Redesign: Professional Premium Sci-Fi Tactical Briefing Interface
 */
export const ConfirmationScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="w-screen h-screen bg-slate-950 relative overflow-hidden select-none font-sans text-slate-200 flex flex-col">
      
      {/* 1. BACKGROUND & CINEMATIC OVERLAYS */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/assets/bg-pangkalan.jpg" 
          alt="Base Background" 
          className="w-full h-full object-cover opacity-50 mix-blend-luminosity" 
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_20%,transparent_100%)] pointer-events-none"></div>
      </div>

      {/* 2. TOP HUD */}
      <header className="relative z-10 w-full px-6 py-5 md:px-12 md:py-8 flex justify-between items-start border-b border-cyan-500/20 bg-slate-950/30 backdrop-blur-sm shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-4">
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

      {/* 3. MAIN CONTENT AREA */}
      <main className="relative z-10 flex-1 flex items-center px-6 md:px-16 lg:px-24">
        <div className="max-w-4xl w-full flex flex-col gap-6 md:gap-8 animate-[fadeInLeft_1s_ease-out]">
          
          <div className="flex items-center gap-4">
            <span className="px-3 py-1.5 bg-red-500/10 border border-red-500/30 text-red-400 font-mono text-[10px] md:text-xs tracking-[0.2em] font-bold rounded flex items-center gap-2 shadow-[0_0_10px_rgba(239,68,68,0.2)]">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              OMEGA CLEARANCE
            </span>
            <span className="font-mono text-[10px] md:text-xs text-slate-500 tracking-widest hidden md:inline-block">
              // DEPLOYMENT PROTOCOL INITIATED
            </span>
          </div>

          <div className="flex flex-col">
            <h3 className="font-sans text-lg md:text-2xl text-cyan-400 font-light tracking-[0.2em] mb-1">
              MISI KELAS OMEGA:
            </h3>
            <h1 className="font-orbitron font-black text-4xl md:text-6xl lg:text-7xl text-white uppercase tracking-tight leading-[1.1] drop-shadow-[0_0_30px_rgba(6,182,212,0.3)]">
              ULTRA OCEANIC-X
            </h1>
            <h2 className="font-orbitron font-bold text-xl md:text-3xl lg:text-4xl text-slate-300 uppercase tracking-[0.3em] mt-2 md:mt-4">
              AMBIL ALIH KILANG
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-l-2 border-cyan-500/50 pl-5 md:pl-8 py-3 md:py-4 mt-2 md:mt-6 bg-gradient-to-r from-cyan-950/40 to-transparent max-w-2xl">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[9px] md:text-[10px] text-slate-400 tracking-widest">TARGET LOCATION</span>
              <span className="font-sans font-semibold text-xs md:text-sm text-cyan-100 flex items-center gap-2"><Target className="w-3.5 h-3.5 text-cyan-500"/> Sektor Selatan</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[9px] md:text-[10px] text-slate-400 tracking-widest">THREAT ANALYSIS</span>
              <span className="font-sans font-semibold text-xs md:text-sm text-red-300 flex items-center gap-2"><Activity className="w-3.5 h-3.5 text-red-500"/> Phoenix Network</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[9px] md:text-[10px] text-slate-400 tracking-widest">ENCRYPTION TYPE</span>
              <span className="font-sans font-semibold text-xs md:text-sm text-cyan-100 flex items-center gap-2"><Cpu className="w-3.5 h-3.5 text-cyan-500"/> Trigonometric AI</span>
            </div>
          </div>

          <div className="mt-6 md:mt-10 relative inline-block group w-fit">
            <div className="absolute inset-0 bg-cyan-500/20 blur-xl group-hover:bg-cyan-400/40 group-active:bg-cyan-600/50 transition-all duration-500"></div>
            <button 
              onClick={() => navigate('/map')} 
              className="relative flex items-stretch bg-slate-900 border border-cyan-500 hover:border-cyan-300 text-cyan-400 hover:text-slate-900 overflow-hidden transition-all duration-300 cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.2)] active:scale-95"
            >
              <div className="absolute inset-0 bg-cyan-400 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300 ease-out z-0"></div>
              <div className="relative z-10 flex items-center">
                <div className="px-6 py-4 md:px-10 md:py-5 font-orbitron font-bold text-base md:text-2xl tracking-[0.2em]">
                  START MISSION
                </div>
                <div className="px-4 py-4 md:px-6 md:py-5 border-l border-cyan-500/30 group-hover:border-slate-900/20 flex items-center justify-center bg-cyan-950/60 group-hover:bg-transparent backdrop-blur-sm">
                  <ChevronRight className="w-5 h-5 md:w-8 md:h-8" />
                </div>
              </div>
            </button>
          </div>

        </div>
      </main>

      {/* 4. BOTTOM DECORATIVE HUD */}
      <footer className="relative z-10 w-full px-6 py-4 md:px-12 md:py-6 flex justify-between items-end border-t border-slate-800 bg-slate-950/50">
         <div className="font-mono text-[8px] md:text-[10px] text-slate-500 tracking-[0.2em] space-y-1">
           <div>SYS.VER: 4.8.9.2026</div>
           <div>AUTHORIZATION: JENDERAL ALI // AGEN MIKAEL // AGEN KAELA</div>
         </div>
         <div className="flex gap-1 md:gap-1.5 opacity-80">
           {[1, 2, 3, 4, 5, 6].map((i) => (
             <div key={i} className={`w-6 h-1 md:w-10 md:h-1.5 rounded-sm ${i <= 4 ? 'bg-cyan-500 shadow-[0_0_8px_#06b6d4]' : 'bg-slate-800'}`}></div>
           ))}
         </div>
      </footer>

      <style>
        {`
          @keyframes fadeInLeft {
            0% { opacity: 0; transform: translateX(-40px); }
            100% { opacity: 1; transform: translateX(0); }
          }
        `}
      </style>
    </div>
  );
};

/**
 * 2. LevelMap (/map)
 */
export const LevelMap: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div 
      className="w-screen h-screen relative bg-cover bg-center overflow-hidden bg-black select-none"
      style={{ backgroundImage: "url('/assets/panel-peta-akhir.jpg')" }}
    >
      <button 
        onClick={() => navigate('/story/1')}
        className="absolute top-[40%] left-[30%] w-10 h-10 md:w-14 md:h-14 bg-cyan-400 rounded-full animate-pulse border-4 border-white shadow-[0_0_20px_#22d3ee] hover:scale-125 transition-transform cursor-pointer group"
      >
        <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black/80 text-cyan-400 font-bold px-3 py-1 rounded border border-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-xs md:text-sm pointer-events-none">
          Mulai Tahap 1
        </span>
      </button>
    </div>
  );
};

/**
 * 3. StoryLevel (/story/:id)
 */
export const StoryLevel: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [angle, setAngle] = useState<number>(30);
  const [solved, setSolved] = useState<boolean>(false);

  const radarData = calculateTrigRadar(angle);

  const levelInfo = {
    '1': {
      title: 'SEKTOR 1: RADAR MARITIM',
      formula: 'sin θ = Sisi Depan / Sisi Miring (SOH)',
      mission: 'Arahkan pemindai radar pada sudut elevasi tepat untuk mendeteksi posisi kapal torpedo teroris. Tentukan nilai sin(30°).',
      targetAngle: 30,
      targetSin: 0.5
    },
    '2': {
      title: 'SEKTOR 2: LASER PERTAHANAN',
      formula: 'tan θ = sin θ / cos θ (TOA)',
      mission: 'Sinkronisasi pembelokan sinar laser. Pada sudut 45°, pastikan nilai tangen seimbang.',
      targetAngle: 45,
      targetSin: 0.7071
    },
    '3': {
      title: 'SEKTOR 3: BRANKAS ENERGI PUSAT',
      formula: 'sin²θ + cos²θ = 1 (Identitas Utama)',
      mission: 'Kastolan mengunci generator utama! Buktikan identitas trigonometri pada sudut radar apapun untuk memicu protokol pemulihan daya.',
      targetAngle: 60,
      targetSin: 0.866
    }
  }[id || '1'] || {
    title: `SEKTOR ${id}: MISI KHUSUS`,
    formula: 'sin²θ + cos²θ = 1',
    mission: 'Pecahkan perhitungan trigonometri untuk melanjutkan.',
    targetAngle: 30,
    targetSin: 0.5
  };

  const handleVerify = () => {
    if (angle === levelInfo.targetAngle) {
      setSolved(true);
    }
  };

  return (
    <div className="w-screen h-screen relative overflow-hidden bg-slate-950 text-white flex flex-col justify-between p-6 select-none">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#0369a1_0%,_#020617_75%)] opacity-30 pointer-events-none" />

      <header className="relative z-10 flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/map')}
            className="p-1.5 rounded-lg border border-slate-700 hover:border-cyan-400 text-slate-300 transition-colors cursor-pointer"
            aria-label="Kembali ke Peta"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h1 className="font-orbitron font-bold text-lg md:text-xl text-cyan-400">
            {levelInfo.title}
          </h1>
        </div>

        <span className="font-mono text-xs text-slate-400 bg-slate-900 border border-slate-700 px-3 py-1 rounded">
          STATUS ENKRIPSI: {solved ? 'TERPECAHKAN (ONLINE)' : 'TERKUNCI KASTOLAN'}
        </span>
      </header>

      <main className="relative z-10 max-w-4xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-6 my-auto items-center">
        <div className="bg-slate-900/80 border border-cyan-500/30 rounded-xl p-6 backdrop-blur-md">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs mb-2">
            <Radio className="w-4 h-4" />
            <span>TRANSMISI OPERASI // SEKTOR {id}</span>
          </div>

          <h3 className="font-orbitron font-bold text-lg text-white mb-3">
            PETUNJUK TAKTIS AGEN KAELA
          </h3>

          <p className="font-rajdhani text-slate-200 text-base leading-relaxed mb-4">
            {levelInfo.mission}
          </p>

          <div className="bg-black/60 border border-cyan-500/40 rounded-lg p-3 font-mono text-xs text-cyan-300 space-y-1">
            <div className="text-slate-400">RUMUS
