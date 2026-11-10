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
  Sparkles
} from 'lucide-react';
import { calculateTrigRadar } from '../utils/trigoverse';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Target, Activity, ShieldAlert, Cpu } from 'lucide-react'; 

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
        {/* Latar Belakang Pangkalan Utama */}
        <img 
          src="/assets/bg-pangkalan.jpg" 
          alt="Base Background" 
          className="w-full h-full object-cover opacity-50 mix-blend-luminosity" 
        />
        {/* Gradien Gelap untuk Keterbacaan Teks (Kiri ke Kanan) */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent"></div>
        {/* Efek Grid Teknis & Scanline Subtil */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_20%,transparent_100%)] pointer-events-none"></div>
      </div>

      {/* 2. TOP HUD (Heads Up Display) */}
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
        
        {/* Indikator Waktu Teknis */}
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
          
          {/* Status Klasifikasi Misi */}
          <div className="flex items-center gap-4">
            <span className="px-3 py-1.5 bg-red-500/10 border border-red-500/30 text-red-400 font-mono text-[10px] md:text-xs tracking-[0.2em] font-bold rounded flex items-center gap-2 shadow-[0_0_10px_rgba(239,68,68,0.2)]">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              OMEGA CLEARANCE
            </span>
            <span className="font-mono text-[10px] md:text-xs text-slate-500 tracking-widest hidden md:inline-block">
              // DEPLOYMENT PROTOCOL INITIATED
            </span>
          </div>

          {/* Tipografi Judul Misi */}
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

          {/* Blok Spesifikasi Teknis (Detail Mission Brief) */}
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

          {/* TOMBOL START MISSION (Sci-Fi Button Design) */}
          <div className="mt-6 md:mt-10 relative inline-block group w-fit">
            {/* Glow di belakang tombol */}
            <div className="absolute inset-0 bg-cyan-500/20 blur-xl group-hover:bg-cyan-400/40 group-active:bg-cyan-600/50 transition-all duration-500"></div>
            
            <button 
              onClick={() => {
                // Mainkan suara pendek jika Anda memiliki Audio API, contoh:
                // new Audio('/assets/click-sound.mp3').play().catch(() => {});
                navigate('/map');
              }} 
              className="relative flex items-stretch bg-slate-900 border border-cyan-500 hover:border-cyan-300 text-cyan-400 hover:text-slate-900 overflow-hidden transition-all duration-300 cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.2)] active:scale-95"
            >
              {/* Efek sapuan warna (Fill) saat di Hover */}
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
         {/* Indikator Bar Memuat Sistem */}
         <div className="flex gap-1 md:gap-1.5 opacity-80">
           {[1, 2, 3, 4, 5, 6].map((i) => (
             <div key={i} className={`w-6 h-1 md:w-10 md:h-1.5 rounded-sm ${i <= 4 ? 'bg-cyan-500 shadow-[0_0_8px_#06b6d4]' : 'bg-slate-800'}`}></div>
           ))}
         </div>
      </footer>

      {/* Keyframe Kustom untuk Animasi Masuk */}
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
 * Menampilkan gambar layar utuh dari PDF beserta titik tombol interaktif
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
 * Interactive learning puzzle level for sector story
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
      {/* Background Radar Line */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#0369a1_0%,_#020617_75%)] opacity-30 pointer-events-none" />

      {/* Header */}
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

      {/* Main Content: Story & Math Interactive Console */}
      <main className="relative z-10 max-w-4xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-6 my-auto items-center">
        {/* Left: Tactical Brief & Mikael Dialog */}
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
            <div className="text-slate-400">RUMUS KUNCI:</div>
            <div className="text-base text-cyan-200 font-bold">{levelInfo.formula}</div>
          </div>

          {solved && (
            <div className="mt-4 p-3 bg-emerald-950/80 border border-emerald-500/60 rounded-lg text-emerald-300 text-sm flex items-center gap-2 animate-bounce">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>Sandi Trigonometri Terverifikasi! Sektor Berhasil Diamankan!</span>
            </div>
          )}
        </div>

        {/* Right: Radar Simulator & Angle Controls */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-6 backdrop-blur-md flex flex-col items-center">
          <h4 className="font-orbitron text-xs text-slate-400 uppercase tracking-wider mb-4">
            SIMULATOR KALIBRASI SUDUT RADAR
          </h4>

          {/* Radar Dial Graphic */}
          <div className="relative w-48 h-48 rounded-full border-2 border-cyan-500/50 bg-slate-950 flex items-center justify-center mb-4">
            {/* Crosshairs */}
            <div className="absolute inset-0 border-t border-b border-cyan-500/20 top-1/2 -translate-y-1/2" />
            <div className="absolute inset-0 border-l border-r border-cyan-500/20 left-1/2 -translate-x-1/2" />
            
            {/* Angle Indicator Line */}
            <div
              style={{ transform: `rotate(-${angle}deg)` }}
              className="absolute w-24 h-0.5 bg-gradient-to-r from-transparent to-red-400 left-1/2 origin-left transition-transform duration-200"
            >
              <div className="absolute right-0 -top-1 w-2.5 h-2.5 rounded-full bg-red-400 shadow-[0_0_10px_#ef4444]" />
            </div>

            <div className="text-center font-mono">
              <div className="text-3xl font-bold font-orbitron text-cyan-300">{angle}°</div>
              <div className="text-[10px] text-slate-400">SUDUT ELEVASI</div>
            </div>
          </div>

          {/* Calculated Output Values */}
          <div className="grid grid-cols-2 gap-2 w-full text-xs font-mono mb-4 text-center">
            <div className="p-2 bg-black/50 border border-slate-800 rounded">
              <span className="text-slate-400">sin({angle}°): </span>
              <strong className="text-cyan-300">{radarData.sin}</strong>
            </div>
            <div className="p-2 bg-black/50 border border-slate-800 rounded">
              <span className="text-slate-400">cos({angle}°): </span>
              <strong className="text-cyan-300">{radarData.cos}</strong>
            </div>
          </div>

          {/* Angle Slider */}
          <div className="w-full mb-4">
            <label className="text-xs font-mono text-slate-400 mb-1 block">
              Atur Sudut Radar: {angle}°
            </label>
            <input
              type="range"
              min="0"
              max="90"
              step="15"
              value={angle}
              onChange={(e) => setAngle(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
              <span>0°</span>
              <span>30°</span>
              <span>45°</span>
              <span>60°</span>
              <span>90°</span>
            </div>
          </div>

          {/* Action Button */}
          {!solved ? (
            <button
              onClick={handleVerify}
              className="w-full py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white font-orbitron text-xs tracking-wider uppercase rounded-lg transition-colors cursor-pointer"
            >
              UJI KALIBRASI SUDUT
            </button>
          ) : (
            <button
              onClick={() => navigate('/map')}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-orbitron text-xs tracking-wider uppercase rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <span>KEMBALI KE PETA SEKTOR</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 flex items-center justify-between text-xs font-mono text-slate-500 border-t border-slate-800 pt-3">
        <span>SISTEM NAVIGASI: KILANG AEGIS OCEAN-X</span>
        <button
          onClick={() => navigate('/boss')}
          className="text-cyan-400 hover:underline cursor-pointer"
        >
          Lompat ke Boss Stage ➔
        </button>
      </footer>
    </div>
  );
};

/**
 * 4. BossStage (/boss)
 * Climactic boss fight against the cyber terrorist AI
 */
export const BossStage: React.FC = () => {
  const navigate = useNavigate();
  const [bossHp, setBossHp] = useState<number>(100);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const question = {
    prompt: "Malware Kastolan mengunci katup turbin dengan rumus: Jika tan(θ) = 1 pada kuadran I, berapa nilai dari sudut θ?",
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
    } else {
      setFeedback("SALAH! Nilai tangen tidak cocok, pertahanan Kastolan masih aktif.");
    }
  };

  return (
    <div className="w-screen h-screen relative overflow-hidden bg-gradient-to-b from-red-950/40 via-black to-black text-white flex flex-col justify-between p-6 select-none">
      {/* Background Threat Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(#ef4444_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between border-b border-red-900/60 pb-3">
        <div className="flex items-center gap-3">
          <ShieldAlert className="w-6 h-6 text-red-500 animate-pulse" />
          <h1 className="font-orbitron font-bold text-lg md:text-xl text-red-400">
            RUANG KONTROL INTI: KASTOLAN MAIN FRAME
          </h1>
        </div>

        <button
          onClick={() => navigate('/map')}
          className="px-3.5 py-1.5 rounded-lg border border-slate-700 hover:border-slate-500 text-xs font-mono text-slate-300 transition-colors cursor-pointer"
        >
          KEMBALI KE PETA
        </button>
      </header>

      {/* Boss Health Bar & Core Status */}
      <main className="relative z-10 max-w-3xl mx-auto w-full my-auto space-y-6">
        <div className="bg-black/70 border border-red-500/50 rounded-2xl p-6 backdrop-blur-md shadow-[0_0_40px_rgba(239,68,68,0.3)]">
          {/* Boss Header */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500 animate-ping" />
              <h2 className="font-orbitron font-bold text-red-300 text-lg">
                AI ROOT OVERLORD: KASTOLAN V.3
              </h2>
            </div>
            <span className="font-mono text-sm text-red-400 font-bold">HP: {bossHp}%</span>
          </div>

          {/* Health Bar */}
          <div className="w-full h-4 bg-slate-900 rounded-full overflow-hidden border border-red-900 mb-6">
            <div
              style={{ width: `${bossHp}%` }}
              className="h-full bg-gradient-to-r from-red-600 via-rose-500 to-amber-500 transition-all duration-500"
            />
          </div>

          {bossHp > 0 ? (
            <div>
              <p className="font-rajdhani text-lg text-slate-200 mb-4 leading-relaxed">
                {question.prompt}
              </p>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {question.options.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setSelectedAnswer(opt.id)}
                    className={`p-3.5 rounded-xl border text-left text-sm font-mono transition-all cursor-pointer ${
                      selectedAnswer === opt.id
                        ? 'border-cyan-400 bg-cyan-950/80 text-cyan-200 shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                        : 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    {opt.text}
                  </button>
                ))}
              </div>

              {feedback && (
                <div className={`p-3 rounded-lg text-sm font-mono mb-4 ${
                  feedback.includes('BERHASIL') ? 'bg-emerald-950 text-emerald-300' : 'bg-red-950 text-red-300'
                }`}>
                  {feedback}
                </div>
              )}

              <button
                onClick={handleAttack}
                disabled={selectedAnswer === null}
                className="w-full py-3 bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white font-orbitron font-bold text-sm tracking-wider uppercase rounded-xl shadow-[0_0_20px_rgba(239,68,68,0.5)] transition-all cursor-pointer"
              >
                EKSEKUSI PEMULIHAN SISTEM
              </button>
            </div>
          ) : (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center mx-auto text-emerald-400">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="font-orbitron font-bold text-2xl text-emerald-300">
                KASTOLAN MALWARE DIBERSIHKAN!
              </h3>
              <p className="text-slate-300 font-rajdhani text-base max-w-md mx-auto">
                Kilang minyak Aegis Ocean-X berhasil diselamatkan oleh Agen Mikael dan Agen Kaela. Pasokan energi negara aman!
              </p>
              <button
                onClick={() => navigate('/quotes')}
                className="px-8 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-orbitron font-bold text-sm rounded-xl shadow-[0_0_25px_rgba(6,182,212,0.6)] cursor-pointer inline-flex items-center gap-2"
              >
                <span>LIHAT KESIMPULAN &amp; KATA BIJAK</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center text-xs font-mono text-slate-500">
        RUANG BRANKAS SENTRAL AEGIS OCEAN-X // PROTOKOL PENYELESAIAN TINGKAT OMEGA
      </footer>
    </div>
  );
};

/**
 * 5. EndQuotes (/quotes)
 * Closing victory quotes celebrating mathematics
 */
export const EndQuotes: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="w-screen h-screen relative overflow-hidden bg-[radial-gradient(ellipse_at_center,_#1e1b4b_0%,_#090d16_60%,_#020617_100%)] text-white flex flex-col justify-between p-6 select-none">
      {/* Background Starfield Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:32px_32px] opacity-20 pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between border-b border-indigo-900/60 pb-3">
        <div className="flex items-center gap-2 text-cyan-400 font-orbitron text-sm">
          <Sparkles className="w-4 h-4" />
          <span>DEBRIEFING AKHIR // MISI SELESAI</span>
        </div>
        <button
          onClick={() => navigate('/menu')}
          className="px-3.5 py-1.5 rounded-lg border border-slate-700 hover:border-cyan-400 text-xs font-mono text-slate-300 transition-colors cursor-pointer"
        >
          MENU UTAMA
        </button>
      </header>

      {/* Quote Card */}
      <main className="relative z-10 max-w-2xl mx-auto w-full text-center my-auto bg-slate-950/80 border border-indigo-500/40 rounded-3xl p-8 md:p-12 backdrop-blur-md shadow-[0_0_50px_rgba(99,102,241,0.25)]">
        <div className="w-14 h-14 rounded-full bg-cyan-500/10 border border-cyan-400/50 flex items-center justify-center mx-auto mb-6 text-cyan-300">
          <Award className="w-7 h-7" />
        </div>

        <blockquote className="font-orbitron text-xl sm:text-2xl md:text-3xl font-bold text-slate-100 leading-snug mb-6 neon-glow-cyan">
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
            onClick={() => navigate('/')}
            className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-orbitron text-xs font-bold tracking-wider uppercase rounded-xl shadow-lg transition-all cursor-pointer"
          >
            MAIN LAGI DARI AWAL
          </button>
          <button
            onClick={() => navigate('/menu')}
            className="w-full sm:w-auto px-6 py-3 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-orbitron text-xs font-bold tracking-wider uppercase rounded-xl transition-all cursor-pointer"
          >
            MENU UTAMA
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center text-xs font-mono text-slate-500">
        TRIGOVERSE 2026 // MEDIA PEMBELAJARAN MATEMATIKA BERBASIS CERITA VISUAL NOVEL
      </footer>
    </div>
  );
};

/**
 * 6. MainMenu (/menu)
 * Main navigational hub for Trigoverse
 */
export const MainMenu: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="w-screen h-screen relative overflow-hidden bg-[radial-gradient(ellipse_at_center,_#0b132b_0%,_#020617_100%)] text-white flex flex-col justify-between p-6 select-none">
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e915_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e915_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
          <span className="font-orbitron font-bold text-white text-base tracking-wider">TRIGOVERSE HUB</span>
        </div>
        <span className="font-mono text-xs text-slate-400">AKADEMI OCEANIC // PUSAT KONTROL</span>
      </header>

      {/* Center Navigation Options */}
      <main className="relative z-10 max-w-md mx-auto w-full my-auto space-y-3">
        <div className="text-center mb-6">
          <h1 className="font-orbitron font-black text-3xl sm:text-4xl text-white neon-glow-cyan uppercase mb-1">
            MENU UTAMA
          </h1>
          <p className="font-rajdhani text-sm text-cyan-300">Pilih modul operasional Trigoverse</p>
        </div>

        <button
          onClick={() => navigate('/')}
          className="w-full p-4 rounded-xl bg-slate-900/90 hover:bg-cyan-950/80 border border-cyan-500/40 hover:border-cyan-400 text-left font-orbitron text-sm font-bold flex items-center justify-between shadow-lg transition-all cursor-pointer group"
        >
          <div className="flex items-center gap-3">
            <Play className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span>HALAMAN DEPAN (SPLASH SCREEN)</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-400" />
        </button>

        <button
          onClick={() => navigate('/intro')}
          className="w-full p-4 rounded-xl bg-slate-900/90 hover:bg-cyan-950/80 border border-cyan-500/40 hover:border-cyan-400 text-left font-orbitron text-sm font-bold flex items-center justify-between shadow-lg transition-all cursor-pointer group"
        >
          <div className="flex items-center gap-3">
            <Terminal className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span>INTRO CERITA VISUAL NOVEL (/intro)</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-400" />
        </button>

        <button
          onClick={() => navigate('/confirmation')}
          className="w-full p-4 rounded-xl bg-slate-900/90 hover:bg-cyan-950/80 border border-cyan-500/40 hover:border-cyan-400 text-left font-orbitron text-sm font-bold flex items-center justify-between shadow-lg transition-all cursor-pointer group"
        >
          <div className="flex items-center gap-3">
            <ShieldAlert className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span>KONFIRMASI MISI (/confirmation)</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-400" />
        </button>

        <button
          onClick={() => navigate('/map')}
          className="w-full p-4 rounded-xl bg-slate-900/90 hover:bg-cyan-950/80 border border-cyan-500/40 hover:border-cyan-400 text-left font-orbitron text-sm font-bold flex items-center justify-between shadow-lg transition-all cursor-pointer group"
        >
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span>PETA SEKTOR KILANG (/map)</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-400" />
        </button>

        <button
          onClick={() => navigate('/boss')}
          className="w-full p-4 rounded-xl bg-red-950/40 hover:bg-red-950/70 border border-red-500/40 hover:border-red-400 text-left font-orbitron text-sm font-bold flex items-center justify-between shadow-lg transition-all cursor-pointer group"
        >
          <div className="flex items-center gap-3">
            <Cpu className="w-5 h-5 text-red-400 group-hover:scale-110 transition-transform" />
            <span className="text-red-300">BOSS STAGE: KASTOLAN (/boss)</span>
          </div>
          <ChevronRight className="w-4 h-4 text-red-400" />
        </button>
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center text-xs font-mono text-slate-500">
        TRIGOVERSE 2026 // DIBANGUN DENGAN REACT, VITE, TAILWIND &amp; REACT-ROUTER-DOM
      </footer>
    </div>
  );
};
