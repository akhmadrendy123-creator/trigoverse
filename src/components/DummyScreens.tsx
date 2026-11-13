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


// === TIPE DATA KETAT TYPESCRIPT (Mengurangi galat kompilasi pada Vercel) ===
type SceneType = {
  type: 'dialogue' | 'simulation' | 'materi';
  bg?: string;
  char?: string;
  speaker?: string;
  tail?: 'left' | 'right';
  text?: string;
  materiType?: 'segitiga45' | 'segitiga3060' | 'tabel' | 'cheatcode' | 'kuadran';
};

const HALF_FRACTION_TOKEN = '{{HALF_FRACTION}}';
const SIN_OVER_COS_TOKEN = '{{SIN_OVER_COS}}';

// === DATA ALUR CERITA SEKTOR 1 ===
// CATATAN MATEMATIS: Pecahan ditampilkan tegak; nilai desimal pendekatan ditandai dengan ≈.
const sektor1Sequence: SceneType[] = [
  { type: 'dialogue', bg: '/assets/bg-kabin-radar1.jpg', char: '/assets/mikael-terbang.png', speaker: 'MIKAEL', tail: 'left', text: 'Misi kita sangat penting untuk pasokan energi negara kita. Ada apa, El? Kenapa radarnya tiba-tiba berbunyi?' },
  { type: 'dialogue', bg: '/assets/bg-kabin-radar1.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: 'Radar kita mendeteksi ada ranjau yang tersebar. Tapi, kita belum tahu di kedalaman seberapa ranjau itu berada. Kita harus memanfaatkan radar sudut istimewa. Radar ini berbentuk grafik sin θ dan grafik cos θ. Kita harus memasukkan sudutnya secara manual supaya kita bisa mengetahui kedalaman pasti ranjau itu berada.' },
  
  { type: 'simulation' },
  
  { type: 'dialogue', bg: '/assets/bg-kabin-radar.jpg', char: '/assets/mikael-terbang.png', speaker: 'MIKAEL', tail: 'left', text: 'Fiuh, untung kita berhasil mendeteksi setiap ranjau yang tersebar di berbagai kedalaman. Tapi, kenapa ya kok radar kita baru bisa mendeteksinya secara manual dengan menyesuaikan sudutnya?' },
  { type: 'dialogue', bg: '/assets/bg-kabin-radar.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: 'Itu karena radar kita menggunakan grafik fungsi trigonometri untuk mendeteksi di kedalaman tertentu. Grafik itu akan berubah menyesuaikan sudut yang kita masukkan.' },
  { type: 'dialogue', bg: '/assets/bg-kabin-radar.jpg', char: '/assets/mikael-terbang.png', speaker: 'MIKAEL', tail: 'left', text: 'Tapi kenapa mereka hanya meletakkan ranjau itu di kedalaman yang sesuai dengan sudut tertentu? Ada apa dengan sudut-sudut tersebut?' },
  { type: 'dialogue', bg: '/assets/bg-kabin-radar.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: `Sudut-sudut itu disebut sudut istimewa karena nilai sinus dan kosinusnya dapat dinyatakan secara tepat dengan bilangan sederhana dan bentuk akar. Contohnya, sin 30° = ${HALF_FRACTION_TOKEN}. Untuk sudut 25°, nilai sin 25° tidak memiliki bentuk sederhana seperti itu; nilai desimalnya tidak berakhir dan tidak berulang, yaitu ≈ 0,4226…` },
  { type: 'dialogue', bg: '/assets/bg-kabin-radar.jpg', char: '/assets/mikael-terbang.png', speaker: 'MIKAEL', tail: 'left', text: 'Oh, begitu. Dari mana nilai sinus dan kosinus sudut istimewa itu berasal?' },
  { type: 'dialogue', bg: '/assets/bg-kabin-radar.jpg', char: '/assets/kaela-terbang.png', speaker: 'KAELA', tail: 'right', text: 'Pada segitiga siku-siku, sinus θ adalah perbandingan panjang sisi di depan θ dengan sisi miring, sedangkan kosinus θ adalah perbandingan panjang sisi siku-siku yang berdekatan dengan θ dengan sisi miring. Sisi miring selalu berhadapan dengan sudut siku-siku. Nilai tepatnya dapat kita peroleh dari segitiga khusus. Misalnya, jika kedua sisi siku-siku masing-masing panjangnya 1, berapakah panjang sisi miringnya menurut Teorema Pythagoras?' },
  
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
      <span className={`border-b ${lineClassName} px-1`}>{top}</span>
      <span className="px-1">{bottom}</span>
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

const drawCanvasMathText = (ctx: CanvasRenderingContext2D, text: string, x: number, y: number) => {
  const parts = text.split(HALF_FRACTION_TOKEN);
  const fontSize = Number(ctx.font.match(/(\d+(?:\.\d+)?)px/)?.[1] ?? 10);
  let cursorX = x;

  parts.forEach((part, index) => {
    ctx.fillText(part, cursorX, y);
    cursorX += ctx.measureText(part).width;

    if (index < parts.length - 1) {
      const fractionWidth = Math.max(ctx.measureText('1').width, ctx.measureText('2').width) + 2;
      const centerX = cursorX + fractionWidth / 2;
      const textColor = typeof ctx.fillStyle === 'string' ? ctx.fillStyle : '#ffffff';
      ctx.fillText('1', centerX - ctx.measureText('1').width / 2, y - fontSize * 0.45);
      ctx.beginPath();
      ctx.moveTo(cursorX + 1, y - fontSize * 0.15);
      ctx.lineTo(cursorX + fractionWidth - 1, y - fontSize * 0.15);
      ctx.strokeStyle = textColor;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillText('2', centerX - ctx.measureText('2').width / 2, y + fontSize * 0.65);
      cursorX += fractionWidth + fontSize * 0.1;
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
  
  // Sasaran nilai fungsi trigonometri
  // k dipakai untuk perhitungan komputer; kText dan mathText menjaga notasi nilai eksak di layar.
  const initialTargets = [
    { mode: 'SIN', k: 0.5, kText: HALF_FRACTION_TOKEN, mathText: `sin(θ) = ${HALF_FRACTION_TOKEN}`, found: false, name: 'ALPHA' },
    { mode: 'COS', k: 0.5, kText: HALF_FRACTION_TOKEN, mathText: `cos(θ) = ${HALF_FRACTION_TOKEN}`, found: false, name: 'BETA' },
    { mode: 'SIN', k: 1.0, kText: '1', mathText: 'sin(θ) = 1', found: false, name: 'GAMMA' },
  ];
  const [radarTargets, setRadarTargets] = useState(initialTargets);
  const currentTargetIndex = radarTargets.findIndex(t => !t.found);
  const currentTarget = currentTargetIndex !== -1 ? radarTargets[currentTargetIndex] : null;
  const isSimulationComplete = currentTargetIndex === -1;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>();

  // Keadaan kuis
  const [quizInput, setQuizInput] = useState('');
  const [quizError, setQuizError] = useState(false);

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

  // Logika kanvas untuk grafik Kartesius
  useEffect(() => {
    if (currentScene.type !== 'simulation' || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Menyesuaikan ukuran gambar dengan kepadatan layar
    const rect = canvas.parentElement!.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    
    const renderGraph = () => {
      const w = canvas.width;
      const h = canvas.height;
      const pad = 40;
      
      const time = Date.now();
      const pulseAlpha = (Math.sin(time / 200) + 1) / 2; // Nilai kilau berkisar dari 0 hingga 1

      ctx.clearRect(0, 0, w, h);

      // Kisi bidang Kartesius
      ctx.beginPath();
      ctx.moveTo(pad, pad); ctx.lineTo(pad, h - pad); // Sumbu y
      ctx.moveTo(pad, h/2); ctx.lineTo(w - pad, h/2); // Sumbu x
      ctx.strokeStyle = 'rgba(49, 83, 107, 0.5)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Penanda skala sumbu
      ctx.fillStyle = '#E5F5FF';
      ctx.font = '10px sans-serif';
      ctx.fillText("0°", pad - 5, h/2 + 15);
      ctx.fillText("360°", w - pad, h/2 + 15);
      ctx.fillText("1", pad - 15, pad);
        ctx.fillText("−1", pad - 20, h - pad);

      const activeMode = currentTarget ? currentTarget.mode : mode;
      
      // Menggambar kurva trigonometri
      ctx.beginPath();
      for (let x = 0; x <= 360; x += 2) {
        const rad = (x * Math.PI) / 180;
        const val = activeMode === 'SIN' ? Math.sin(rad) : Math.cos(rad);
        const plotX = pad + (x / 360) * (w - 2 * pad);
        const plotY = h/2 - (val * (h/2 - pad));
        if (x === 0) ctx.moveTo(plotX, plotY);
        else ctx.lineTo(plotX, plotY);
      }
      ctx.strokeStyle = '#39BFFF';
      ctx.lineWidth = 3;
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#39BFFF';
      ctx.stroke();
      ctx.shadowBlur = 0; // Menghapus efek cahaya untuk gambar berikutnya

      // Menggambar garis sasaran yang berdenyut
      if (currentTarget) {
        const targetY = h/2 - (currentTarget.k * (h/2 - pad));
        
        ctx.beginPath();
        ctx.moveTo(pad, targetY);
        ctx.lineTo(w - pad, targetY);
        ctx.strokeStyle = `rgba(255, 100, 120, ${0.4 + pulseAlpha * 0.6})`;
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 6]);
        ctx.shadowBlur = 5 + pulseAlpha * 10;
        ctx.shadowColor = '#FF6478';
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.shadowBlur = 0;
        
        ctx.fillStyle = `rgba(255, 100, 120, ${0.8 + pulseAlpha * 0.2})`;
        ctx.font = 'bold 10px sans-serif';
        drawCanvasMathText(ctx, `SASARAN: y = ${currentTarget.kText}`, pad + 10, targetY - 10);
      }

      // Menyorot titik sudut yang sedang dipilih
      const currentRad = (angle * Math.PI) / 180;
      const currentVal = activeMode === 'SIN' ? Math.sin(currentRad) : Math.cos(currentRad);
      const pointX = pad + (angle / 360) * (w - 2 * pad);
      const pointY = h/2 - (currentVal * (h/2 - pad));

      // Garis proyeksi tegak
      ctx.beginPath();
      ctx.moveTo(pointX, h/2);
      ctx.lineTo(pointX, pointY);
      ctx.strokeStyle = 'rgba(57, 255, 136, 0.5)';
      ctx.stroke();

      // Titik saat ini
      ctx.beginPath();
      ctx.arc(pointX, pointY, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#39FF88';
      
      // Menandai ketika nilai tepat mengenai sasaran
      let isHit = false;
      if (currentTarget) {
        const hitVal = activeMode === 'SIN' ? Math.sin((angle * Math.PI) / 180) : Math.cos((angle * Math.PI) / 180);
        if (Math.abs(hitVal - currentTarget.k) < 1e-9) {
          isHit = true;
          ctx.shadowBlur = 15 + pulseAlpha * 15;
          ctx.shadowColor = '#39FF88';
        }
      }
      ctx.fill();
      ctx.shadowBlur = 0;

      // Menampilkan nilai pada titik yang dipilih
      ctx.fillStyle = '#E5F5FF';
      drawCanvasMathText(ctx, `${activeMode.toLowerCase()}(${angle}°) = ${formatTrigValue(activeMode, angle)}`, pointX + 10, pointY - 10);

      animFrameRef.current = requestAnimationFrame(renderGraph);
    };

    renderGraph();
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [angle, mode, currentScene, currentTarget]);

  const handleScan = () => {
    if (!currentTarget) return;
    const hitVal = currentTarget.mode === 'SIN' ? Math.sin((angle * Math.PI) / 180) : Math.cos((angle * Math.PI) / 180);
    
    if (Math.abs(hitVal - currentTarget.k) < 1e-9) {
      const newTargets = [...radarTargets];
      newTargets[currentTargetIndex].found = true;
      setRadarTargets(newTargets);
      
      const nextTarget = newTargets.find(t => !t.found);
      if (nextTarget) {
        setMode(nextTarget.mode as 'SIN' | 'COS');
      }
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

  // ==========================================
  // MENAMPILKAN MATERI DAN KUIS
  // ==========================================
  if (currentScene.type === 'materi') {
    return (
      <div className="w-screen h-screen relative bg-[#020711] text-white flex flex-col items-center justify-center select-none overflow-hidden">
        <img src={currentScene.bg || ''} className="absolute inset-0 w-full h-full object-cover opacity-25 blur-[1px] scale-105 pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.07)_1px,transparent_1px)] bg-[size:36px_36px] opacity-60 pointer-events-none"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(6,182,212,0.2)_0%,_rgba(2,7,17,0.88)_72%)] pointer-events-none"></div>
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[70vw] h-64 bg-cyan-400/10 blur-[100px] animate-pulse pointer-events-none"></div>
        
        <div className="relative z-10 w-full max-w-5xl max-h-[92vh] mx-4 overflow-y-auto bg-[#071522]/90 backdrop-blur-2xl border border-cyan-300/50 rounded-[1.75rem] p-4 md:p-8 shadow-[0_0_24px_rgba(34,211,238,0.35),inset_0_0_30px_rgba(8,145,178,0.12)] flex flex-col items-center">
          <div className="pointer-events-none absolute inset-2 rounded-[1.25rem] border border-cyan-200/10"></div>
          <div className="pointer-events-none absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-cyan-200 to-transparent shadow-[0_0_12px_#22d3ee]"></div>
          <header className="relative z-10 w-full flex flex-col sm:flex-row items-center justify-between gap-3 border-b border-cyan-300/20 pb-4 mb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl border border-cyan-300/50 bg-cyan-300/10 flex items-center justify-center text-cyan-200 shadow-[0_0_18px_rgba(34,211,238,0.25)]">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <p className="font-orbitron text-[10px] md:text-xs tracking-[0.24em] text-cyan-200">LABORATORIUM HOLOGRAM</p>
                <p className="font-mono text-[9px] md:text-[10px] tracking-widest text-slate-400 mt-1">MODUL MATEMATIKA · SEKTOR 01</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-300/30 bg-emerald-300/5 text-[9px] md:text-[10px] font-mono tracking-wider text-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse"></span>
              PROYEKSI AKTIF
            </div>
          </header>
          <div className="relative z-10 w-full flex flex-col items-center">
          
          {currentScene.materiType === 'segitiga45' && (
            <div className="w-full flex flex-col items-center gap-5">
              <div className="text-center">
                <p className="font-mono text-[10px] tracking-[0.3em] text-cyan-200/70 mb-2">BENTUK AKAR DARI SEGITIGA KHUSUS</p>
                <h2 className="font-orbitron text-xl md:text-2xl text-cyan-200 font-bold">TEOREMA PYTHAGORAS</h2>
                <span className="inline-flex mt-3 px-3 py-1 rounded-full border border-cyan-300/30 bg-cyan-300/10 text-xs text-cyan-100">SEGITIGA 45°–45°–90°</span>
              </div>
              <div className="relative p-3 md:p-5 rounded-2xl border border-cyan-300/30 bg-[#03101b]/80 shadow-[inset_0_0_25px_rgba(6,182,212,0.12),0_0_24px_rgba(6,182,212,0.15)]">
                <div className="absolute inset-0 rounded-2xl bg-[linear-gradient(rgba(34,211,238,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.06)_1px,transparent_1px)] bg-[size:18px_18px] pointer-events-none"></div>
                <svg viewBox="0 0 100 100" className="relative w-48 h-48 md:w-64 md:h-64 drop-shadow-[0_0_15px_#06b6d4]">
                  <polygon points="10,90 90,90 10,10" fill="rgba(6,182,212,0.15)" stroke="#67e8f9" strokeWidth="2"/>
                  <rect x="10" y="80" width="10" height="10" fill="none" stroke="#67e8f9" strokeWidth="1"/>
                  <text x="22" y="32" fill="white" fontSize="8">45°</text>
                  <text x="66" y="82" fill="white" fontSize="8">45°</text>
                  <text x="50" y="98" fill="white" fontSize="8">1</text>
                  <text x="2" y="55" fill="white" fontSize="8">1</text>
                  <text x="55" y="45" fill="#facc15" fontSize="9" fontWeight="bold">c = ?</text>
                </svg>
              </div>
              <div className="w-full max-w-lg grid sm:grid-cols-2 gap-3">
                <div className="rounded-xl border border-cyan-300/25 bg-cyan-950/40 p-4 text-center">
                  <p className="font-mono text-[10px] tracking-widest text-cyan-200/70">HUBUNGAN SISI</p>
                  <p className="font-mono text-lg md:text-xl text-white mt-2">a² + b² = c²</p>
                  <p className="font-mono text-sm text-cyan-100 mt-1">1² + 1² = c²</p>
                </div>
                <div className="rounded-xl border border-amber-300/30 bg-amber-950/20 p-4 flex flex-col items-center justify-center gap-3">
                  <span className="font-mono text-sm text-center text-slate-100">Tentukan panjang sisi miring c.</span>
                  <div className="flex gap-2 w-full">
                    <button aria-label="Sisipkan tanda akar" onClick={insertRootSymbol} className="bg-slate-800 hover:bg-slate-700 text-white font-mono px-3 py-2 rounded-lg border border-slate-500 cursor-pointer">√</button>
                    <input type="text" value={quizInput} onChange={(e) => setQuizInput(e.target.value)} className={`flex-1 min-w-0 bg-slate-900 text-white font-mono px-4 py-2 rounded-lg outline-none border ${quizError ? 'border-red-500 animate-shake' : 'border-cyan-500/40 focus:border-cyan-300'}`} placeholder="Tulis jawaban" />
                    <button onClick={() => handleQuizSubmit('√2')} className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-4 py-2 rounded-lg font-bold cursor-pointer shadow-[0_0_14px_rgba(34,211,238,0.35)]">PERIKSA</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentScene.materiType === 'segitiga3060' && (
            <div className="w-full flex flex-col items-center gap-5">
              <div className="text-center">
                <p className="font-mono text-[10px] tracking-[0.3em] text-cyan-200/70 mb-2">PENURUNAN NILAI DENGAN PYTHAGORAS</p>
                <h2 className="font-orbitron text-xl md:text-2xl text-cyan-200 font-bold">SEGITIGA 30°–60°–90°</h2>
                <span className="inline-flex mt-3 px-3 py-1 rounded-full border border-cyan-300/30 bg-cyan-300/10 text-xs text-cyan-100">TINGGI MEMBAGI ALAS MENJADI DUA</span>
              </div>
              <div className="relative p-3 md:p-5 rounded-2xl border border-cyan-300/30 bg-[#03101b]/80 shadow-[inset_0_0_25px_rgba(6,182,212,0.12),0_0_24px_rgba(6,182,212,0.15)]">
                <div className="absolute inset-0 rounded-2xl bg-[linear-gradient(rgba(34,211,238,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.06)_1px,transparent_1px)] bg-[size:18px_18px] pointer-events-none"></div>
                <svg viewBox="0 0 100 100" className="relative w-48 h-48 md:w-64 md:h-64 drop-shadow-[0_0_15px_#06b6d4]">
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
                <div className="rounded-xl border border-cyan-300/25 bg-cyan-950/40 p-4 text-center">
                  <p className="font-mono text-[10px] tracking-widest text-cyan-200/70">SISI MIRING, ALAS, DAN TINGGI</p>
                  <p className="font-mono text-lg md:text-xl text-white mt-2">t² + 1² = 2²</p>
                  <p className="font-mono text-sm text-cyan-100 mt-1">t² = 4 − 1</p>
                </div>
                <div className="rounded-xl border border-amber-300/30 bg-amber-950/20 p-4 flex flex-col items-center justify-center gap-3">
                  <span className="font-mono text-sm text-center text-slate-100">Tentukan panjang tinggi t.</span>
                  <div className="flex gap-2 w-full">
                    <button aria-label="Sisipkan tanda akar" onClick={insertRootSymbol} className="bg-slate-800 hover:bg-slate-700 text-white font-mono px-3 py-2 rounded-lg border border-slate-500 cursor-pointer">√</button>
                    <input type="text" value={quizInput} onChange={(e) => setQuizInput(e.target.value)} className={`flex-1 min-w-0 bg-slate-900 text-white font-mono px-4 py-2 rounded-lg outline-none border ${quizError ? 'border-red-500 animate-shake' : 'border-cyan-500/40 focus:border-cyan-300'}`} placeholder="Tulis jawaban" />
                    <button onClick={() => handleQuizSubmit('√3')} className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-4 py-2 rounded-lg font-bold cursor-pointer shadow-[0_0_14px_rgba(34,211,238,0.35)]">PERIKSA</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {['tabel', 'cheatcode', 'kuadran'].includes(currentScene.materiType as string) && (
            <div className="w-full flex flex-col items-center">
              <p className="font-mono text-[10px] tracking-[0.28em] text-cyan-200/70 mb-2">PETA NILAI DAN HUBUNGAN TRIGONOMETRI</p>
              <h2 className="font-orbitron text-xl md:text-2xl text-cyan-100 font-bold mb-6 pb-3 border-b border-cyan-300/30 text-center drop-shadow-[0_0_12px_rgba(34,211,238,0.45)]">
                {currentScene.materiType === 'tabel' && 'TABEL SUDUT ISTIMEWA'}
                {currentScene.materiType === 'cheatcode' && 'POLA NILAI SINUS DAN KOSINUS'}
                {currentScene.materiType === 'kuadran' && 'TANDA FUNGSI TRIGONOMETRI PADA KUADRAN'}
              </h2>
              
              {currentScene.materiType === 'tabel' && (
                <div className="w-full max-w-3xl">
                  <p className="font-mono text-xs md:text-sm text-slate-300 text-center mb-4">Nilai tepat fungsi sinus dan kosinus untuk sudut 0° hingga 90°.</p>
                  <div className="overflow-x-auto rounded-2xl border border-cyan-300/40 bg-[#03101b]/90 shadow-[0_0_24px_rgba(6,182,212,0.2)]">
                  <table className="w-full min-w-[540px] border-collapse text-sm md:text-lg">
                    <thead>
                      <tr className="bg-gradient-to-r from-cyan-950 via-cyan-900 to-indigo-950 text-cyan-100 font-orbitron">
                        <th className="border-b border-r border-cyan-300/25 p-3">θ</th>
                        <th className="border-b border-r border-cyan-300/25 p-3">0°</th>
                        <th className="border-b border-r border-cyan-300/25 p-3">30°</th>
                        <th className="border-b border-r border-cyan-300/25 p-3">45°</th>
                        <th className="border-b border-r border-cyan-300/25 p-3">60°</th>
                        <th className="border-b border-cyan-300/25 p-3">90°</th>
                      </tr>
                    </thead>
                    <tbody className="text-center font-mono text-cyan-50">
                      <tr className="bg-cyan-950/35 hover:bg-cyan-900/35 transition-colors">
                        <td className="border-b border-r border-cyan-300/20 p-3 font-bold text-cyan-300 font-sans">sin θ</td>
                        <td className="border-b border-r border-cyan-300/20 p-3">0</td>
                        <td className="border-b border-r border-cyan-300/20 p-3"><MathFraction top="1" bottom="2" /></td>
                        <td className="border-b border-r border-cyan-300/20 p-3"><MathFraction top="√2" bottom="2" /></td>
                        <td className="border-b border-r border-cyan-300/20 p-3"><MathFraction top="√3" bottom="2" /></td>
                        <td className="border-b border-cyan-300/20 p-3">1</td>
                      </tr>
                      <tr className="hover:bg-fuchsia-950/20 transition-colors">
                        <td className="border-r border-cyan-300/20 p-3 font-bold text-fuchsia-300 font-sans">cos θ</td>
                        <td className="border-r border-cyan-300/20 p-3">1</td>
                        <td className="border-r border-cyan-300/20 p-3"><MathFraction top="√3" bottom="2" /></td>
                        <td className="border-r border-cyan-300/20 p-3"><MathFraction top="√2" bottom="2" /></td>
                        <td className="border-r border-cyan-300/20 p-3"><MathFraction top="1" bottom="2" /></td>
                        <td className="p-3">0</td>
                      </tr>
                    </tbody>
                  </table>
                  </div>
                </div>
              )}

              {currentScene.materiType === 'cheatcode' && (
                 <div className="w-full max-w-2xl p-5 md:p-7 bg-gradient-to-br from-[#101126] via-[#071522] to-[#03101b] border border-fuchsia-300/40 rounded-2xl text-center shadow-[0_0_28px_rgba(217,70,239,0.2)] relative overflow-hidden">
                   <div className="absolute -top-16 right-0 w-40 h-40 bg-fuchsia-500/10 blur-3xl"></div>
                   <h3 className="relative font-orbitron text-xl md:text-2xl text-fuchsia-200 mb-4 flex items-center justify-center gap-3">
                      POLA NILAI: <MathFraction top="√n" bottom="2" lineClassName="border-fuchsia-300" />
                   </h3>
                   <p className="relative font-mono text-xs md:text-sm text-slate-300 mb-4">Untuk θ = 0°, 30°, 45°, 60°, 90°, gunakan n secara berurutan.</p>
                   <div className="relative grid sm:grid-cols-2 gap-3 text-sm md:text-base">
                     <div className="rounded-xl border border-cyan-300/25 bg-cyan-950/40 p-4">
                       <p className="font-bold text-cyan-200 mb-2">sin θ</p>
                       <p className="font-mono text-cyan-100">n = 0, 1, 2, 3, 4</p>
                     </div>
                     <div className="rounded-xl border border-fuchsia-300/25 bg-fuchsia-950/30 p-4">
                       <p className="font-bold text-fuchsia-200 mb-2">cos θ</p>
                       <p className="font-mono text-fuchsia-100">n = 4, 3, 2, 1, 0</p>
                     </div>
                   </div>
                 </div>
              )}

              {currentScene.materiType === 'kuadran' && (
                <div className="w-full max-w-2xl flex flex-col items-center">
                  <div className="relative w-full h-72 md:h-80 border border-cyan-300/35 rounded-2xl overflow-hidden bg-[#020913] shadow-[0_0_24px_rgba(6,182,212,0.14)]">
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.07)_1px,transparent_1px)] bg-[size:28px_28px]"></div>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(34,211,238,0.13)_0%,_transparent_55%)]"></div>
                    <div className="absolute top-0 bottom-0 left-1/2 w-px bg-cyan-300 shadow-[0_0_10px_#22d3ee]"></div>
                    <div className="absolute left-0 right-0 top-1/2 h-px bg-cyan-300 shadow-[0_0_10px_#22d3ee]"></div>
                    <span className="absolute top-1 left-1/2 -translate-x-1/2 text-[10px] font-mono text-cyan-200">y</span>
                    <span className="absolute right-1 top-1/2 -translate-y-1/2 text-[10px] font-mono text-cyan-200">x</span>
                    <div className="absolute top-3 right-3 text-right w-[46%] rounded-xl border border-emerald-300/20 bg-emerald-950/35 p-2 backdrop-blur-sm"><span className="text-emerald-300 font-bold text-[10px] md:text-xs">KUADRAN I · 0° &lt; θ &lt; 90°</span><br/><span className="text-[9px] md:text-[10px] text-slate-200">sin, cos, tan positif<br/>θ = α</span></div>
                    <div className="absolute top-3 left-3 text-left w-[46%] rounded-xl border border-cyan-300/20 bg-cyan-950/35 p-2 backdrop-blur-sm"><span className="text-cyan-300 font-bold text-[10px] md:text-xs">KUADRAN II · 90° &lt; θ &lt; 180°</span><br/><span className="text-[9px] md:text-[10px] text-slate-200">sin positif; cos dan tan negatif<br/>θ = 180° − α</span></div>
                    <div className="absolute bottom-3 left-3 text-left w-[46%] rounded-xl border border-amber-300/20 bg-amber-950/35 p-2 backdrop-blur-sm"><span className="text-amber-200 font-bold text-[10px] md:text-xs">KUADRAN III · 180° &lt; θ &lt; 270°</span><br/><span className="text-[9px] md:text-[10px] text-slate-200">tan positif; sin dan cos negatif<br/>θ = 180° + α</span></div>
                    <div className="absolute bottom-3 right-3 text-right w-[46%] rounded-xl border border-fuchsia-300/20 bg-fuchsia-950/35 p-2 backdrop-blur-sm"><span className="text-fuchsia-300 font-bold text-[10px] md:text-xs">KUADRAN IV · 270° &lt; θ &lt; 360°</span><br/><span className="text-[9px] md:text-[10px] text-slate-200">cos positif; sin dan tan negatif<br/>θ = 360° − α</span></div>
                  </div>
                  <p className="text-xs md:text-sm text-slate-300 mt-3 text-center">α adalah sudut acuan, dengan 0° &lt; α &lt; 90°. Sudut yang terletak tepat pada sumbu koordinat bukan bagian dari kuadran.</p>
                </div>
              )}

              <button onClick={advanceStory} className="mt-7 px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-950 font-orbitron font-bold rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.45)] flex items-center gap-2 cursor-pointer transition-all hover:-translate-y-0.5">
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
  // TAMPILAN SIMULASI RADAR
  // ==========================================
  if (currentScene.type === 'simulation') {
    return (
      <div className="w-screen h-screen bg-[#020914] text-[#E5F5FF] flex flex-col relative overflow-hidden select-none font-sans">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(57,191,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(57,191,255,0.055)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"></div>
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[80vw] h-72 bg-cyan-400/10 blur-[110px] pointer-events-none"></div>
        
        {/* KEPALA TAMPILAN */}
        <header className="relative z-10 shrink-0 p-4 md:px-7 border-b border-[#39BFFF]/30 bg-[#071a2a]/90 backdrop-blur-xl flex justify-between items-center shadow-[0_4px_30px_rgba(0,0,0,0.45)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl border border-[#39FF88]/40 bg-[#39FF88]/10 flex items-center justify-center shadow-[0_0_16px_rgba(57,255,136,0.18)]">
              <Activity className="text-[#39FF88] w-5 h-5" />
            </div>
            <div>
              <h1 className="font-orbitron font-bold text-sm md:text-lg text-[#39FF88] tracking-widest uppercase">PEMANTAU SINYAL RADAR TRIGOVERSE</h1>
              <p className="text-[10px] md:text-xs text-[#39BFFF] font-mono uppercase mt-1">STATUS MISI: {isSimulationComplete ? 'SELESAI' : 'SEDANG BERLANGSUNG'}</p>
            </div>
          </div>
          <div className="flex gap-2" aria-label="Kemajuan sasaran radar">
            {radarTargets.map((t, i) => (
              <div key={i} aria-label={`Sasaran ${i + 1}: ${t.found ? 'ditemukan' : 'belum ditemukan'}`} title={`Sasaran ${i + 1}: ${t.found ? 'ditemukan' : 'belum ditemukan'}`} className={`w-3 h-3 md:w-4 md:h-4 rounded-full border ${t.found ? 'border-[#39FF88] bg-[#39FF88] shadow-[0_0_12px_#39FF88]' : 'border-slate-600 bg-slate-800'}`}></div>
            ))}
          </div>
        </header>

        <main className="relative z-10 flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 p-4 md:p-6 items-stretch min-h-0 overflow-y-auto">
          
          {/* PANEL RADAR SUDUT */}
          <section className="bg-gradient-to-b from-[#0b2940]/95 to-[#061626]/95 rounded-2xl p-4 md:p-5 flex flex-col items-center border border-[#39BFFF]/30 shadow-[0_0_28px_rgba(10,41,64,0.55)] relative overflow-hidden">
            <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#39BFFF] to-transparent shadow-[0_0_12px_#39BFFF]"></div>
            <h2 className="absolute top-4 left-4 font-orbitron text-[10px] md:text-xs text-[#39BFFF] tracking-[0.2em]">PENGATUR SUDUT</h2>
            <span className="absolute top-4 right-4 font-mono text-[9px] text-slate-500">θ ∈ [0°, 360°]</span>
            
            {/* Lingkaran radar */}
            <div className="relative w-56 h-56 md:w-64 md:h-64 rounded-full border-2 border-[#39FF88]/50 flex items-center justify-center my-auto mt-10 shadow-[0_0_34px_rgba(57,255,136,0.16)] bg-[#061C2D]/65 backdrop-blur-sm">
              <div className="absolute inset-3 rounded-full border border-[#39BFFF]/15"></div>
              <div className="absolute inset-0 rounded-full border border-dashed border-[#39FF88]/30 animate-[spin_10s_linear_infinite]"></div>
              
              {/* Lingkaran konsentris */}
              <div className="absolute w-48 h-48 rounded-full border border-[#39FF88]/20" />
              <div className="absolute w-32 h-32 rounded-full border border-[#39FF88]/20" />
              
              {/* Garis sumbu */}
              <div className="absolute inset-0 border-t border-b border-[#39BFFF]/20" />
              <div className="absolute inset-0 border-l border-r border-[#39BFFF]/20" />
              
              {/* Jarum sudut */}
              <div style={{ transform: `rotate(-${angle}deg)` }} className="absolute w-1/2 h-[2px] bg-gradient-to-r from-transparent to-[#39FF88] left-1/2 origin-left z-10">
                <div className="absolute right-0 -top-1.5 w-3 h-3 rounded-full bg-[#39FF88] shadow-[0_0_15px_#39FF88]" />
              </div>
              
              {/* Nilai sudut */}
              <div className="absolute z-20 w-16 h-16 flex items-center justify-center bg-[#0A2940] rounded-full border border-[#39BFFF]/40 shadow-[0_0_15px_#0A2940]">
                <div className="text-xl font-bold font-orbitron text-[#E5F5FF]">{angle}°</div>
              </div>
            </div>

            {/* Penggeser sudut */}
            <div className="w-full mt-6 space-y-4">
              <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                <span>0°</span><span className="text-[#39BFFF] tracking-widest">BESAR SUDUT θ</span><span>360°</span>
              </div>
              <input 
                type="range" min="0" max="360" step="1" 
                value={angle} 
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAngle(Number(e.target.value))} 
                className="w-full accent-[#39BFFF]" 
                disabled={isSimulationComplete} 
              />
              <div className="flex gap-2">
                <button onClick={() => setMode('SIN')} className={`flex-1 py-2 rounded font-orbitron text-sm font-bold border transition-all ${mode === 'SIN' ? 'bg-[#39FF88]/20 border-[#39FF88] text-[#39FF88] shadow-[0_0_15px_rgba(57,255,136,0.3)]' : 'bg-[#061C2D] border-slate-700 text-slate-500'}`}>sin(θ)</button>
                <button onClick={() => setMode('COS')} className={`flex-1 py-2 rounded font-orbitron text-sm font-bold border transition-all ${mode === 'COS' ? 'bg-[#39FF88]/20 border-[#39FF88] text-[#39FF88] shadow-[0_0_15px_rgba(57,255,136,0.3)]' : 'bg-[#061C2D] border-slate-700 text-slate-500'}`}>cos(θ)</button>
              </div>
            </div>
          </section>

          {/* PANEL GRAFIK SINYAL */}
          <section className="bg-gradient-to-b from-[#0b2940]/95 to-[#061626]/95 rounded-2xl border border-[#39BFFF]/30 flex flex-col p-4 md:p-5 shadow-[0_0_28px_rgba(10,41,64,0.55)] relative overflow-hidden min-h-0">
            <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#39BFFF] to-transparent shadow-[0_0_12px_#39BFFF]"></div>
            <h2 className="font-orbitron font-bold text-[#39BFFF] text-base md:text-lg mb-1 tracking-widest uppercase">GRAFIK SINYAL TRIGOVERSE</h2>
            <p className="text-[10px] md:text-xs font-mono text-slate-400 mb-3">
              MISI: {isSimulationComplete ? 'Semua sasaran telah ditemukan.' : <>Temukan sudut sehingga <MathText text={currentTarget?.mathText ?? ''} /></>}
            </p>
            
            <div className="flex-1 min-h-48 w-full bg-[#03101b] rounded-xl border border-[#31536B] relative overflow-hidden shadow-[inset_0_0_24px_rgba(0,0,0,0.45)]">
               <div className="absolute inset-0 bg-[linear-gradient(rgba(57,191,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(57,191,255,0.04)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
               <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block"></canvas>
            </div>
            
            <div className={`mt-3 p-3 md:p-4 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 transition-colors ${isSimulationComplete ? 'bg-[#39FF88]/10 border border-[#39FF88]/50' : 'bg-[#061C2D]/80 border border-[#31536B]'}`}>
              <div>
                <p className="text-[10px] font-mono tracking-widest text-slate-400">STATUS PEMINDAIAN</p>
                <p className={`text-xs md:text-sm font-orbitron font-bold mt-1 ${isSimulationComplete ? 'text-[#39FF88]' : 'text-[#E5F5FF]'}`}>
                  {isSimulationComplete ? 'SEMUA SASARAN TEREKAM.' : 'Menunggu pemindaian sudut...'}
                </p>
              </div>
              
              {!isSimulationComplete ? (
                <button onClick={handleScan} className="px-5 py-2 bg-[#FF6478] hover:bg-[#ff7f90] text-white font-orbitron font-bold text-xs md:text-sm rounded-lg shadow-[0_0_15px_rgba(255,100,120,0.4)] flex items-center gap-2 cursor-pointer transition-all hover:-translate-y-0.5">
                  <Target className="w-4 h-4"/> PINDAI SINYAL
                </button>
              ) : (
                <button onClick={advanceStory} className="px-5 py-2 bg-[#39FF88] text-[#061C2D] font-orbitron font-bold text-xs md:text-sm rounded-lg shadow-[0_0_15px_#39FF88] flex items-center gap-2 cursor-pointer transition-all hover:-translate-y-0.5">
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
