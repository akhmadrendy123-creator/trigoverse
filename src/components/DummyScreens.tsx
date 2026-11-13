import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShieldAlert, MapPin, Award, ArrowLeft, Play, Cpu, 
  ChevronRight, Terminal, ScanFace, LineChart, Target, Factory, Sparkles, Activity
} from 'lucide-react';

/** Layar konfirmasi misi (/confirmation) */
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
              className="relative flex items-stretch bg-slate-900 border border-cyan-500 hover:border-cyan-300 text-cyan-400 hover:text-slate-900 overflow-hidden transition-all duration-300 cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.2)] active:scale-95"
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

/** Peta kemajuan misi (/map) */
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
            <ArrowLeft className="w-4 h-4" /> KEMBALI KE ARAHAN MISI
          </button>
          <div className="pointer-events-auto mt-2">
            <button onClick={resetProgress} className="px-2 py-1 bg-red-950/50 border border-red-900/50 text-red-500/50 hover:text-red-400 hover:border-red-500 text-[9px] font-mono rounded cursor-pointer transition-all">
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


// === TIPE DATA KETAT TYPESCRIPT ===
type SceneType = {
  type: 'dialogue' | 'simulation' | 'materi';
  bg?: string;
  char?: string;
  speaker?: string;
  tail?: 'left' | 'right';
  text?: string;
  materiType?: 'segitiga45' | 'segitiga3060' | 'tabel' | 'cheatcode' | 'kuadran';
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

type WrongScanMarker = {
  angle: number;
  mode: 'SIN' | 'COS';
  timestamp: number;
};

const HALF_FRACTION_TOKEN = '{{HALF_FRACTION}}';
const SIN_OVER_COS_TOKEN = '{{SIN_OVER_COS}}';

// === DATA ALUR CERITA SEKTOR 1 ===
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
  { type: 'dialogue', bg: '/assets/bg-kabin-hologram.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: 'Untuk sudut 30° dan 60°, kita mulai dari segitiga sama sisi dengan panjang setiap sisi 2, lalu membaginya menjadi dua melalui garis tinggi. Setiap segitiga siku-siku yang terbentuk memiliki sisi miring 2 dan alas 1. Menurut Teorema Pythagoras, berapakah panjang garis tingginya?' },
  { type: 'materi', bg: '/assets/bg-kabin-hologram.jpg', materiType: 'segitiga3060' },
  { type: 'dialogue', bg: '/assets/bg-kabin-hologram1.jpg', char: '/assets/mikael-terbang.png', speaker: 'MIKAEL', tail: 'left', text: 'Lihat layar hologramku, El! Apakah nilai-nilai sudut istimewa itu seperti ini?' },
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

// Helper fraksi bertumpuk dengan garis pecahan mendatar.
const MathFraction: React.FC<{ top: React.ReactNode, bottom: React.ReactNode, lineClassName?: string }> = ({ top, bottom, lineClassName = 'border-cyan-400' }) => (
  <div className="inline-flex items-center gap-1 font-mono align-middle">
    <div className="flex flex-col items-center leading-none">
      <span className={`border-b ${lineClassName} px-1 pb-0.5`}>{top}</span>
      <span className="px-1 pt-0.5">{bottom}</span>
    </div>
  </div>
);

const MathText: React.FC<{ text: string }> = ({ text }) => {
  const parts = text.split(/(\{\{HALF_FRACTION\}\}|\{\{SIN_OVER_COS\}\})/g);
  return (
    <>
      {parts.map((part, index) => (
        <React.Fragment key={index}>
          {part === HALF_FRACTION_TOKEN ? <MathFraction top="1" bottom="2" lineClassName="border-current" /> :
            part === SIN_OVER_COS_TOKEN ? <MathFraction top="sin θ" bottom="cos θ" lineClassName="border-current" /> : part}
        </React.Fragment>
      ))}
    </>
  );
};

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


/** Layar cerita dan materi (/story/:id) */
export const StoryLevel: React.FC = () => {
  const navigate = useNavigate();

  // Keadaan mesin cerita interaktif
  const [currentStep, setCurrentStep] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const typewriterTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Keadaan permainan radar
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
  
  // Sasaran nilai fungsi trigonometri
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

  // Keadaan kuis segitiga 30°-60°-90°
  const [quizInput, setQuizInput] = useState('');
  const [quizError, setQuizError] = useState(false);

  // Keadaan isian singkat lengkap segitiga pertama (45°-45°-90°)
  const [s45Answers, setS45Answers] = useState<Segitiga45Fields>(initialSegitiga45Answers);
  const [s45Errors, setS45Errors] = useState<Partial<Record<keyof Segitiga45Fields, boolean>>>({});
  const [activeS45Field, setActiveS45Field] = useState<keyof Segitiga45Fields>('miring');
  const [s45Feedback, setS45Feedback] = useState<string | null>(null);
  const [s45ShakeKey, setS45ShakeKey] = useState<number>(0);

  const currentScene = sektor1Sequence[currentStep];

  // Efek teks yang muncul bertahap
  useEffect(() => {
    if (currentScene.type !== 'dialogue') return;
    setIsTyping(true);
    setDisplayedText('');
    let charIndex = 0;
    const speed = 25; 
    const fullText = currentScene.text || '';

    const typeNextChar = () => {
      if (charIndex < fullText.length) {
        const fractionToken = [HALF_FRACTION_TOKEN, SIN_OVER_COS_TOKEN].find(token => fullText.startsWith(token, charIndex));
        charIndex += fractionToken?.length ?? 1;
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
      setQuizInput(''); 
      setQuizError(false);
      setS45Errors({});
      setS45Feedback(null);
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

  const handleQuizSubmit = (correctAnswer: string) => {
    if (quizInput.trim() === correctAnswer) {
      advanceStory();
    } else {
      setQuizError(true);
      setTimeout(() => setQuizError(false), 2000);
    }
  };
  
  const insertRootSymbol = () => {
    setQuizInput(prev => prev + '√');
  };

  // Helper untuk isian singkat Segitiga 45°
  const updateS45Field = (field: keyof Segitiga45Fields, value: string) => {
    setS45Answers(prev => ({ ...prev, [field]: value }));
    if (s45Errors[field]) {
      setS45Errors(prev => ({ ...prev, [field]: false }));
    }
    if (s45Feedback) setS45Feedback(null);
  };

  const insertSymbolToS45 = (symbol: string) => {
    updateS45Field(activeS45Field, s45Answers[activeS45Field] + symbol);
  };

  const handleS45Submit = () => {
    const clean = (val: string) => val.replace(/\s+/g, '');

    const nextErrors: Partial<Record<keyof Segitiga45Fields, boolean>> = {
      miring: clean(s45Answers.miring) !== '√2',
      sinDen1: clean(s45Answers.sinDen1) !== '√2',
      sinDen2: clean(s45Answers.sinDen2) !== '√2',
      sinRatNum: clean(s45Answers.sinRatNum) !== '√2',
      sinRatDen: clean(s45Answers.sinRatDen) !== '√2',
      sinFinalNum: clean(s45Answers.sinFinalNum) !== '√2',
      sinFinalDen: clean(s45Answers.sinFinalDen) !== '2',
      cosDen1: clean(s45Answers.cosDen1) !== '√2',
      cosDen2: clean(s45Answers.cosDen2) !== '√2',
      cosRatNum: clean(s45Answers.cosRatNum) !== '√2',
      cosRatDen: clean(s45Answers.cosRatDen) !== '√2',
      cosFinalNum: clean(s45Answers.cosFinalNum) !== '√2',
      cosFinalDen: clean(s45Answers.cosFinalDen) !== '2',
    };

    const hasError = Object.values(nextErrors).some(Boolean);
    setS45Errors(nextErrors);

    if (!hasError) {
      advanceStory();
    } else {
      setS45ShakeKey(prev => prev + 1);
      setS45Feedback('Masih ada kolom yang belum tepat (ditandai merah). Periksa kembali!');
    }
  };

  // Logika kanvas untuk grafik Kartesius (termasuk tanda silang merah jika pemindaian salah)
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

      // Kisi bantu horizontal & vertikal
      ctx.strokeStyle = 'rgba(49, 83, 107, 0.35)';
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

      // Sumbu utama x dan y
      ctx.beginPath();
      ctx.moveTo(padLeft, padTop);
      ctx.lineTo(padLeft, h - padBottom);
      ctx.moveTo(padLeft, midY);
      ctx.lineTo(w - padRight, midY);
      ctx.strokeStyle = 'rgba(103, 232, 249, 0.65)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Penanda skala sumbu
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

      // Menggambar kurva berdasarkan mode tombol aktif (SIN atau COS)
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
      ctx.strokeStyle = activeMode === 'SIN' ? '#39FF88' : '#39BFFF';
      ctx.lineWidth = 3;
      ctx.shadowBlur = 10;
      ctx.shadowColor = activeMode === 'SIN' ? '#39FF88' : '#39BFFF';
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Menggambar garis sasaran merah berkelap-kelip
      if (currentTarget) {
        const targetY = midY - currentTarget.k * (plotH / 2);
        
        ctx.beginPath();
        ctx.moveTo(padLeft, targetY);
        ctx.lineTo(w - padRight, targetY);
        ctx.strokeStyle = `rgba(255, 100, 120, ${0.4 + pulseAlpha * 0.6})`;
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 6]);
        ctx.shadowBlur = 6 + pulseAlpha * 10;
        ctx.shadowColor = '#FF6478';
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.shadowBlur = 0;

        const targetLabel = `SASARAN (${currentTarget.mode.toLowerCase()}): y = ${currentTarget.kText}`;
        ctx.font = 'bold 11px sans-serif';
        const targetLabelW = measureCanvasMathTextWidth(ctx, targetLabel);
        const targetBadgeY = targetY - 26 < 6 ? targetY + 8 : targetY - 26;
        ctx.fillStyle = 'rgba(6, 28, 45, 0.9)';
        ctx.fillRect(padLeft + 8, targetBadgeY, targetLabelW + 14, 22);
        ctx.strokeStyle = 'rgba(255, 100, 120, 0.6)';
        ctx.lineWidth = 1;
        ctx.strokeRect(padLeft + 8, targetBadgeY, targetLabelW + 14, 22);

        ctx.fillStyle = `rgba(255, 130, 145, ${0.85 + pulseAlpha * 0.15})`;
        drawCanvasMathText(ctx, targetLabel, padLeft + 15, targetBadgeY + 14);
      }

      // Gambar tanda silang merah jika pemindaian terakhir salah
      const wrongMarker = wrongScanMarkerRef.current;
      if (wrongMarker && wrongMarker.mode === activeMode) {
        const elapsed = time - wrongMarker.timestamp;
        if (elapsed < 3000) {
          const fade = Math.max(0, 1 - elapsed / 3000);
          const wRad = (wrongMarker.angle * Math.PI) / 180;
          const wVal = wrongMarker.mode === 'SIN' ? Math.sin(wRad) : Math.cos(wRad);
          const wx = padLeft + (wrongMarker.angle / 360) * plotW;
          const wy = midY - wVal * (plotH / 2);

          // Lingkaran denyut merah
          ctx.beginPath();
          ctx.arc(wx, wy, 13 + (1 - fade) * 8, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(248, 113, 113, ${fade * 0.85})`;
          ctx.lineWidth = 2;
          ctx.stroke();

          // Tanda silang (✕) merah
          ctx.beginPath();
          ctx.moveTo(wx - 7, wy - 7);
          ctx.lineTo(wx + 7, wy + 7);
          ctx.moveTo(wx + 7, wy - 7);
          ctx.lineTo(wx - 7, wy + 7);
          ctx.strokeStyle = `rgba(254, 202, 202, ${fade})`;
          ctx.lineWidth = 2.5;
          ctx.stroke();
        }
      }

      // Titik sudut yang sedang dipilih
      const currentRad = (angle * Math.PI) / 180;
      const currentVal = activeMode === 'SIN' ? Math.sin(currentRad) : Math.cos(currentRad);
      const pointX = padLeft + (angle / 360) * plotW;
      const pointY = midY - currentVal * (plotH / 2);

      // Garis proyeksi tegak ke sumbu x
      ctx.beginPath();
      ctx.moveTo(pointX, midY);
      ctx.lineTo(pointX, pointY);
      ctx.strokeStyle = activeMode === 'SIN' ? 'rgba(57, 255, 136, 0.55)' : 'rgba(57, 191, 255, 0.55)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Cek kecocokan fungsi dan nilai
      const isHit = Boolean(
        currentTarget &&
        activeMode === currentTarget.mode &&
        Math.abs(currentVal - currentTarget.k) < 1e-9
      );

      // Titik saat ini
      ctx.beginPath();
      ctx.arc(pointX, pointY, isHit ? 7 : 6, 0, Math.PI * 2);
      ctx.fillStyle = isHit ? '#39FF88' : activeMode === 'SIN' ? '#39FF88' : '#39BFFF';
      if (isHit) {
        ctx.shadowBlur = 15 + pulseAlpha * 15;
        ctx.shadowColor = '#39FF88';
      }
      ctx.fill();
      ctx.shadowBlur = 0;

      // Badge label nilai titik
      const pointLabel = `${activeMode.toLowerCase()}(${angle}°) = ${formatTrigValue(activeMode, angle)}`;
      ctx.font = 'bold 11px sans-serif';
      const labelW = measureCanvasMathTextWidth(ctx, pointLabel) + 14;
      const labelH = 24;
      const labelX = pointX + 12 + labelW > w - 8 ? Math.max(8, pointX - 12 - labelW) : pointX + 12;
      const labelY = pointY - labelH - 6 < 6 ? Math.min(h - labelH - 6, pointY + 10) : pointY - labelH - 6;

      ctx.fillStyle = 'rgba(3, 16, 27, 0.92)';
      ctx.fillRect(labelX, labelY, labelW, labelH);
      ctx.strokeStyle = isHit ? '#39FF88' : activeMode === 'SIN' ? 'rgba(57, 255, 136, 0.6)' : 'rgba(57, 191, 255, 0.6)';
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

  // ==========================================
  // MENAMPILKAN CERITA
  // ==========================================
  if (currentScene.type === 'dialogue') {
    return (
      <div className="w-screen h-screen relative bg-black text-white flex flex-col justify-end select-none overflow-hidden cursor-pointer" onClick={handleScreenClick}>
        <img src={currentScene.bg || ''} className="absolute inset-0 w-full h-full object-cover opacity-60 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none"></div>
        
        <div className="absolute top-6 left-6 z-50 pointer-events-auto">
          <button onClick={(e) => { e.stopPropagation(); navigate('/map'); }} className="px-4 py-2 rounded-lg bg-black/60 border border-slate-600 text-white text-xs font-bold font-orbitron flex items-center gap-2 hover:bg-cyan-500 hover:text-black">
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

  // Helper kelas input kecil untuk isian singkat Segitiga 45°
  const getS45InputClass = (field: keyof Segitiga45Fields, widthClass = 'w-14') => {
    const isActive = activeS45Field === field;
    const isErr = Boolean(s45Errors[field]);
    return `${widthClass} h-6 md:h-7 bg-slate-950/95 text-center font-mono text-xs md:text-sm text-white rounded outline-none border transition-all ${
      isErr
        ? 'border-red-500 bg-red-950/50 text-red-200 shadow-[0_0_8px_rgba(239,68,68,0.45)]'
        : isActive
          ? 'border-amber-300 shadow-[0_0_10px_rgba(252,211,77,0.35)]'
          : 'border-cyan-400/50 focus:border-cyan-300'
    }`;
  };

  // ==========================================
  // MENAMPILKAN MATERI DAN KUIS (PAS 1 LAYAR PENUH TANPA SCROLL)
  // ==========================================
  if (currentScene.type === 'materi') {
    return (
      <div className="w-screen h-screen relative bg-[#020711] text-white flex flex-col items-center justify-center p-2.5 md:p-4 select-none overflow-hidden">
        <style>{`
          @keyframes trigoverseShake {
            0%, 100% { transform: translateX(0); }
            18% { transform: translateX(-8px); }
            36% { transform: translateX(8px); }
            54% { transform: translateX(-6px); }
            72% { transform: translateX(6px); }
            90% { transform: translateX(-3px); }
          }
          .trigoverse-shake {
            animation: trigoverseShake 0.42s ease-in-out;
          }
        `}</style>
        <img src={currentScene.bg || ''} className="absolute inset-0 w-full h-full object-cover opacity-25 blur-[1px] scale-105 pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.07)_1px,transparent_1px)] bg-[size:36px_36px] opacity-60 pointer-events-none"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(6,182,212,0.2)_0%,_rgba(2,7,17,0.88)_72%)] pointer-events-none"></div>
        
        <div
          key={s45ShakeKey}
          className={`relative z-10 w-full max-w-5xl max-h-full bg-[#071522]/92 backdrop-blur-2xl border border-cyan-300/50 rounded-3xl p-3.5 md:p-5 shadow-[0_0_24px_rgba(34,211,238,0.35),inset_0_0_30px_rgba(8,145,178,0.12)] flex flex-col justify-between overflow-hidden ${s45ShakeKey > 0 && s45Feedback ? 'trigoverse-shake' : ''}`}
        >
          <div className="pointer-events-none absolute inset-2 rounded-[1.25rem] border border-cyan-200/10"></div>
          <div className="pointer-events-none absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-cyan-200 to-transparent shadow-[0_0_12px_#22d3ee]"></div>

          <header className="relative z-10 w-full flex items-center justify-between gap-3 border-b border-cyan-300/20 pb-2 mb-2.5 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg border border-cyan-300/50 bg-cyan-300/10 flex items-center justify-center text-cyan-200">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <p className="font-orbitron text-[10px] md:text-xs tracking-[0.22em] text-cyan-200">LABORATORIUM HOLOGRAM</p>
                <p className="font-mono text-[9px] tracking-widest text-slate-400">MODUL MATEMATIKA · SEKTOR 01</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-300/30 bg-emerald-300/5 text-[9px] md:text-[10px] font-mono tracking-wider text-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse"></span>
              PROYEKSI AKTIF
            </div>
          </header>

          <div className="relative z-10 w-full flex-1 flex flex-col items-center justify-center min-h-0">
          
          {/* ISIAN SINGKAT LENGKAP SEGITIGA 45°-45°-90° (PENJABARAN KE BAWAH + PECAHAN TEGAK, TANPA SCROLL) */}
          {currentScene.materiType === 'segitiga45' && (
            <div className="w-full h-full flex flex-col justify-between gap-2.5 min-h-0">
              <div className="text-center shrink-0">
                <h2 className="font-orbitron text-sm md:text-lg text-cyan-200 font-bold tracking-wider">
                  SEGITIGA SIKU-SIKU SAMA KAKI (45°–45°–90°)
                </h2>
                <p className="font-mono text-[10px] md:text-xs text-slate-300">
                  Tentukan sisi miring, lalu lengkapi langkah penurunan <span className="text-cyan-300 font-bold">sin(45°)</span> dan <span className="text-fuchsia-300 font-bold">cos(45°)</span> ke bawah.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch flex-1 min-h-0">
                {/* KIRI: VISUAL SEGITIGA & ISIAN SISI MIRING */}
                <div className="md:col-span-5 flex flex-col items-center justify-center rounded-2xl border border-cyan-300/30 bg-[#03101b]/85 p-3 relative shadow-[inset_0_0_25px_rgba(6,182,212,0.12)]">
                  <div className="absolute inset-0 rounded-2xl bg-[linear-gradient(rgba(34,211,238,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.05)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"></div>
                  <svg viewBox="0 0 120 115" className="relative w-36 h-36 md:w-48 md:h-48 drop-shadow-[0_0_12px_#06b6d4]">
                    <polygon points="22,95 98,95 22,19" fill="rgba(56,189,248,0.22)" stroke="#67e8f9" strokeWidth="2"/>
                    <rect x="22" y="84" width="11" height="11" fill="none" stroke="#67e8f9" strokeWidth="1.2"/>
                    <path d="M 22 33 A 14 14 0 0 0 32 29" fill="none" stroke="#67e8f9" strokeWidth="1.2"/>
                    <text x="26" y="43" fill="#E5F5FF" fontSize="8.5" fontWeight="bold">45°</text>
                    <text x="10" y="60" fill="#E5F5FF" fontSize="11" fontWeight="bold">1</text>
                    <text x="58" y="109" fill="#E5F5FF" fontSize="11" fontWeight="bold">1</text>
                    <text x="64" y="52" fill="#facc15" fontSize="13" fontWeight="bold">?</text>
                  </svg>

                  <div className="relative z-10 mt-1 flex items-center gap-2 bg-slate-900/90 border border-amber-300/40 px-3 py-1.5 rounded-xl">
                    <span className="font-mono text-xs text-amber-200 font-bold">Sisi Miring (?) =</span>
                    <input
                      type="text"
                      value={s45Answers.miring}
                      onFocus={() => setActiveS45Field('miring')}
                      onChange={(e) => updateS45Field('miring', e.target.value)}
                      placeholder="..."
                      className={getS45InputClass('miring', 'w-16')}
                    />
                  </div>
                </div>

                {/* KANAN: PERSAMAAN sin(45°) DAN cos(45°) TERSUSUN VERTIKAL KE BAWAH */}
                <div className="md:col-span-7 flex flex-col justify-center gap-2.5 rounded-2xl border border-cyan-300/30 bg-[#03101b]/85 p-3">
                  {/* Blok sin(45°) — 3 baris sejajar tanda '=' ke bawah */}
                  <div className="rounded-xl border border-cyan-400/25 bg-cyan-950/25 px-3.5 py-2">
                    <div className="grid grid-cols-[auto_1fr] gap-x-2.5 gap-y-1.5 items-center font-mono text-xs md:text-sm">
                      {/* Baris 1 */}
                      <span className="font-bold text-cyan-300 text-right">sin(45°)</span>
                      <div className="flex items-center gap-2">
                        <span>=</span>
                        <MathFraction top="Depan" bottom="Miring" lineClassName="border-cyan-300" />
                        <span>=</span>
                        <div className="inline-flex flex-col items-center leading-none">
                          <span className="border-b border-cyan-300 px-2 pb-0.5">1</span>
                          <input
                            type="text"
                            value={s45Answers.sinDen1}
                            onFocus={() => setActiveS45Field('sinDen1')}
                            onChange={(e) => updateS45Field('sinDen1', e.target.value)}
                            placeholder="..."
                            className={`${getS45InputClass('sinDen1', 'w-14')} mt-0.5`}
                          />
                        </div>
                      </div>

                      {/* Baris 2 (Rasionalisasi ke bawah) */}
                      <span></span>
                      <div className="flex items-center gap-2">
                        <span>=</span>
                        <div className="inline-flex flex-col items-center leading-none">
                          <span className="border-b border-cyan-300 px-2 pb-0.5">1</span>
                          <input
                            type="text"
                            value={s45Answers.sinDen2}
                            onFocus={() => setActiveS45Field('sinDen2')}
                            onChange={(e) => updateS45Field('sinDen2', e.target.value)}
                            placeholder="..."
                            className={`${getS45InputClass('sinDen2', 'w-14')} mt-0.5`}
                          />
                        </div>
                        <span>×</span>
                        <div className="inline-flex flex-col items-center leading-none gap-0.5">
                          <input
                            type="text"
                            value={s45Answers.sinRatNum}
                            onFocus={() => setActiveS45Field('sinRatNum')}
                            onChange={(e) => updateS45Field('sinRatNum', e.target.value)}
                            placeholder="..."
                            className={getS45InputClass('sinRatNum', 'w-14')}
                          />
                          <span className="w-full border-t border-cyan-300"></span>
                          <input
                            type="text"
                            value={s45Answers.sinRatDen}
                            onFocus={() => setActiveS45Field('sinRatDen')}
                            onChange={(e) => updateS45Field('sinRatDen', e.target.value)}
                            placeholder="..."
                            className={getS45InputClass('sinRatDen', 'w-14')}
                          />
                        </div>
                      </div>

                      {/* Baris 3 (Hasil akhir pecahan tegak atas-bawah) */}
                      <span></span>
                      <div className="flex items-center gap-2">
                        <span>=</span>
                        <div className="inline-flex flex-col items-center leading-none gap-0.5">
                          <input
                            type="text"
                            value={s45Answers.sinFinalNum}
                            onFocus={() => setActiveS45Field('sinFinalNum')}
                            onChange={(e) => updateS45Field('sinFinalNum', e.target.value)}
                            placeholder="..."
                            className={getS45InputClass('sinFinalNum', 'w-14')}
                          />
                          <span className="w-full border-t border-cyan-300"></span>
                          <input
                            type="text"
                            value={s45Answers.sinFinalDen}
                            onFocus={() => setActiveS45Field('sinFinalDen')}
                            onChange={(e) => updateS45Field('sinFinalDen', e.target.value)}
                            placeholder="..."
                            className={getS45InputClass('sinFinalDen', 'w-14')}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Blok cos(45°) — 3 baris sejajar tanda '=' ke bawah */}
                  <div className="rounded-xl border border-fuchsia-400/25 bg-fuchsia-950/20 px-3.5 py-2">
                    <div className="grid grid-cols-[auto_1fr] gap-x-2.5 gap-y-1.5 items-center font-mono text-xs md:text-sm">
                      {/* Baris 1 */}
                      <span className="font-bold text-fuchsia-300 text-right">cos(45°)</span>
                      <div className="flex items-center gap-2">
                        <span>=</span>
                        <MathFraction top="Samping" bottom="Miring" lineClassName="border-fuchsia-300" />
                        <span>=</span>
                        <div className="inline-flex flex-col items-center leading-none">
                          <span className="border-b border-fuchsia-300 px-2 pb-0.5">1</span>
                          <input
                            type="text"
                            value={s45Answers.cosDen1}
                            onFocus={() => setActiveS45Field('cosDen1')}
                            onChange={(e) => updateS45Field('cosDen1', e.target.value)}
                            placeholder="..."
                            className={`${getS45InputClass('cosDen1', 'w-14')} mt-0.5`}
                          />
                        </div>
                      </div>

                      {/* Baris 2 (Rasionalisasi ke bawah) */}
                      <span></span>
                      <div className="flex items-center gap-2">
                        <span>=</span>
                        <div className="inline-flex flex-col items-center leading-none">
                          <span className="border-b border-fuchsia-300 px-2 pb-0.5">1</span>
                          <input
                            type="text"
                            value={s45Answers.cosDen2}
                            onFocus={() => setActiveS45Field('cosDen2')}
                            onChange={(e) => updateS45Field('cosDen2', e.target.value)}
                            placeholder="..."
                            className={`${getS45InputClass('cosDen2', 'w-14')} mt-0.5`}
                          />
                        </div>
                        <span>×</span>
                        <div className="inline-flex flex-col items-center leading-none gap-0.5">
                          <input
                            type="text"
                            value={s45Answers.cosRatNum}
                            onFocus={() => setActiveS45Field('cosRatNum')}
                            onChange={(e) => updateS45Field('cosRatNum', e.target.value)}
                            placeholder="..."
                            className={getS45InputClass('cosRatNum', 'w-14')}
                          />
                          <span className="w-full border-t border-fuchsia-300"></span>
                          <input
                            type="text"
                            value={s45Answers.cosRatDen}
                            onFocus={() => setActiveS45Field('cosRatDen')}
                            onChange={(e) => updateS45Field('cosRatDen', e.target.value)}
                            placeholder="..."
                            className={getS45InputClass('cosRatDen', 'w-14')}
                          />
                        </div>
                      </div>

                      {/* Baris 3 (Hasil akhir pecahan tegak atas-bawah) */}
                      <span></span>
                      <div className="flex items-center gap-2">
                        <span>=</span>
                        <div className="inline-flex flex-col items-center leading-none gap-0.5">
                          <input
                            type="text"
                            value={s45Answers.cosFinalNum}
                            onFocus={() => setActiveS45Field('cosFinalNum')}
                            onChange={(e) => updateS45Field('cosFinalNum', e.target.value)}
                            placeholder="..."
                            className={getS45InputClass('cosFinalNum', 'w-14')}
                          />
                          <span className="w-full border-t border-fuchsia-300"></span>
                          <input
                            type="text"
                            value={s45Answers.cosFinalDen}
                            onFocus={() => setActiveS45Field('cosFinalDen')}
                            onChange={(e) => updateS45Field('cosFinalDen', e.target.value)}
                            placeholder="..."
                            className={getS45InputClass('cosFinalDen', 'w-14')}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* BARIS TOMBOL BANTU & PERIKSA JAWABAN */}
              <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 bg-slate-950/90 border border-cyan-400/30 rounded-xl px-4 py-1.5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] text-slate-400">Simbol bantu:</span>
                  <button
                    type="button"
                    onClick={() => insertSymbolToS45('√')}
                    className="bg-slate-800 hover:bg-slate-700 text-cyan-200 font-mono text-sm px-3 py-1 rounded-lg border border-cyan-500/40 cursor-pointer"
                  >
                    √
                  </button>
                  {s45Feedback && (
                    <span className="font-mono text-xs text-red-400 ml-2">{s45Feedback}</span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleS45Submit}
                  className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-orbitron text-xs md:text-sm px-6 py-1.5 rounded-lg font-bold cursor-pointer shadow-[0_0_16px_rgba(34,211,238,0.4)]"
                >
                  PERIKSA JAWABAN
                </button>
              </div>
            </div>
          )}

          {currentScene.materiType === 'segitiga3060' && (
            <div className="w-full flex flex-col items-center gap-4">
              <div className="text-center">
                <p className="font-mono text-[10px] tracking-[0.3em] text-cyan-200/70 mb-1">PENURUNAN NILAI DENGAN PYTHAGORAS</p>
                <h2 className="font-orbitron text-lg md:text-2xl text-cyan-200 font-bold">SEGITIGA 30°–60°–90°</h2>
              </div>
              <div className="relative p-3 rounded-2xl border border-cyan-300/30 bg-[#03101b]/80 shadow-[inset_0_0_25px_rgba(6,182,212,0.12)]">
                <svg viewBox="0 0 100 100" className="relative w-44 h-44 md:w-52 md:h-52 drop-shadow-[0_0_15px_#06b6d4]">
                  <polygon points="10,90 90,90 50,20.7" fill="rgba(6,182,212,0.05)" stroke="#67e8f9" strokeWidth="1" strokeDasharray="2,2"/>
                  <polygon points="10,90 50,90 50,20.7" fill="rgba(6,182,212,0.2)" stroke="#67e8f9" strokeWidth="2"/>
                  <line x1="50" y1="20.7" x2="50" y2="90" stroke="#67e8f9" strokeWidth="2"/>
                  <rect x="46" y="86" width="4" height="4" fill="none" stroke="#67e8f9" strokeWidth="0.8"/>
                  <text x="18" y="85" fill="white" fontSize="6">60°</text>
                  <text x="38" y="38" fill="white" fontSize="6">30°</text>
                  <text x="28" y="98" fill="white" fontSize="7">1</text>
                  <text x="20" y="55" fill="white" fontSize="7">2</text>
                  <text x="54" y="60" fill="#facc15" fontSize="8" fontWeight="bold">t = ?</text>
                </svg>
              </div>
              <div className="w-full max-w-lg grid sm:grid-cols-2 gap-3">
                <div className="rounded-xl border border-cyan-300/25 bg-cyan-950/40 p-3 text-center">
                  <p className="font-mono text-[10px] tracking-widest text-cyan-200/70">SISI MIRING, ALAS, DAN TINGGI</p>
                  <p className="font-mono text-base md:text-lg text-white mt-1">t² + 1² = 2²</p>
                  <p className="font-mono text-xs text-cyan-100 mt-0.5">t² = 4 − 1</p>
                </div>
                <div className="rounded-xl border border-amber-300/30 bg-amber-950/20 p-3 flex flex-col items-center justify-center gap-2">
                  <span className="font-mono text-xs text-center text-slate-100">Tentukan panjang tinggi t.</span>
                  <div className="flex gap-2 w-full">
                    <button aria-label="Sisipkan tanda akar" onClick={insertRootSymbol} className="bg-slate-800 hover:bg-slate-700 text-white font-mono px-3 py-1.5 rounded-lg border border-slate-500 cursor-pointer">√</button>
                    <input type="text" value={quizInput} onChange={(e) => setQuizInput(e.target.value)} className={`flex-1 min-w-0 bg-slate-900 text-white font-mono px-3 py-1.5 rounded-lg outline-none border ${quizError ? 'border-red-500 trigoverse-shake' : 'border-cyan-500/40 focus:border-cyan-300'}`} placeholder="Tulis jawaban" />
                    <button onClick={() => handleQuizSubmit('√3')} className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-3 py-1.5 rounded-lg font-bold text-xs cursor-pointer">PERIKSA</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {['tabel', 'cheatcode', 'kuadran'].includes(currentScene.materiType as string) && (
            <div className="w-full flex flex-col items-center">
              <p className="font-mono text-[10px] tracking-[0.28em] text-cyan-200/70 mb-1">PETA NILAI DAN HUBUNGAN TRIGONOMETRI</p>
              <h2 className="font-orbitron text-lg md:text-2xl text-cyan-100 font-bold mb-4 pb-2 border-b border-cyan-300/30 text-center drop-shadow-[0_0_12px_rgba(34,211,238,0.45)]">
                {currentScene.materiType === 'tabel' && 'TABEL SUDUT ISTIMEWA'}
                {currentScene.materiType === 'cheatcode' && 'POLA NILAI SINUS DAN KOSINUS'}
                {currentScene.materiType === 'kuadran' && 'TANDA FUNGSI TRIGONOMETRI PADA KUADRAN'}
              </h2>
              
              {currentScene.materiType === 'tabel' && (
                <div className="w-full max-w-3xl">
                  <p className="font-mono text-xs text-slate-300 text-center mb-3">Nilai tepat fungsi sinus dan kosinus untuk sudut 0° hingga 90°.</p>
                  <div className="overflow-x-auto rounded-2xl border border-cyan-300/40 bg-[#03101b]/90 shadow-[0_0_24px_rgba(6,182,212,0.2)]">
                  <table className="w-full min-w-[540px] border-collapse text-sm md:text-lg">
                    <thead>
                      <tr className="bg-gradient-to-r from-cyan-950 via-cyan-900 to-indigo-950 text-cyan-100 font-orbitron">
                        <th className="border-b border-r border-cyan-300/25 p-2.5">θ</th>
                        <th className="border-b border-r border-cyan-300/25 p-2.5">0°</th>
                        <th className="border-b border-r border-cyan-300/25 p-2.5">30°</th>
                        <th className="border-b border-r border-cyan-300/25 p-2.5">45°</th>
                        <th className="border-b border-r border-cyan-300/25 p-2.5">60°</th>
                        <th className="border-b border-cyan-300/25 p-2.5">90°</th>
                      </tr>
                    </thead>
                    <tbody className="text-center font-mono text-cyan-50">
                      <tr className="bg-cyan-950/35 hover:bg-cyan-900/35 transition-colors">
                        <td className="border-b border-r border-cyan-300/20 p-2.5 font-bold text-cyan-300 font-sans">sin θ</td>
                        <td className="border-b border-r border-cyan-300/20 p-2.5">0</td>
                        <td className="border-b border-r border-cyan-300/20 p-2.5"><MathFraction top="1" bottom="2" /></td>
                        <td className="border-b border-r border-cyan-300/20 p-2.5"><MathFraction top="√2" bottom="2" /></td>
                        <td className="border-b border-r border-cyan-300/20 p-2.5"><MathFraction top="√3" bottom="2" /></td>
                        <td className="border-b border-cyan-300/20 p-2.5">1</td>
                      </tr>
                      <tr className="hover:bg-fuchsia-950/20 transition-colors">
                        <td className="border-r border-cyan-300/20 p-2.5 font-bold text-fuchsia-300 font-sans">cos θ</td>
                        <td className="border-r border-cyan-300/20 p-2.5">1</td>
                        <td className="border-r border-cyan-300/20 p-2.5"><MathFraction top="√3" bottom="2" /></td>
                        <td className="border-r border-cyan-300/20 p-2.5"><MathFraction top="√2" bottom="2" /></td>
                        <td className="border-r border-cyan-300/20 p-2.5"><MathFraction top="1" bottom="2" /></td>
                        <td className="p-2.5">0</td>
                      </tr>
                    </tbody>
                  </table>
                  </div>
                </div>
              )}

              {currentScene.materiType === 'cheatcode' && (
                 <div className="w-full max-w-2xl p-5 bg-gradient-to-br from-[#101126] via-[#071522] to-[#03101b] border border-fuchsia-300/40 rounded-2xl text-center shadow-[0_0_28px_rgba(217,70,239,0.2)] relative overflow-hidden">
                   <h3 className="relative font-orbitron text-xl md:text-2xl text-fuchsia-200 mb-3 flex items-center justify-center gap-3">
                     POLA NILAI: <MathFraction top="√n" bottom="2" lineClassName="border-fuchsia-300" />
                   </h3>
                   <p className="relative font-mono text-xs md:text-sm text-slate-300 mb-3">Untuk θ = 0°, 30°, 45°, 60°, 90°, gunakan n secara berurutan.</p>
                   <div className="relative grid sm:grid-cols-2 gap-3 text-sm">
                     <div className="rounded-xl border border-cyan-300/25 bg-cyan-950/40 p-3">
                       <p className="font-bold text-cyan-200 mb-1">sin θ</p>
                       <p className="font-mono text-cyan-100">n = 0, 1, 2, 3, 4</p>
                     </div>
                     <div className="rounded-xl border border-fuchsia-300/25 bg-fuchsia-950/30 p-3">
                       <p className="font-bold text-fuchsia-200 mb-1">cos θ</p>
                       <p className="font-mono text-fuchsia-100">n = 4, 3, 2, 1, 0</p>
                     </div>
                   </div>
                 </div>
              )}

              {currentScene.materiType === 'kuadran' && (
                <div className="w-full max-w-2xl flex flex-col items-center">
                  <div className="relative w-full h-60 md:h-64 border border-cyan-300/35 rounded-2xl overflow-hidden bg-[#020913] shadow-[0_0_24px_rgba(6,182,212,0.14)]">
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.07)_1px,transparent_1px)] bg-[size:28px_28px]"></div>
                    <div className="absolute top-0 bottom-0 left-1/2 w-px bg-cyan-300 shadow-[0_0_10px_#22d3ee]"></div>
                    <div className="absolute left-0 right-0 top-1/2 h-px bg-cyan-300 shadow-[0_0_10px_#22d3ee]"></div>
                    <span className="absolute top-1 left-1/2 -translate-x-1/2 text-[10px] font-mono text-cyan-200">y</span>
                    <span className="absolute right-1 top-1/2 -translate-y-1/2 text-[10px] font-mono text-cyan-200">x</span>
                    <div className="absolute top-2.5 right-2.5 text-right w-[46%] rounded-xl border border-emerald-300/20 bg-emerald-950/35 p-2 backdrop-blur-sm"><span className="text-emerald-300 font-bold text-[10px] md:text-xs">KUADRAN I · 0° &lt; θ &lt; 90°</span><br/><span className="text-[9px] md:text-[10px] text-slate-200">sin, cos, tan positif<br/>θ = α</span></div>
                    <div className="absolute top-2.5 left-2.5 text-left w-[46%] rounded-xl border border-cyan-300/20 bg-cyan-950/35 p-2 backdrop-blur-sm"><span className="text-cyan-300 font-bold text-[10px] md:text-xs">KUADRAN II · 90° &lt; θ &lt; 180°</span><br/><span className="text-[9px] md:text-[10px] text-slate-200">sin positif; cos dan tan negatif<br/>θ = 180° − α</span></div>
                    <div className="absolute bottom-2.5 left-2.5 text-left w-[46%] rounded-xl border border-amber-300/20 bg-amber-950/35 p-2 backdrop-blur-sm"><span className="text-amber-200 font-bold text-[10px] md:text-xs">KUADRAN III · 180° &lt; θ &lt; 270°</span><br/><span className="text-[9px] md:text-[10px] text-slate-200">tan positif; sin dan cos negatif<br/>θ = 180° + α</span></div>
                    <div className="absolute bottom-2.5 right-2.5 text-right w-[46%] rounded-xl border border-fuchsia-300/20 bg-fuchsia-950/35 p-2 backdrop-blur-sm"><span className="text-fuchsia-300 font-bold text-[10px] md:text-xs">KUADRAN IV · 270° &lt; θ &lt; 360°</span><br/><span className="text-[9px] md:text-[10px] text-slate-200">cos positif; sin dan tan negatif<br/>θ = 360° − α</span></div>
                  </div>
                  <p className="text-xs text-slate-300 mt-2 text-center">α adalah sudut acuan, dengan 0° &lt; α &lt; 90°. Sudut yang terletak tepat pada sumbu koordinat bukan bagian dari kuadran.</p>
                </div>
              )}

              <button onClick={advanceStory} className="mt-5 px-8 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-950 font-orbitron font-bold rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.45)] flex items-center gap-2 cursor-pointer transition-all hover:-translate-y-0.5">
                LANJUTKAN <ChevronRight className="w-5 h-5"/>
              </button>
            </div>
          )}
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // TAMPILAN SIMULASI RADAR (DENGAN GETARAN & TANDA SALAH)
  // ==========================================
  if (currentScene.type === 'simulation') {
    const rad = (angle * Math.PI) / 180;
    const tipX = 50 + 44 * Math.cos(rad);
    const tipY = 50 - 44 * Math.sin(rad);

    return (
      <div className="w-screen h-screen bg-[#020914] text-[#E5F5FF] flex flex-col relative overflow-hidden select-none font-sans">
        <style>{`
          @keyframes trigoverseRadarShake {
            0%, 100% { transform: translateX(0); }
            16% { transform: translateX(-9px); }
            32% { transform: translateX(9px); }
            48% { transform: translateX(-7px); }
            64% { transform: translateX(7px); }
            82% { transform: translateX(-4px); }
          }
          .trigoverse-radar-shake {
            animation: trigoverseRadarShake 0.45s ease-in-out;
          }
        `}</style>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(57,191,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(57,191,255,0.055)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"></div>
        
        {/* KEPALA TAMPILAN */}
        <header className="relative z-10 shrink-0 px-4 py-3 md:px-7 border-b border-[#39BFFF]/30 bg-[#071a2a]/90 backdrop-blur-xl flex justify-between items-center shadow-[0_4px_30px_rgba(0,0,0,0.45)]">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors ${
              scanStatusAlert
                ? 'border-red-500/70 bg-red-500/15 shadow-[0_0_16px_rgba(239,68,68,0.35)]'
                : 'border-[#39FF88]/40 bg-[#39FF88]/10 shadow-[0_0_16px_rgba(57,255,136,0.18)]'
            }`}>
              <Activity className={scanStatusAlert ? 'text-red-400 w-5 h-5' : 'text-[#39FF88] w-5 h-5'} />
            </div>
            <div>
              <h1 className="font-orbitron font-bold text-xs md:text-base text-[#39FF88] tracking-widest uppercase">PEMANTAU SINYAL RADAR TRIGOVERSE</h1>
              <p className="text-[10px] text-[#39BFFF] font-mono uppercase">STATUS MISI: {isSimulationComplete ? 'SELESAI' : 'SEDANG BERLANGSUNG'}</p>
            </div>
          </div>
          <div className="flex items-center gap-2" aria-label="Kemajuan sasaran radar">
            <span className="font-mono text-[10px] text-slate-400 hidden sm:inline">RANJAU TERDETEKSI:</span>
            {radarTargets.map((t, i) => (
              <div key={i} title={`Sasaran ${t.name}: ${t.found ? 'ditemukan' : 'belum ditemukan'}`} className={`w-3.5 h-3.5 rounded-full border ${t.found ? 'border-[#39FF88] bg-[#39FF88] shadow-[0_0_12px_#39FF88]' : 'border-slate-600 bg-slate-800'}`}></div>
            ))}
          </div>
        </header>

        <main
          key={scanShakeKey}
          className={`relative z-10 flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 p-3 md:p-5 items-stretch min-h-0 overflow-hidden ${scanShakeKey > 0 && scanStatusAlert ? 'trigoverse-radar-shake' : ''}`}
        >
          
          {/* PANEL RADAR SUDUT */}
          <section className={`bg-gradient-to-b from-[#0b2940]/95 to-[#061626]/95 rounded-2xl p-4 flex flex-col justify-between items-center border transition-colors relative overflow-hidden ${
            scanStatusAlert
              ? 'border-red-500/70 shadow-[0_0_28px_rgba(239,68,68,0.28)]'
              : 'border-[#39BFFF]/30 shadow-[0_0_28px_rgba(10,41,64,0.55)]'
          }`}>
            <div className="w-full flex items-center justify-between">
              <h2 className="font-orbitron text-[10px] md:text-xs text-[#39BFFF] tracking-[0.2em]">PENGATUR SUDUT</h2>
              <span className="font-mono text-[10px] text-slate-300 bg-slate-950/70 px-2.5 py-0.5 rounded border border-cyan-400/25">
                {mode.toLowerCase()}({angle}°) = <MathText text={formatTrigValue(mode, angle)} />
              </span>
            </div>

            {scanStatusAlert && (
              <div className="mt-1.5 px-3 py-1 rounded-full bg-red-950/90 border border-red-500/70 text-red-200 font-mono text-[10px] tracking-wider flex items-center gap-1.5 animate-pulse">
                <span>✕</span>
                <span>SINYAL TIDAK COCOK</span>
              </div>
            )}
            
            {/* Lingkaran radar */}
            <div className={`relative w-48 h-48 md:w-56 md:h-56 rounded-full border-2 flex items-center justify-center my-auto transition-colors bg-[#061C2D]/75 ${
              scanStatusAlert
                ? 'border-red-500/80 shadow-[0_0_34px_rgba(239,68,68,0.35)]'
                : 'border-[#39FF88]/50 shadow-[0_0_34px_rgba(57,255,136,0.16)]'
            }`}>
              <div className={`absolute inset-0 rounded-full border border-dashed animate-[spin_10s_linear_infinite] ${scanStatusAlert ? 'border-red-400/50' : 'border-[#39FF88]/30'}`}></div>
              <div className="absolute w-36 h-36 md:w-44 md:h-44 rounded-full border border-[#39FF88]/20" />
              <div className="absolute w-24 h-24 md:w-28 md:h-28 rounded-full border border-[#39FF88]/20" />
              
              {/* Label sudut mata angin lingkaran satuan */}
              <span className="absolute right-1.5 top-1/2 -translate-y-1/2 font-mono text-[9px] text-cyan-200/80">0°</span>
              <span className="absolute top-1 left-1/2 -translate-x-1/2 font-mono text-[9px] text-cyan-200/80">90°</span>
              <span className="absolute left-1.5 top-1/2 -translate-y-1/2 font-mono text-[9px] text-cyan-200/80">180°</span>
              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 font-mono text-[9px] text-cyan-200/80">270°</span>

              {/* SVG Proyeksi Dinamis */}
              <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none">
                <line x1="6" y1="50" x2="94" y2="50" stroke="rgba(57,191,255,0.25)" strokeWidth="0.6" />
                <line x1="50" y1="6" x2="50" y2="94" stroke="rgba(57,191,255,0.25)" strokeWidth="0.6" />
                <line
                  x1={tipX}
                  y1="50"
                  x2={tipX}
                  y2={tipY}
                  stroke={scanStatusAlert ? '#f87171' : mode === 'SIN' ? '#39FF88' : 'rgba(57,255,136,0.2)'}
                  strokeWidth={mode === 'SIN' ? '2.2' : '0.8'}
                  strokeDasharray={mode === 'SIN' ? undefined : '2,2'}
                />
                <line
                  x1="50"
                  y1={tipY}
                  x2={tipX}
                  y2={tipY}
                  stroke={scanStatusAlert ? '#f87171' : mode === 'COS' ? '#39BFFF' : 'rgba(57,191,255,0.2)'}
                  strokeWidth={mode === 'COS' ? '2.2' : '0.8'}
                  strokeDasharray={mode === 'COS' ? undefined : '2,2'}
                />
                <line
                  x1="50"
                  y1="50"
                  x2={tipX}
                  y2={tipY}
                  stroke={scanStatusAlert ? '#ef4444' : mode === 'SIN' ? '#39FF88' : '#39BFFF'}
                  strokeWidth="1.8"
                />
                <circle
                  cx={tipX}
                  cy={tipY}
                  r="3.2"
                  fill={scanStatusAlert ? '#ef4444' : mode === 'SIN' ? '#39FF88' : '#39BFFF'}
                />
              </svg>
              
              {/* Nilai sudut di tengah */}
              <div className={`relative z-20 w-14 h-14 flex items-center justify-center bg-[#0A2940] rounded-full border shadow-[0_0_15px_#0A2940] ${
                scanStatusAlert ? 'border-red-500/70' : 'border-[#39BFFF]/40'
              }`}>
                <div className={`text-base md:text-lg font-bold font-orbitron ${scanStatusAlert ? 'text-red-300' : 'text-[#E5F5FF]'}`}>{angle}°</div>
              </div>
            </div>

            {/* Penggeser sudut & tombol SIN/COS aktif */}
            <div className="w-full space-y-2.5">
              <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                <span>0°</span><span className="text-[#39BFFF] tracking-widest">GESER BESAR SUDUT θ</span><span>360°</span>
              </div>
              <input 
                type="range" min="0" max="360" step="1" 
                value={angle} 
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setAngle(Number(e.target.value));
                  if (scanStatusAlert) setScanStatusAlert(false);
                }} 
                className="w-full accent-[#39BFFF] cursor-pointer" 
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
                  className={`flex-1 py-2 rounded-lg font-orbitron text-xs md:text-sm font-bold border transition-all cursor-pointer ${
                    mode === 'SIN'
                      ? 'bg-[#39FF88]/20 border-[#39FF88] text-[#39FF88] shadow-[0_0_15px_rgba(57,255,136,0.35)]'
                      : 'bg-[#061C2D] border-slate-700 text-slate-400 hover:border-[#39FF88]/50 hover:text-slate-200'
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
                  className={`flex-1 py-2 rounded-lg font-orbitron text-xs md:text-sm font-bold border transition-all cursor-pointer ${
                    mode === 'COS'
                      ? 'bg-[#39BFFF]/20 border-[#39BFFF] text-[#39BFFF] shadow-[0_0_15px_rgba(57,191,255,0.35)]'
                      : 'bg-[#061C2D] border-slate-700 text-slate-400 hover:border-[#39BFFF]/50 hover:text-slate-200'
                  }`}
                >
                  cos(θ)
                </button>
              </div>
            </div>
          </section>

          {/* PANEL GRAFIK SINYAL */}
          <section className={`bg-gradient-to-b from-[#0b2940]/95 to-[#061626]/95 rounded-2xl border flex flex-col p-4 transition-colors relative overflow-hidden min-h-0 ${
            scanStatusAlert
              ? 'border-red-500/70 shadow-[0_0_28px_rgba(239,68,68,0.28)]'
              : 'border-[#39BFFF]/30 shadow-[0_0_28px_rgba(10,41,64,0.55)]'
          }`}>
            <div className="flex items-center justify-between gap-2 mb-1">
              <h2 className="font-orbitron font-bold text-[#39BFFF] text-sm md:text-base tracking-widest uppercase">GRAFIK SINYAL TRIGOVERSE</h2>
              <span className={`font-mono text-[10px] px-2 py-0.5 rounded border ${mode === 'SIN' ? 'border-[#39FF88]/50 text-[#39FF88] bg-[#39FF88]/10' : 'border-[#39BFFF]/50 text-[#39BFFF] bg-[#39BFFF]/10'}`}>
                GRAFIK: y = {mode.toLowerCase()}(θ)
              </span>
            </div>
            <p className="text-[11px] md:text-xs font-mono text-slate-200 mb-2.5">
              MISI ({currentTarget ? currentTarget.name : 'SELESAI'}): {isSimulationComplete ? 'Semua sasaran telah ditemukan.' : <>Pilih fungsi &amp; sudut agar <span className="text-amber-300 font-bold"><MathText text={currentTarget?.mathText ?? ''} /></span></>}
            </p>
            
            <div className="flex-1 w-full bg-[#03101b] rounded-xl border border-[#31536B] relative overflow-hidden shadow-[inset_0_0_24px_rgba(0,0,0,0.45)] min-h-0">
               <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block"></canvas>
            </div>
            
            <div className={`mt-3 p-3 rounded-xl flex items-center justify-between gap-3 transition-colors ${
              isSimulationComplete
                ? 'bg-[#39FF88]/10 border border-[#39FF88]/50'
                : scanStatusAlert
                  ? 'bg-red-950/70 border border-red-500 shadow-[0_0_16px_rgba(239,68,68,0.25)]'
                  : 'bg-[#061C2D]/80 border border-[#31536B]'
            }`}>
              <div className="min-w-0">
                <p className={`text-[9px] font-mono tracking-widest ${scanStatusAlert ? 'text-red-300 font-bold' : 'text-slate-400'}`}>
                  {scanStatusAlert ? '✕ PERINGATAN PEMINDAIAN' : 'STATUS PEMINDAIAN'}
                </p>
                <p className={`text-xs font-orbitron font-bold mt-0.5 truncate ${
                  isSimulationComplete ? 'text-[#39FF88]' : scanStatusAlert ? 'text-red-200' : 'text-[#E5F5FF]'
                }`}>
                  {isSimulationComplete ? 'SEMUA SASARAN TEREKAM.' : scanStatusMsg}
                </p>
              </div>
              
              {!isSimulationComplete ? (
                <button onClick={handleScan} className="shrink-0 px-4 py-2 bg-[#FF6478] hover:bg-[#ff7f90] text-white font-orbitron font-bold text-xs rounded-lg shadow-[0_0_15px_rgba(255,100,120,0.4)] flex items-center gap-1.5 cursor-pointer transition-all">
                  <Target className="w-4 h-4"/> PINDAI SINYAL
                </button>
              ) : (
                <button onClick={advanceStory} className="shrink-0 px-5 py-2 bg-[#39FF88] text-[#061C2D] font-orbitron font-bold text-xs rounded-lg shadow-[0_0_15px_#39FF88] flex items-center gap-1.5 cursor-pointer transition-all">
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

/** Pertarungan puncak (/boss) */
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
                  <button key={opt.id} onClick={() => setSelectedAnswer(opt.id)} className={`cursor-pointer p-3.5 rounded-xl border text-left text-sm font-mono transition-all ${selectedAnswer === opt.id ? 'border-cyan-400 bg-cyan-950/80 text-cyan-200' : 'border-slate-800 bg-slate-900/60'}`}>
                    <MathText text={opt.text} />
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
              <h3 className="font-orbitron font-bold text-2xl text-emerald-300">PROGRAM PERUSAK DIBERSIHKAN!</h3>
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

/** Layar penutup (/quotes) */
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
          <span>PENUTUP MISI // MISI SELESAI</span>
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
          — William Paul Thurston (Peraih Medali Fields)
        </cite>

        <p className="font-rajdhani text-sm sm:text-base text-slate-400 max-w-lg mx-auto leading-relaxed mb-8">
          Dengan menguasai trigonometri, kamu tidak hanya memecahkan soal ujian sekolah—kamu menguasai bahasa yang digunakan para insinyur, pelaut, dan penjelajah antariksa untuk mengubah dunia.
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

/** Menu utama (/menu) */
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
          className="cursor-pointer w-full p-4 rounded-xl bg-slate-900/90 hover:bg-cyan-950/80 border border-cyan-500/40 hover:border-cyan-400 text-left font-orbitron text-sm font-bold flex items-center justify-between shadow-lg transition-all group"
        >
          <div className="flex items-center gap-3">
            <Play className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span>HALAMAN PEMBUKA</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-400" />
        </button>

        <button
          onClick={() => navigate('/intro')}
          className="cursor-pointer w-full p-4 rounded-xl bg-slate-900/90 hover:bg-cyan-950/80 border border-cyan-500/40 hover:border-cyan-400 text-left font-orbitron text-sm font-bold flex items-center justify-between shadow-lg transition-all group"
        >
          <div className="flex items-center gap-3">
            <Terminal className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span>PENGANTAR CERITA INTERAKTIF</span>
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
