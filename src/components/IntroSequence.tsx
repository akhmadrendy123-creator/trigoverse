import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FastForward, ArrowLeft, Volume2, VolumeX, Maximize2, Minimize2 } from 'lucide-react';
import { playSfx, playBgm, toggleMute, getIsMuted } from '../utils/soundEffects';

export const IntroSequence: React.FC = () => {
  const navigate = useNavigate();
  const [currentDialogIndex, setCurrentDialogIndex] = useState<number>(0);
  const [isTyping, setIsTyping] = useState<boolean>(true);
  const [displayedText, setDisplayedText] = useState<string>('');
  const [muted, setMuted] = useState<boolean>(getIsMuted());
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [canFullscreen, setCanFullscreen] = useState<boolean>(false);
  
  const typewriterTimeoutRef = useRef<any>(null);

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

  // PENAMBAHAN TIPE : any[] AGAR LOLOS SENSOR BUILD VERCEL
  const comicSlides: any[] = [
    { 
      id: 1, type: "intro-video", src: "/assets/bg-sekolah.mp4", text: "Suatu pagi di SMA X Oceanic..." 
    },
    { 
      id: 2, type: "dialogue", bg: "/assets/bg-kelas.jpg", char: "/assets/mikael-nguap.png", pos: "left-[-6%] md:left-0", bubblePos: "md:top-[15%] md:left-[32%]", tailPosition: "left", speaker: "MIKAEL", 
      text: "Duh, El... soal trigonometri tadi benar-benar bikin otak mau pecah. Mending disuruh push rank game lima jam nonstop daripada ngerjain soal sudut-sudut ini." 
    },
    { 
      id: 3, type: "dialogue", bg: "/assets/bg-kelas.jpg", char: "/assets/kaela-santai.png", pos: "right-[-6%] md:right-0", bubblePos: "md:top-[15%] md:right-[32%]", tailPosition: "right", speaker: "KAELA", 
      text: "Santai kali, Kel. Materi itu penting buat hidup kita. Apalagi Oecanic adalah negara Kepulauan, pasti kita harus paham materi ini. Ayo semangat, Kel. Kita harus lulus tepat waktu biar bisa lanjut ke Akademi Oceanic." 
    },
    { 
      id: 4, type: "dialogue", bg: "/assets/bg-kelas.jpg", char: "/assets/mikael-kaget.png", pos: "left-[-6%] md:left-0", bubblePos: "md:top-[15%] md:left-[32%]", tailPosition: "left", speaker: "MIKAEL", 
      text: "El! Gawat ada bahaya!" 
    },
    { 
      id: 5, type: "full-image", src: "/assets/panel-alert.jpg", isAlert: true 
    },
    { 
      id: 6, type: "dialogue", bg: "/assets/bg-kelas.jpg", isDark: true, char: "/assets/kaela-serius.png", pos: "right-[-6%] md:right-0", bubblePos: "md:top-[15%] md:right-[32%]", tailPosition: "right", speaker: "KAELA", 
      text: "Panggilan enkripsi dari Markas Pusat. Ubah frekuensi audio ke Mode Privat, Mikael." 
    },
    { 
      id: 7, type: "dialogue", bg: "/assets/bg-kelas.jpg", isDark: true, char: "/assets/mikael-siaga.png", pos: "left-[-6%] md:left-0", bubblePos: "md:top-[15%] md:left-[32%]", tailPosition: "left", speaker: "MIKAEL", 
      text: "Terhubung. Agen Mikael dan Agen Kaila siap menerima instruksi." 
    },
    { 
      id: 8, type: "dialogue", bg: "/assets/bg-jenderal.jpg", char: null, pos: "", bubblePos: "md:top-[20%] md:right-[10%]", tailPosition: "left", speaker: "TUAN JENDERAL", 
      text: "Mikael, Kaila. Waktu bersantai kalian selesai. Kita punya situasi Darurat !!" 
    },
    { 
      id: 9, type: "dialogue", bg: "/assets/bg-hologram.jpg", char: "/assets/jenderal.png", pos: "left-[-6%] md:left-0", bubblePos: "md:top-[15%] md:left-[32%]", tailPosition: "left", speaker: "TUAN JENDERAL", 
      text: "Selamat datang di Markas V-Nic..." 
    },
    { 
      id: 10, type: "dialogue", avatarMode: true, bg: "/assets/bg-pesawat.jpg", char: "/assets/jenderal.png", tailPosition: "right", speaker: "TUAN JENDERAL", 
      text: "Tiga puluh menit yang lalu, Kilang Minyak Raksasa ‘Ultra Oceanic-X' milik negara di Laut Selatan disusupi dan dikuasai sepenuhnya oleh kelompok teroris ‘Phoenix Network'." 
    },
    { 
      id: 11, type: "dialogue", avatarMode: true, bg: "/assets/bg-pesawat.jpg", char: "/assets/mikael-terbang.png", tailPosition: "left", speaker: "MIKAEL", 
      text: "Kilang 'Ultra Oceanic-X'? Bukankah itu penopang 60% pasokan energi negara kita, Jenderal?" 
    },
    { 
      id: 12, type: "dialogue", avatarMode: true, bg: "/assets/bg-pesawat.jpg", char: "/assets/jenderal.png", tailPosition: "right", speaker: "TUAN JENDERAL", 
      text: "Tepat. Mereka memblokir seluruh jalur. Mereka mengunci seluruh sistem menggunakan kode khusus. Dari pengamatan mata-mata kita, kode enkripsi tersebut menggunakan Fungsi dan Persamaan Trigonometri." 
    },
    { 
      id: 13, type: "dialogue", avatarMode: true, bg: "/assets/bg-pesawat.jpg", char: "/assets/jenderal.png", tailPosition: "right", speaker: "TUAN JENDERAL", 
      text: "Tugas kalian berdua adalah menyusup ke kilang tersebut dan ambil alih sistemnya diam-diam. Hati-hati! Jika penyusupan ketahuan dan kilang meledak, hanya dalam hitungan minggu negara kita lumpuh." 
    },
    { 
      id: 14, type: "dialogue", avatarMode: true, bg: "/assets/bg-pesawat.jpg", char: "/assets/mikael-terbang.png", tailPosition: "left", speaker: "MIKAEL", 
      text: "Siap laksanakan, Jenderal! Kami akan berusaha sebaik mungkin." 
    },
    { 
      id: 15, type: "dialogue", avatarMode: true, bg: "/assets/bg-pesawat.jpg", char: "/assets/kaela-terbang.png", tailPosition: "right", speaker: "KAELA", 
      text: "Ayo berangkat, Mikael! Kita lewat jalur rahasia menuju dermaga. Kita harus bergerak lewat laut untuk menghindari kecurigaan mereka." 
    },
    { 
      id: 16, type: "dialogue", avatarMode: true, bg: "/assets/bg-peta-laut.jpg", char: "/assets/jenderal.png", tailPosition: "left", speaker: "TUAN JENDERAL", 
      text: "Misi utama kalian adalah mengambil alih kilang. Tapi hati-hati! Kalian akan menggunakan radar sudut istimewa untuk berjaga-jaga jika ada jebakan di tengah laut." 
    },
    { 
      id: 17, type: "dialogue", avatarMode: true, bg: "/assets/bg-peta-laut.jpg", char: "/assets/jenderal.png", tailPosition: "left", speaker: "TUAN JENDERAL", 
      text: "Lalu, ketika masuk ke dalam kilang, kalian harus memecahkan kode masuk menggunakan identitas trigonometri. Kita belum tahu pasti, tapi jebakan itu pasti tentang fungsi trigonometri." 
    },
    { 
      id: 18, type: "dialogue", avatarMode: true, bg: "/assets/bg-peta-laut.jpg", char: "/assets/jenderal.png", tailPosition: "left", speaker: "TUAN JENDERAL", 
      text: "Hologram peta yang sudah kujelaskan tadi sudah kukirim ke kalian. Segeralah kembali setelah menyelesaikan misi!" 
    },
    { 
      id: 19, type: "dialogue", avatarMode: true, bg: "/assets/bg-peta-laut.jpg", char: "/assets/kaela-terbang.png", tailPosition: "right", speaker: "KAELA", 
      text: "Siap, Jenderal. Terimakasih atas arahannya, kami tidak akan mengecewakanmu!" 
    },
    { 
      id: 20, type: "dialogue", avatarMode: true, bg: "/assets/bg-peta-laut.jpg", char: "/assets/mikael-terbang.png", tailPosition: "left", speaker: "MIKAEL", 
      text: "Ayo kita siapkan kapal kita, El!" 
    }
  ];

  const currentSlide = comicSlides[currentDialogIndex] || comicSlides[0];
  const fullText = currentSlide.text || "";

  useEffect(() => {
    playBgm('/assets/bgm-exploration.mp3');
  }, []);

  useEffect(() => {
    if (currentSlide.type === "full-image" && currentSlide.isAlert) {
      playSfx('alarm-alert');
    } else if (currentSlide.id === 6 || currentSlide.id === 8) {
      playSfx('comm-open');
    }
  }, [currentDialogIndex, currentSlide]);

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
        if (charIndex % 3 === 1) {
          playSfx('typewriter');
        }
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
    playSfx('dialogue-next');
    if (currentDialogIndex < comicSlides.length - 1) {
      setCurrentDialogIndex((prev) => prev + 1);
    } else {
      navigate('/confirmation');
    }
  };

  const handleScreenClick = () => {
    playBgm('/assets/bgm-exploration.mp3');
    if (isTyping && currentSlide.type !== "full-image") {
      if (typewriterTimeoutRef.current) clearTimeout(typewriterTimeoutRef.current);
      setDisplayedText(fullText);
      setIsTyping(false);
      playSfx('dialogue-next');
    } else {
      advanceDialogue();
    }
  };

  const getAvatarFrameStyle = (speaker?: string) => {
    if (speaker === 'TUAN JENDERAL') {
      return 'ring-2 sm:ring-4 ring-amber-400/80 shadow-[0_8px_24px_rgba(245,158,11,0.35)]';
    }
    if (speaker === 'KAELA') {
      return 'ring-2 sm:ring-4 ring-cyan-400/80 shadow-[0_8px_24px_rgba(6,182,212,0.35)]';
    }
    return 'ring-2 sm:ring-4 ring-blue-500/80 shadow-[0_8px_24px_rgba(59,130,246,0.35)]';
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
        className="w-full h-[100dvh] relative overflow-hidden select-none cursor-pointer flex items-center justify-center bg-black"
      >
        {/* TOMBOL KEMBALI (KIRI ATAS) */}
        <div className="absolute top-[max(0.75rem,env(safe-area-inset-top))] left-3 md:top-6 md:left-6 z-50 pointer-events-auto">
          <button
            onClick={(e) => {
              e.stopPropagation();
              playSfx('ui-click');
              navigate('/');
            }}
            className="px-3 py-1.5 md:px-4 md:py-2 rounded-lg bg-black/70 border border-slate-600 text-white text-xs font-bold tracking-widest uppercase flex items-center gap-2 hover:bg-white hover:text-black transition-all cursor-pointer shadow-lg backdrop-blur-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden md:inline">KEMBALI</span>
          </button>
        </div>

        {/* TOMBOL AUDIO, FULLSCREEN & SKIP (KANAN ATAS) */}
        <div className="absolute top-[max(0.75rem,env(safe-area-inset-top))] right-3 md:top-6 md:right-6 z-50 pointer-events-auto flex items-center gap-1.5 sm:gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              const next = toggleMute();
              setMuted(next);
            }}
            title={muted ? 'Nyalakan Suara' : 'Bisukan Suara'}
            className="p-1.5 md:p-2 rounded-lg bg-black/70 border border-slate-600 text-white hover:bg-white hover:text-black transition-all cursor-pointer shadow-lg backdrop-blur-sm"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {canFullscreen && (
            <button
              onClick={handleToggleFullscreen}
              title={isFullscreen ? 'Keluar Layar Penuh' : 'Layar Penuh'}
              className="p-1.5 md:p-2 rounded-lg bg-black/70 border border-slate-600 text-white hover:bg-white hover:text-black transition-all cursor-pointer shadow-lg backdrop-blur-sm"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          )}

          <button
            onClick={(e) => {
              e.stopPropagation();
              playSfx('ui-click');
              playBgm('/assets/bgm-exploration.mp3');
              navigate('/confirmation');
            }}
            className="px-3 py-1.5 md:px-4 md:py-2 rounded-lg bg-black/70 border border-slate-600 text-white text-xs font-bold tracking-widest uppercase flex items-center gap-1.5 md:gap-2 hover:bg-white hover:text-black transition-all cursor-pointer shadow-lg backdrop-blur-sm"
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
            <div className="z-10 text-white text-2xl sm:text-3xl md:text-5xl font-mono tracking-widest text-center animate-pulse drop-shadow-[0_0_15px_rgba(0,0,0,1)] px-6">
              {displayedText}
              {isTyping && <span className="inline-block w-2.5 sm:w-3 h-7 sm:h-8 md:h-12 ml-2 sm:ml-3 bg-white align-middle shadow-[0_0_10px_rgba(255,255,255,0.8)]" />}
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
                <div className="absolute inset-0 border-[6px] md:border-[16px] border-red-600/80" />
              </div>
            )}
          </div>
        )}

        {/* MODE AVATAR: RESPONSIF UNTUK LAYAR HP MAUPUN DESKTOP */}
        {currentSlide.type === "dialogue" && currentSlide.avatarMode && (
          <div className="absolute bottom-[max(2.5rem,calc(env(safe-area-inset-bottom)+2rem))] md:bottom-[14%] left-1/2 -translate-x-1/2 w-[94%] max-w-4xl flex items-end sm:items-center gap-3 sm:gap-5 md:gap-7 z-30 animate-[fadeIn_0.3s_ease-out]">
            {currentSlide.tailPosition === 'left' && currentSlide.char && (
              <div className={`w-16 h-16 sm:w-22 sm:h-22 md:w-32 md:h-32 rounded-full bg-slate-900/95 border-2 sm:border-[3px] md:border-4 border-white overflow-hidden flex-shrink-0 ${getAvatarFrameStyle(currentSlide.speaker)}`}>
                <img
                  src={currentSlide.char}
                  alt={currentSlide.speaker}
                  className="w-full h-full object-cover object-top scale-110"
                />
              </div>
            )}

            <div className="flex-1 bg-white text-slate-900 p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-[2rem] shadow-[0_15px_40px_rgba(0,0,0,0.5)] border-2 sm:border-[3px] border-slate-200 relative max-h-[55dvh] overflow-y-auto">
              <div className="font-black text-sm sm:text-lg md:text-xl text-blue-800 border-b-2 border-slate-200 pb-1.5 sm:pb-2 mb-2 sm:mb-3 tracking-widest uppercase">
                {currentSlide.speaker}
              </div>
              <div className="text-xs sm:text-base md:text-xl leading-relaxed font-semibold">
                {displayedText}
                {isTyping && <span className="inline-block w-1.5 sm:w-2 h-3.5 sm:h-4 md:h-5 ml-1 bg-blue-500 animate-pulse align-middle" />}
              </div>
              {currentSlide.tailPosition === 'left' ? (
                <div className="hidden sm:block absolute top-[50%] -left-5 md:-left-6 w-0 h-0 border-t-[10px] md:border-t-[15px] border-t-transparent border-r-[20px] md:border-r-[25px] border-r-white border-b-[10px] md:border-b-[15px] border-b-transparent -translate-y-1/2 drop-shadow-md"></div>
              ) : (
                <div className="hidden sm:block absolute top-[50%] -right-5 md:-right-6 w-0 h-0 border-t-[10px] md:border-t-[15px] border-t-transparent border-l-[20px] md:border-l-[25px] border-l-white border-b-[10px] md:border-b-[15px] border-b-transparent -translate-y-1/2 drop-shadow-md"></div>
              )}
            </div>

            {currentSlide.tailPosition === 'right' && currentSlide.char && (
              <div className={`w-16 h-16 sm:w-22 sm:h-22 md:w-32 md:h-32 rounded-full bg-slate-900/95 border-2 sm:border-[3px] md:border-4 border-white overflow-hidden flex-shrink-0 ${getAvatarFrameStyle(currentSlide.speaker)}`}>
                <img
                  src={currentSlide.char}
                  alt={currentSlide.speaker}
                  className="w-full h-full object-cover object-top scale-110"
                />
              </div>
            )}
          </div>
        )}

        {/* MODE KARAKTER PENUH: DI HP BALON DIALOG DI ATAS & KARAKTER DI BAWAH AGAR TIDAK SALING MENUTUPI */}
        {currentSlide.type === "dialogue" && !currentSlide.avatarMode && (
          <>
            {currentSlide.char && (
              <img
                src={currentSlide.char}
                alt={currentSlide.speaker}
                className={`absolute bottom-0 h-[54dvh] sm:h-[62dvh] md:h-[130dvh] max-w-none object-contain object-bottom md:translate-y-[35%] ${currentSlide.pos} drop-shadow-[0_0_25px_rgba(0,0,0,0.85)] z-20 animate-[fadeIn_0.3s_ease-out] pointer-events-none`}
              />
            )}
            <div className={`absolute top-14 sm:top-16 left-1/2 -translate-x-1/2 md:translate-x-0 w-[92%] sm:w-[85%] md:max-w-xl bg-white text-slate-900 p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-[2rem] shadow-[0_15px_40px_rgba(0,0,0,0.5)] border-2 sm:border-[3px] border-slate-200 z-30 ${currentSlide.bubblePos}`}>
              <div className="font-black text-sm sm:text-lg md:text-xl text-blue-800 border-b-2 border-slate-200 pb-1.5 sm:pb-2 mb-2 sm:mb-3 tracking-widest uppercase">
                {currentSlide.speaker}
              </div>
              <div className="text-xs sm:text-base md:text-xl leading-relaxed font-semibold">
                {displayedText}
                {isTyping && <span className="inline-block w-1.5 sm:w-2 h-3.5 sm:h-4 md:h-5 ml-1 bg-blue-500 animate-pulse align-middle" />}
              </div>
              {currentSlide.tailPosition === 'right' ? (
                <div className="hidden md:block absolute top-[30%] -right-6 w-0 h-0 border-t-[15px] border-t-transparent border-l-[25px] border-l-white border-b-[15px] border-b-transparent drop-shadow-md"></div>
              ) : (
                <div className="hidden md:block absolute top-[30%] -left-6 w-0 h-0 border-t-[15px] border-t-transparent border-r-[25px] border-r-white border-b-[15px] border-b-transparent drop-shadow-md"></div>
              )}
            </div>
          </>
        )}

        <div className="absolute bottom-[max(0.65rem,env(safe-area-inset-bottom))] md:bottom-6 text-white/75 bg-black/45 px-3 py-1 rounded-full text-[10px] md:text-xs font-mono tracking-widest pointer-events-none animate-pulse z-40">
          KLIK LAYAR UNTUK MELANJUTKAN
        </div>
      </div>
    </>
  );
};

export default IntroSequence;
