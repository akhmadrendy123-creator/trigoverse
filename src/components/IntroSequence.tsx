import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FastForward, ArrowLeft } from 'lucide-react'; // Ditambahkan ArrowLeft

export const IntroSequence: React.FC = () => {
  const navigate = useNavigate();
  const [currentDialogIndex, setCurrentDialogIndex] = useState<number>(0);
  const [isTyping, setIsTyping] = useState<boolean>(true);
  const [displayedText, setDisplayedText] = useState<string>('');
  
  const typewriterTimeoutRef = useRef<any>(null);

  // ARRAY ALUR CERITA LENGKAP 
  const comicSlides = [
    { 
      id: 1, type: "intro-video", src: "/assets/bg-sekolah.mp4", text: "Suatu pagi di SMA X Oceanic..." 
    },
    { 
      id: 2, type: "dialogue", bg: "/assets/bg-kelas.jpg", char: "/assets/mikael-nguap.png", pos: "left-[-10%] md:left-0", bubblePos: "top-[10%] md:top-[15%] left-[10%] md:left-[32%]", tailPosition: "left", speaker: "MIKAEL", 
      text: "Duh, El... soal trigonometri tadi benar-benar bikin otak mau pecah. Mending disuruh push rank game lima jam nonstop daripada ngerjain soal sudut-sudut ini." 
    },
    { 
      id: 3, type: "dialogue", bg: "/assets/bg-kelas.jpg", char: "/assets/kaela-santai.png", pos: "right-[-10%] md:right-0", bubblePos: "top-[10%] md:top-[15%] right-[10%] md:right-[32%]", tailPosition: "right", speaker: "KAELA", 
      text: "Santai kali, Kel. Materi itu penting buat hidup kita. Apalagi Oecanic adalah negara Kepulauan, pasti kita harus paham materi ini. Ayo semangat, Kel. Kita harus lulus tepat waktu biar bisa lanjut ke Akademi Oceanic." 
    },
    { 
      id: 4, type: "dialogue", bg: "/assets/bg-kelas.jpg", char: "/assets/mikael-kaget.png", pos: "left-[-10%] md:left-0", bubblePos: "top-[10%] md:top-[15%] left-[10%] md:left-[32%]", tailPosition: "left", speaker: "MIKAEL", 
      text: "El! Gawat ada bahaya!" 
    },
    { 
      id: 5, type: "full-image", src: "/assets/panel-alert.jpg", isAlert: true 
    },
    { 
      id: 6, type: "dialogue", bg: "/assets/bg-kelas.jpg", isDark: true, char: "/assets/kaela-terbang.png", pos: "right-[-10%] md:right-0", bubblePos: "top-[10%] md:top-[15%] right-[10%] md:right-[32%]", tailPosition: "right", speaker: "KAELA", 
      text: "Panggilan enkripsi dari Markas Pusat. Ubah frekuensi audio ke Mode Privat, Mikael." 
    },
    { 
      id: 7, type: "dialogue", bg: "/assets/bg-kelas.jpg", isDark: true, char: "/assets/mikael-terbang.png", pos: "left-[-10%] md:left-0", bubblePos: "top-[10%] md:top-[15%] left-[10%] md:left-[32%]", tailPosition: "left", speaker: "MIKAEL", 
      text: "Terhubung. Agen Mikael dan Agen Kaila siap menerima instruksi." 
    },
    { 
      id: 8, type: "dialogue", bg: "/assets/bg-jenderal.jpg", char: null, pos: "", bubblePos: "top-[15%] md:top-[20%] right-[5%] md:right-[10%]", tailPosition: "left", speaker: "TUAN JENDERAL", 
      text: "Mikael, Kaila. Waktu bersantai kalian selesai. Kita punya situasi Darurat !!" 
    },
    { 
      id: 9, type: "dialogue", avatarMode: true, bg: "/assets/bg-hologram.jpg", char: "/assets/jenderal.png", tailPosition: "left", speaker: "TUAN JENDERAL", 
      text: "Tiga puluh menit yang lalu, Kilang Minyak Raksasa 'Ultra Oceanic-X' milik negara di Laut Selatan disusupi dan dikuasai sepenuhnya oleh kelompok teroris 'Phoenix Network'." 
    },
    { 
      id: 10, type: "dialogue", avatarMode: true, bg: "/assets/bg-pesawat.jpg", char: "/assets/mikael-terbang.png", tailPosition: "left", speaker: "MIKAEL", 
      text: "Kilang 'Ultra Oceanic-X'? Bukankah itu penopang 60% pasokan energi negara kita, Jenderal?" 
    },
    { 
      id: 11, type: "dialogue", avatarMode: true, bg: "/assets/bg-pesawat.jpg", char: "/assets/jenderal.png", tailPosition: "right", speaker: "TUAN JENDERAL", 
      text: "Tepat. Mereka memblokir seluruh jalur. Mereka mengunci seluruh sistem menggunakan kode khusus. Dari pengamatan mata-mata kita, kode enkripsi tersebut menggunakan Fungsi dan Persamaan Trigonometri." 
    },
    { 
      id: 12, type: "dialogue", avatarMode: true, bg: "/assets/bg-pesawat.jpg", char: "/assets/jenderal.png", tailPosition: "right", speaker: "TUAN JENDERAL", 
      text: "Tugas kalian berdua adalah menyusup ke kilang tersebut dan ambil alih sistemnya diam-diam. Hati-hati! Jika penyusupan ketahuan dan kilang meledak, hanya dalam hitungan minggu negara kita lumpuh." 
    },
    { 
      id: 13, type: "dialogue", avatarMode: true, bg: "/assets/bg-pesawat.jpg", char: "/assets/mikael-terbang.png", tailPosition: "left", speaker: "MIKAEL", 
      text: "Siap laksanakan, Jenderal! Kami akan berusaha sebaik mungkin." 
    },
    { 
      id: 14, type: "dialogue", avatarMode: true, bg: "/assets/bg-pesawat.jpg", char: "/assets/kaela-terbang.png", tailPosition: "right", speaker: "KAELA", 
      text: "Ayo berangkat, Mikael! Kita lewat jalur rahasia menuju dermaga. Kita harus bergerak lewat laut untuk menghindari kecurigaan mereka." 
    },
    { 
      id: 15, type: "dialogue", avatarMode: true, bg: "/assets/bg-peta-laut.jpg", char: "/assets/jenderal.png", tailPosition: "left", speaker: "TUAN JENDERAL", 
      text: "Misi utama kalian adalah mengambil alih kilang. Tapi hati-hati! Kalian akan menggunakan radar sudut istimewa untuk berjaga-jaga jika ada jebakan di tengah laut." 
    },
    { 
      id: 16, type: "dialogue", avatarMode: true, bg: "/assets/bg-peta-laut.jpg", char: "/assets/jenderal.png", tailPosition: "left", speaker: "TUAN JENDERAL", 
      text: "Lalu, ketika masuk ke dalam kilang, kalian harus memecahkan kode masuk menggunakan identitas trigonometri. Kita belum tahu pasti, tapi jebakan itu pasti tentang fungsi trigonometri." 
    },
    { 
      id: 17, type: "dialogue", avatarMode: true, bg: "/assets/bg-peta-laut.jpg", char: "/assets/jenderal.png", tailPosition: "left", speaker: "TUAN JENDERAL", 
      text: "Hologram peta yang sudah kujelaskan tadi sudah kukirim ke kalian. Segeralah kembali setelah menyelesaikan misi!" 
    },
    { 
      id: 18, type: "dialogue", avatarMode: true, bg: "/assets/bg-peta-laut.jpg", char: "/assets/kaela-terbang.png", tailPosition: "right", speaker: "KAELA", 
      text: "Siap, Jenderal. Terimakasih atas arahannya, kami tidak akan mengecewakanmu!" 
    },
    { 
      id: 19, type: "dialogue", avatarMode: true, bg: "/assets/bg-peta-laut.jpg", char: "/assets/mikael-terbang.png", tailPosition: "left", speaker: "MIKAEL", 
      text: "Ayo kita siapkan kapal kita, El!" 
    }
  ];

  const currentSlide = comicSlides[currentDialogIndex] || comicSlides[0];
  const fullText = currentSlide.text || "";

  useEffect(() => {
    if (currentSlide.type === "full-image") {
      setIsTyping(false);
      return;
    }
    setIsTyping(true);
    setDisplayedText('');
    let charIndex = 0;
    const speed = 35; 

    const typeNextChar = () => {
      if (charIndex < fullText.length) {
        charIndex++;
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
  }, [currentDialogIndex, fullText, currentSlide.type]);

  const advanceDialogue = () => {
    if (currentDialogIndex < comicSlides.length - 1) {
      setCurrentDialogIndex((prev) => prev + 1);
    } else {
      navigate('/confirmation');
    }
  };

  const handleScreenClick = () => {
    if (isTyping && currentSlide.type !== "full-image") {
      if (typewriterTimeoutRef.current) clearTimeout(typewriterTimeoutRef.current);
      setDisplayedText(fullText);
      setIsTyping(false);
    } else {
      advanceDialogue();
    }
  };

  return (
    <>
      <style>
        {`
          @keyframes customShake {
            0% { transform: translate(2px, 1px) rotate(0deg); }
            10% { transform: translate(-1px, -2px) rotate(-1deg); }
            20% { transform: translate(-3px, 0px) rotate(1deg); }
            30% { transform: translate(3px, 2px) rotate(0deg); }
            40% { transform: translate(1px, -1px) rotate(1deg); }
            50% { transform: translate(-1px, 2px) rotate(-1deg); }
            60% { transform: translate(-3px, 1px) rotate(0deg); }
            70% { transform: translate(3px, 1px) rotate(-1deg); }
            80% { transform: translate(-1px, -1px) rotate(1deg); }
            90% { transform: translate(1px, 2px) rotate(0deg); }
            100% { transform: translate(1px, -2px) rotate(-1deg); }
          }
          .animate-custom-shake {
            animation: customShake 0.4s infinite;
          }
        `}
      </style>

      <div
        onClick={handleScreenClick}
        className="w-screen h-screen relative overflow-hidden select-none cursor-pointer flex items-center justify-center bg-black"
      >
        {/* TOMBOL KEMBALI (KIRI ATAS) */}
        <div className="absolute top-4 left-4 md:top-6 md:left-6 z-50 pointer-events-auto">
          <button
            onClick={(e) => { e.stopPropagation(); navigate('/'); }}
            className="px-3 py-2 md:px-4 md:py-2 rounded-lg bg-black/60 border border-slate-600 text-white text-xs font-bold tracking-widest uppercase flex items-center gap-2 hover:bg-white hover:text-black transition-all cursor-pointer shadow-lg"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden md:inline">KEMBALI</span>
          </button>
        </div>

        {/* TOMBOL SKIP (KANAN ATAS) */}
        <div className="absolute top-4 right-4 md:top-6 md:right-6 z-50 pointer-events-auto">
          <button
            onClick={(e) => { e.stopPropagation(); navigate('/confirmation'); }}
            className="px-3 py-2 md:px-4 md:py-2 rounded-lg bg-black/60 border border-slate-600 text-white text-xs font-bold tracking-widest uppercase flex items-center gap-2 hover:bg-white hover:text-black transition-all cursor-pointer shadow-lg"
          >
            <span className="hidden md:inline">SKIP INTRO</span>
            <span className="md:hidden">SKIP</span>
            <FastForward className="w-4 h-4" />
          </button>
        </div>

        {/* RENDER KONTEN (VIDEO/GAMBAR/DIALOG) */}
        {currentSlide.type === "intro-video" && (
          <>
            <video src={currentSlide.src} autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover z-0 opacity-70 pointer-events-none" />
            <div className="z-10 text-white text-3xl md:text-5xl font-mono tracking-widest text-center animate-pulse drop-shadow-[0_0_15px_rgba(0,0,0,1)] px-8">
              {displayedText}
              {isTyping && <span className="inline-block w-3 h-8 md:h-12 ml-3 bg-white align-middle shadow-[0_0_10px_rgba(255,255,255,0.8)]" />}
            </div>
          </>
        )}

        {currentSlide.type === "dialogue" && (
          <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
            <img src={currentSlide.bg} alt="Latar Belakang" className={`absolute inset-0 w-full h-full object-cover ${currentSlide.isDark ? 'opacity-80' : ''}`} />
            {currentSlide.isDark && <div className="absolute inset-0 bg-black/75 mix-blend-multiply" />}
          </div>
        )}

        {currentSlide.type === "full-image" && (
          <div className={`absolute inset-0 w-full h-full z-10 pointer-events-none ${currentSlide.isAlert ? 'animate-custom-shake' : ''}`}>
            <img src={currentSlide.src} alt="Panel Komik" className="absolute inset-0 w-full h-full object-cover" />
            {currentSlide.isAlert && (
              <div className="absolute inset-0 z-20 pointer-events-none">
                <div className="absolute inset-0 bg-red-900/30" />
                <div className="absolute inset-0 border-[8px] md:border-[16px] border-red-600/80" />
              </div>
            )}
          </div>
        )}

        {currentSlide.type === "dialogue" && currentSlide.avatarMode && (
          <div className="absolute bottom-[10%] md:bottom-[15%] left-1/2 -translate-x-1/2 w-[90%] max-w-4xl flex items-end gap-4 md:gap-6 z-30 animate-[fadeIn_0.3s_ease-out]">
            {currentSlide.tailPosition === 'left' && currentSlide.char && (
              <img src={currentSlide.char} className="w-20 h-20 md:w-32 md:h-32 rounded-full border-[3px] md:border-4 border-blue-400 object-cover object-top shadow-[0_0_20px_rgba(59,130,246,0.6)] flex-shrink-0" />
            )}
            <div className="flex-1 bg-white/95 backdrop-blur-sm text-slate-900 p-5 md:p-6 rounded-2xl md:rounded-3xl shadow-[0_15px_40px_rgba(0,0,0,0.5)] border-[3px] border-slate-200 relative">
              <div className="font-black text-sm md:text-lg text-blue-800 border-b-2 border-slate-200 pb-2 mb-2 tracking-widest uppercase">{currentSlide.speaker}</div>
              <div className="text-sm md:text-xl leading-relaxed font-semibold">
                {displayedText}
                {isTyping && <span className="inline-block w-2 h-4 md:h-5 ml-1 bg-blue-500 animate-pulse align-middle" />}
              </div>
              {currentSlide.tailPosition === 'left' ? (
                <div className="absolute top-[50%] -left-4 md:-left-5 w-0 h-0 border-t-[10px] border-t-transparent border-r-[15px] md:border-r-[20px] border-r-white border-b-[10px] border-b-transparent translate-y-[-50%] drop-shadow-md"></div>
              ) : (
                <div className="absolute top-[50%] -right-4 md:-right-5 w-0 h-0 border-t-[10px] border-t-transparent border-l-[15px] md:border-l-[20px] border-l-white border-b-[10px] border-b-transparent translate-y-[-50%] drop-shadow-md"></div>
              )}
            </div>
            {currentSlide.tailPosition === 'right' && currentSlide.char && (
              <img src={currentSlide.char} className="w-20 h-20 md:w-32 md:h-32 rounded-full border-[3px] md:border-4 border-cyan-400 object-cover object-top shadow-[0_0_20px_rgba(6,182,212,0.6)] flex-shrink-0" />
            )}
          </div>
        )}

        {currentSlide.type === "dialogue" && !currentSlide.avatarMode && (
          <>
            {currentSlide.char && (
              <img src={currentSlide.char} alt={currentSlide.speaker} className={`absolute h-[90vh] md:h-[130vh] max-w-none object-contain object-bottom translate-y-[20%] md:translate-y-[35%] ${currentSlide.pos} drop-shadow-[0_0_25px_rgba(0,0,0,0.85)] z-20 animate-[fadeIn_0.3s_ease-out] pointer-events-none`} />
            )}
            <div className={`absolute w-[80%] md:max-w-xl bg-white text-slate-900 p-6 md:p-8 rounded-[2rem] shadow-[0_15px_40px_rgba(0,0,0,0.5)] border-[3px] border-slate-200 z-30 ${currentSlide.bubblePos}`}> <div className="font-black text-lg md:text-xl text-blue-800 border-b-2 border-slate-200 pb-2 mb-3 tracking-widest uppercase">{currentSlide.speaker}</div> <div className="text-base md:text-xl leading-relaxed font-semibold"> {displayedText} {isTyping && <span className="inline-block w-2 h-4 md:h-5 ml-1 bg-blue-500 animate-pulse align-middle" />} </div> {currentSlide.tailPosition === 'right' ? ( <div className="absolute top-[25\%] md:top-[30\%] -right-5 md:-right-6 w-0 h-0 border-t-[10px] md:border-t-[15px] border-t-transparent border-l-[20px] md:border-l-[25px] border-l-white border-b-[10px] md:border-b-[15px] border-b-transparent drop-shadow-md"></div> ) : ( <div className="absolute top-[25\%] md:top-[30\%] -left-5 md:-left-6 w-0 h-0 border-t-[10px] md:border-t-[15px] border-t-transparent border-r-[20px] md:border-r-[25px] border-r-white border-b-[10px] md:border-b-[15px] border-b-transparent drop-shadow-md"></div> )} </div> </> )}  <div className="absolute bottom-4 md:bottom-6 text-white/60 text-[10px] md:text-xs font-mono tracking-widest pointer-events-none animate-pulse z-40"> KLIK LAYAR UNTUK MELANJUTKAN </div> </div> </> ); };  export default IntroSequence; ```  ---  ### 2. File `src/components/DummyScreens.tsx` Buka file ini, hapus seluruh isinya hingga kosong, lalu *paste* ulang dengan kode yang telah saya tambahkan tombol kembalinya (`LevelMap`, `MainMenu`, dan header `ConfirmationScreen`).  ```tsx import React, { useState } from 'react'; import { useNavigate, useParams, Link } from 'react-router-dom'; import { ShieldAlert, MapPin, Award, ArrowLeft, Play, Cpu, CheckCircle2, ChevronRight, Terminal, Radio, Sparkles, Target, Activity } from 'lucide-react'; import { calculateTrigRadar } from '../utils/trigoverse';  /** * 1. ConfirmationScreen (/confirmation) */ export const ConfirmationScreen: React.FC = () => { const navigate = useNavigate();  return ( <div className="w-screen h-screen bg-slate-950 relative overflow-hidden select-none font-sans text-slate-200 flex flex-col"> <div className="absolute inset-0 z-0"> <img src="/assets/bg-pangkalan.jpg" alt="Base Background" className="w-full h-full object-cover opacity-50 mix-blend-luminosity" /> <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent"></div> <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80\%_80\%_at_50\%_50\%,#000_20\%,transparent_100\%)] pointer-events-none"></div> </div>  <header className="relative z-10 w-full px-6 py-5 md:px-12 md:py-8 flex justify-between items-start border-b border-cyan-500/20 bg-slate-950/30 backdrop-blur-sm shadow-[0_10px_30px_rgba(0,0,0,0.5)]"> <div className="flex items-center gap-3 md:gap-4"> {/* TOMBOL KEMBALI KE INTRO */} <button onClick={() => navigate('/intro')} className="p-2 md:p-2.5 rounded-lg bg-slate-900 border border-cyan-500/40 text-cyan-400 hover:bg-cyan-500 hover:text-slate-900 transition-colors cursor-pointer shadow-[0_0_10px_rgba(6,182,212,0.2)] mr-1 md:mr-2" title="Kembali ke Cerita" > <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" /> </button>  <div className="w-10 h-10 md:w-12 md:h-12 rounded bg-cyan-950/50 border border-cyan-500/40 flex items-center justify-center relative overflow-hidden"> <ShieldAlert className="w-5 h-5 md:w-6 md:h-6 text-cyan-400 z-10" /> <div className="absolute inset-0 bg-cyan-400/20 animate-pulse"></div> </div> <div> <h2 className="font-orbitron font-bold text-cyan-400 tracking-wider text-sm md:text-lg">AEGIS COMMAND</h2> <div className="font-mono text-[10px] md:text-xs text-slate-400 flex items-center gap-2 mt-0.5"> <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> SECURE CONNECTION ESTABLISHED </div> </div> </div>  <div className="text-right hidden sm:block"> <div className="font-mono text-[10px] md:text-xs text-slate-500 mb-1 tracking-widest">LOCAL SYS. TIME</div> <div className="font-orbitron text-cyan-300/70 tracking-widest text-sm md:text-base"> 2026.11.10 // 06:03:00 </div> </div> </header>  <main className="relative z-10 flex-1 flex items-center px-6 md:px-16 lg:px-24"> <div className="max-w-4xl w-full flex flex-col gap-6 md:gap-8 animate-[fadeInLeft_1s_ease-out]"> <div className="flex items-center gap-4"> <span className="px-3 py-1.5 bg-red-500/10 border border-red-500/30 text-red-400 font-mono text-[10px] md:text-xs tracking-[0.2em] font-bold rounded flex items-center gap-2 shadow-[0_0_10px_rgba(239,68,68,0.2)]"> <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span> OMEGA CLEARANCE </span> <span className="font-mono text-[10px] md:text-xs text-slate-500 tracking-widest hidden md:inline-block"> // DEPLOYMENT PROTOCOL INITIATED </span> </div>  <div className="flex flex-col"> <h3 className="font-sans text-lg md:text-2xl text-cyan-400 font-light tracking-[0.2em] mb-1"> MISI KELAS OMEGA: </h3> <h1 className="font-orbitron font-black text-4xl md:text-6xl lg:text-7xl text-white uppercase tracking-tight leading-[1.1] drop-shadow-[0_0_30px_rgba(6,182,212,0.3)]"> ULTRA OCEANIC-X </h1> <h2 className="font-orbitron font-bold text-xl md:text-3xl lg:text-4xl text-slate-300 uppercase tracking-[0.3em] mt-2 md:mt-4"> AMBIL ALIH KILANG </h2> </div>  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-l-2 border-cyan-500/50 pl-5 md:pl-8 py-3 md:py-4 mt-2 md:mt-6 bg-gradient-to-r from-cyan-950/40 to-transparent max-w-2xl"> <div className="flex flex-col gap-1"> <span className="font-mono text-[9px] md:text-[10px] text-slate-400 tracking-widest">TARGET LOCATION</span> <span className="font-sans font-semibold text-xs md:text-sm text-cyan-100 flex items-center gap-2"><Target className="w-3.5 h-3.5 text-cyan-500"/> Sektor Selatan</span> </div> <div className="flex flex-col gap-1"> <span className="font-mono text-[9px] md:text-[10px] text-slate-400 tracking-widest">THREAT ANALYSIS</span> <span className="font-sans font-semibold text-xs md:text-sm text-red-300 flex items-center gap-2"><Activity className="w-3.5 h-3.5 text-red-500"/> Phoenix Network</span> </div> <div className="flex flex-col gap-1"> <span className="font-mono text-[9px] md:text-[10px] text-slate-400 tracking-widest">ENCRYPTION TYPE</span> <span className="font-sans font-semibold text-xs md:text-sm text-cyan-100 flex items-center gap-2"><Cpu className="w-3.5 h-3.5 text-cyan-500"/> Trigonometric AI</span> </div> </div>  <div className="mt-6 md:mt-10 relative inline-block group w-fit"> <div className="absolute inset-0 bg-cyan-500/20 blur-xl group-hover:bg-cyan-400/40 group-active:bg-cyan-600/50 transition-all duration-500"></div> <button onClick={() => navigate('/map')} className="relative flex items-stretch bg-slate-900 border border-cyan-500 hover:border-cyan-300 text-cyan-400 hover:text-slate-900 overflow-hidden transition-all duration-300 cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.2)] active:scale-95" > <div className="absolute inset-0 bg-cyan-400 translate-x-[-100\%] group-hover:translate-x-0 transition-transform duration-300 ease-out z-0"></div> <div className="relative z-10 flex items-center"> <div className="px-6 py-4 md:px-10 md:py-5 font-orbitron font-bold text-base md:text-2xl tracking-[0.2em]"> START MISSION </div> <div className="px-4 py-4 md:px-6 md:py-5 border-l border-cyan-500/30 group-hover:border-slate-900/20 flex items-center justify-center bg-cyan-950/60 group-hover:bg-transparent backdrop-blur-sm"> <ChevronRight className="w-5 h-5 md:w-8 md:h-8" /> </div> </div> </button> </div> </div> </main>  <footer className="relative z-10 w-full px-6 py-4 md:px-12 md:py-6 flex justify-between items-end border-t border-slate-800 bg-slate-950/50"> <div className="font-mono text-[8px] md:text-[10px] text-slate-500 tracking-[0.2em] space-y-1"> <div>SYS.VER: 4.8.9.2026</div> <div>AUTHORIZATION: JENDERAL ALI // AGEN MIKAEL // AGEN KAELA</div> </div> <div className="flex gap-1 md:gap-1.5 opacity-80"> {[1, 2, 3, 4, 5, 6].map((i) => ( <div key={i} className={`w-6 h-1 md:w-10 md:h-1.5 rounded-sm ${i <= 4 ? 'bg-cyan-500 shadow-[0_0_8px_#06b6d4]' : 'bg-slate-800'}`}></div>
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
      {/* TOMBOL KEMBALI KE KONFIRMASI MISI */}
      <button 
        onClick={() => navigate('/confirmation')}
        className="absolute top-4 left-4 md:top-6 md:left-6 z-50 px-3 py-2 md:px-4 md:py-2.5 bg-slate-900/80 border border-cyan-500/50 text-cyan-400 text-xs md:text-sm font-bold font-orbitron tracking-widest uppercase rounded-lg hover:bg-cyan-500 hover:text-slate-900 transition-colors cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.4)] flex items-center gap-2"
      >
        <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" />
        <span className="hidden sm:inline">KEMBALI</span>
      </button>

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
            className="p-1.5 rounded-lg border border-slate-700 hover:border-cyan-400 text-slate-300 transition-colors cursor-pointer flex items-center gap-2"
            aria-label="Kembali ke Peta"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-xs font-mono hidden sm:inline">PETA</span>
          </button>
          <h1 className="font-orbitron font-bold text-lg md:text-xl text-cyan-400">
            {levelInfo.title}
          </h1>
        </div>

        <span className="font-mono text-xs text-slate-400 bg-slate-900 border border-slate-700 px-3 py-1 rounded hidden md:block">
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

        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-6 backdrop-blur-md flex flex-col items-center">
          <h4 className="font-orbitron text-xs text-slate-400 uppercase tracking-wider mb-4">
            SIMULATOR KALIBRASI SUDUT RADAR
          </h4>
          <div className="relative w-48 h-48 rounded-full border-2 border-cyan-500/50 bg-slate-950 flex items-center justify-center mb-4">
            <div className="absolute inset-0 border-t border-b border-cyan-500/20 top-1/2 -translate-y-1/2" />
            <div className="absolute inset-0 border-l border-r border-cyan-500/20 left-1/2 -translate-x-1/2" />
            <div
              style={{ transform: `rotate(-
