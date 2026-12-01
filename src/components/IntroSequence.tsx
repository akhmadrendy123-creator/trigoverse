import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FastForward, ArrowLeft, Volume2, VolumeX, Maximize2, Minimize2 } from 'lucide-react';
import { playSfx, playBgm, stopTypewriter, toggleMute, getIsMuted } from '../utils/soundEffects';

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

  const comicSlides: any[] = [
    { 
      id: 1, type: "intro-video", src: "/assets/bg-sekolah.mp4", text: "Suatu pagi di SMA X Oceanic..." 
    },
    { 
      id: 2, type: "dialogue", bg: "/assets/bg-kelas.jpg", char: "/assets/mikael-nguap.png", pos: "lg:left-0", bubblePos: "lg:top-[15%] lg:left-[32%]", tailPosition: "left", speaker: "MIKAEL", 
      text: "Duh, El... soal trigonometri tadi benar-benar bikin otak mau pecah. Mending disuruh push rank game lima jam nonstop daripada ngerjain soal sudut-sudut ini." 
    },
    { 
      id: 3, type: "dialogue", bg: "/assets/bg-kelas.jpg", char: "/assets/kaela-santai.png", pos: "lg:right-0", bubblePos: "lg:top-[15%] lg:right-[32%]", tailPosition: "right", speaker: "KAELA", 
      text: "Santai kali, Kel. Materi itu penting buat hidup kita. Apalagi Oecanic adalah negara Kepulauan, pasti kita harus paham materi ini. Ayo semangat, Kel. Kita harus lulus tepat waktu biar bisa lanjut ke Akademi Oceanic." 
    },
    { 
      id: 4, type: "dialogue", bg: "/assets/bg-kelas.jpg", char: "/assets/mikael-kaget.png", pos: "lg:left-0", bubblePos: "lg:top-[15%] lg:left-[32%]", tailPosition: "left", speaker: "MIKAEL", 
      text: "El! Gawat ada bahaya!" 
    },
    { 
      id: 5, type: "full-image", src: "/assets/panel-alert.jpg", isAlert: true 
    },
    { 
      id: 6, type: "dialogue", bg: "/assets/bg-kelas.jpg", isDark: true, char: "/assets/kaela-serius.png", pos: "lg:right-0", bubblePos: "lg:top-[15%] lg:right-[32%]", tailPosition: "right", speaker: "KAELA", 
      text: "Panggilan enkripsi dari Markas Pusat. Ubah frekuensi audio ke Mode Privat, Mikael." 
    },
    { 
      id: 7, type: "dialogue", bg: "/assets/bg-kelas.jpg", isDark: true, char: "/assets/mikael-siaga.png", pos: "lg:left-0", bubblePos: "lg:top-[15%] lg:left-[32%]", tailPosition: "left", speaker: "MIKAEL", 
      text: "Terhubung. Agen Mikael dan Agen Kaila siap menerima instruksi." 
    },
    { 
      id: 8, type: "dialogue", bg: "/assets/bg-jenderal.jpg", char: null, pos: "", bubblePos: "lg:top-[20%] lg:right-[10%]", tailPosition: "left", speaker: "TUAN JENDERAL", 
      text: "Mikael, Kaila. Waktu bersantai kalian selesai. Kita punya situasi Darurat !!" 
    },
    { 
      id: 9, type: "dialogue", bg: "/assets/bg-hologram.jpg", char: "/assets/jenderal.png", pos: "lg:left-0", bubblePos: "lg:top-[15%] lg:left-[32%]", tailPosition: "left", speaker: "TUAN JENDERAL", 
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
      stopTypewriter();
      setIsTyping(false);
      return;
    }
    setIsTyping(true);
    setDisplayedText('');
    let charIndex = 0;
    const speed = 30; 

    const typeNextChar = () => {
      if (charIndex < fullText.length) {
        charIndex++;
        setDisplayedText(fullText.slice(0, charIndex));
        if (charIndex % 3 === 1) {
          playSfx('typewriter');
        }
        typewriterTimeoutRef.current = setTimeout(typeNextChar, speed);
      } else {
        stopTypewriter();
        setIsTyping(false);
      }
    };

    typewriterTimeoutRef.current = setTimeout(typeNextChar, speed);
    return () => {
      if (typewriterTimeoutRef.current) clearTimeout(typewriterTimeoutRef.current);
      stopTypewriter();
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
      return 'ring-2 lg:ring-4 ring-amber-400/90 shadow-[0_6px_20px_rgba(245,158,11,0.35)]';
    }
    if (speaker === 'KAELA') {
      return 'ring-2 lg:ring-4 ring-cyan-400/90 shadow-[0_6px_20px_rgba(6,182,212,0.35)]';
    }
    return 'ring-2 lg:ring-4 ring-blue-500/90 shadow-[0_6px_20px_rgba(59,130,246,0.35)]';
  };

  const getSpeakerTextColor = (speaker?: string) => {
    if (speaker === 'TUAN JENDERAL') return 'text-amber-700';
    if (speaker === 'KAELA') return 'text-cyan-800';
    return 'text-blue-800';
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
        className="w-full h-[100dvh] relative overflow-hidden select-none cursor-pointer bg-black"
      >
        {/* BARIS TOMBOL ATAS */}
        <div className="absolute top-0 left-0 right-0 z-50 px-3 pt-[max(0.65rem,env(safe-area-inset-top))] pb-1 lg:px-6 lg:pt-6 flex items-center justify-between pointer-events-none">
          <button
            onClick={(e) => {
              e.stopPropagation();
              playSfx('ui-click');
              navigate('/');
            }}
            className="pointer-events-auto px-3 py-1.5 lg:px-4 lg:py-2 rounded-lg bg-black/75 border border-slate-500 text-white text-xs font-bold tracking-widest uppercase flex items-center gap-1.5 hover:bg-white hover:text-black transition-all cursor-pointer shadow-lg backdrop-blur-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">KEMBALI</span>
          </button>

          <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2">
            <span className="px-2 py-1 rounded bg-black/65 border border-white/20 text-white/80 font-mono text-[10px] sm:text-xs">
              {currentDialogIndex + 1}/{comicSlides.length}
            </span>

            <button
              onClick={(e) => {
                e.stopPropagation();
                const next = toggleMute();
                setMuted(next);
              }}
              title={muted ? 'Nyalakan Suara' : 'Bisukan Suara'}
              className="p-1.5 lg:p-2 rounded-lg bg-black/75 border border-slate-500 text-white hover:bg-white hover:text-black transition-all cursor-pointer shadow-lg backdrop-blur-sm"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            {canFullscreen && (
              <button
                onClick={handleToggleFullscreen}
                title={isFullscreen ? 'Keluar Layar Penuh' : 'Layar Penuh'}
                className="p-1.5 lg:p-2 rounded-lg bg-black/75 border border-slate-500 text-white hover:bg-white hover:text-black transition-all cursor-pointer shadow-lg backdrop-blur-sm"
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
              className="px-3 py-1.5 lg:px-4 lg:py-2 rounded-lg bg-black/75 border border-slate-500 text-white text-xs font-bold tracking-widest uppercase flex items-center gap-1.5 hover:bg-white hover:text-black transition-all cursor-pointer shadow-lg backdrop-blur-sm"
            >
              <span className="hidden lg:inline">SKIP INTRO</span>
              <span className="lg:hidden">SKIP</span>
              <FastForward className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* SLIDE 1: INTRO VIDEO */}
        {currentSlide.type === "intro-video" && (
          <>
            <video src={currentSlide.src} autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover z-0 opacity-70 pointer-events-none" />
            <div className="relative z-10 w-full h-full flex items-center justify-center text-white text-2xl sm:text-3xl lg:text-5xl font-mono tracking-widest text-center animate-pulse drop-shadow-[0_0_15px_rgba(0,0,0,1)] px-6">
              <div>
                {displayedText}
                {isTyping && <span className="inline-block w-2.5 sm:w-3 h-7 sm:h-8 lg:h-12 ml-2 bg-white align-middle shadow-[0_0_10px_rgba(255,255,255,0.8)]" />}
              </div>
            </div>
          </>
        )}

        {/* LATAR BELAKANG DIALOG */}
        {currentSlide.type === "dialogue" && (
          <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
            <img src={currentSlide.bg} alt="Latar Belakang" className="absolute inset-0 w-full h-full object-cover" />
            {currentSlide.isDark && <div className="absolute inset-0 bg-black/35 mix-blend-multiply" />}
          </div>
        )}

        {/* SLIDE 5: PANEL ALERT */}
        {currentSlide.type === "full-image" && (
          <div className={`absolute inset-0 w-full h-full z-10 pointer-events-none ${currentSlide.isAlert ? 'animate-custom-shake' : ''}`}>
            <img src={currentSlide.src} alt="Panel Komik" className="absolute inset-0 w-full h-full object-cover" />
            {currentSlide.isAlert && (
              <div className="absolute inset-0 z-20 pointer-events-none">
                <div className="absolute inset-0 bg-red-900/30" />
                <div className="absolute inset-0 border-[6px] lg:border-[16px] border-red-600/80" />
              </div>
            )}
          </div>
        )}

        {/* ================================================================= */}
        {/* MODE AVATAR (SLIDE 10–20): AVATAR BULAT DI SAMPING BALON DIALOG   */}
        {/* ================================================================= */}
        {currentSlide.type === "dialogue" && currentSlide.avatarMode && (
          <div className="absolute bottom-[9%] lg:bottom-[14%] left-1/2 -translate-x-1/2 w-[94%] lg:w-[90%] max-w-4xl flex items-center gap-3 sm:gap-5 lg:gap-7 z-30 animate-[fadeIn_0.3s_ease-out]">
            {currentSlide.tailPosition === 'left' && currentSlide.char && (
              <div className={`w-16 h-16 sm:w-22 sm:h-22 lg:w-32 lg:h-32 rounded-full bg-slate-900/95 border-2 lg:border-4 border-white overflow-hidden shrink-0 ${getAvatarFrameStyle(currentSlide.speaker)}`}>
                <img
                  src={currentSlide.char}
                  alt={currentSlide.speaker}
                  className="w-full h-full object-cover object-top scale-110"
                />
              </div>
            )}

            <div className="flex-1 bg-white text-slate-900 p-4 sm:p-5 lg:p-8 rounded-2xl lg:rounded-[2rem] shadow-[0_15px_40px_rgba(0,0,0,0.5)] border-2 lg:border-[3px] border-slate-200 relative max-h-[52dvh] overflow-y-auto">
              <div className={`font-black text-xs sm:text-base lg:text-xl border-b-2 border-slate-200 pb-1.5 lg:pb-2 mb-2 lg:mb-3 tracking-widest uppercase ${getSpeakerTextColor(currentSlide.speaker)}`}>
                {currentSlide.speaker}
              </div>
              <div className="text-xs sm:text-base lg:text-xl leading-relaxed font-semibold">
                {displayedText}
                {isTyping && <span className="inline-block w-1.5 lg:w-2 h-3.5 lg:h-5 ml-1 bg-blue-500 animate-pulse align-middle" />}
              </div>
              {currentSlide.tailPosition === 'left' ? (
                <div className="hidden sm:block absolute top-[50%] -left-4 lg:-left-6 w-0 h-0 border-t-[10px] lg:border-t-[15px] border-t-transparent border-r-[16px] lg:border-r-[25px] border-r-white border-b-[10px] lg:border-b-[15px] border-b-transparent -translate-y-1/2 drop-shadow-md"></div>
              ) : (
                <div className="hidden sm:block absolute top-[50%] -right-4 lg:-right-6 w-0 h-0 border-t-[10px] lg:border-t-[15px] border-t-transparent border-l-[16px] lg:border-l-[25px] border-l-white border-b-[10px] lg:border-b-[15px] border-b-transparent -translate-y-1/2 drop-shadow-md"></div>
              )}
            </div>

            {currentSlide.tailPosition === 'right' && currentSlide.char && (
              <div className={`w-16 h-16 sm:w-22 sm:h-22 lg:w-32 lg:h-32 rounded-full bg-slate-900/95 border-2 lg:border-4 border-white overflow-hidden shrink-0 ${getAvatarFrameStyle(currentSlide.speaker)}`}>
                <img
                  src={currentSlide.char}
                  alt={currentSlide.speaker}
                  className="w-full h-full object-cover object-top scale-110"
                />
              </div>
            )}
          </div>
        )}

        {/* ================================================================= */}
        {/* MODE KARAKTER BESAR (SLIDE 2–9)                                   */}
        {/* HP (< lg): KARAKTER DI BELAKANG (KIRI/KANAN), DIALOG DI BAWAHNYA  */}
        {/* DESKTOP (>= lg): TETAP SAMA SEPERTI SEMULA                        */}
        {/* ================================================================= */}
        {currentSlide.type === "dialogue" && !currentSlide.avatarMode && (
          <>
            {/* TAMPILAN HP & TABLET (< lg) */}
            <div className="lg:hidden">
              {currentSlide.char && (
                <img
                  src={currentSlide.char}
                  alt={currentSlide.speaker}
                  className={`absolute bottom-0 h-[86dvh] sm:h-[92dvh] w-auto max-w-none object-contain object-bottom translate-y-[10%] sm:translate-y-[14%] ${
                    currentSlide.tailPosition === 'right'
                      ? '-right-4 sm:right-2'
                      : '-left-4 sm:left-2'
                  } drop-shadow-[0_0_25px_rgba(0,0,0,0.85)] z-20 animate-[fadeIn_0.3s_ease-out] pointer-events-none`}
                />
              )}

              <div className="absolute bottom-[max(2.35rem,calc(env(safe-area-inset-bottom)+1.85rem))] left-3 right-3 max-w-xl mx-auto bg-white/95 backdrop-blur-md text-slate-900 p-3.5 sm:p-5 rounded-2xl shadow-[0_12px_36px_rgba(0,0,0,0.65)] border-2 border-slate-200 z-30 max-h-[42dvh] overflow-y-auto">
                {/* Ekor balon mengarah ke atas menuju karakter di belakang */}
                {currentSlide.char && (
                  <div
                    className={`absolute -top-3 w-0 h-0 border-l-[11px] border-l-transparent border-r-[11px] border-r-transparent border-b-[13px] border-b-white drop-shadow-sm ${
                      currentSlide.tailPosition === 'right' ? 'right-10 sm:right-16' : 'left-10 sm:left-16'
                    }`}
                  />
                )}

                <div className={`font-black text-xs sm:text-base border-b-2 border-slate-200 pb-1.5 mb-2 tracking-widest uppercase ${getSpeakerTextColor(currentSlide.speaker)}`}>
                  {currentSlide.speaker}
                </div>
                <div className="text-[13px] sm:text-base leading-relaxed font-semibold text-slate-800">
                  {displayedText}
                  {isTyping && <span className="inline-block w-1.5 h-3.5 ml-1 bg-blue-500 animate-pulse align-middle" />}
                </div>
              </div>
            </div>

            {/* TAMPILAN LAPTOP / PC (>= lg) — TIDAK DIUBAH */}
            <div className="hidden lg:block">
              {currentSlide.char && (
                <img
                  src={currentSlide.char}
                  alt={currentSlide.speaker}
                  className={`absolute bottom-0 h-[130dvh] max-w-none object-contain object-bottom translate-y-[35%] ${currentSlide.pos} drop-shadow-[0_0_25px_rgba(0,0,0,0.85)] z-20 animate-[fadeIn_0.3s_ease-out] pointer-events-none`}
                />
              )}
              <div className={`absolute max-w-xl bg-white text-slate-900 p-8 rounded-[2rem] shadow-[0_15px_40px_rgba(0,0,0,0.5)] border-[3px] border-slate-200 z-30 ${currentSlide.bubblePos}`}>
                <div className="font-black text-xl text-blue-800 border-b-2 border-slate-200 pb-2 mb-3 tracking-widest uppercase">
                  {currentSlide.speaker}
                </div>
                <div className="text-xl leading-relaxed font-semibold">
                  {displayedText}
                  {isTyping && <span className="inline-block w-2 h-5 ml-1 bg-blue-500 animate-pulse align-middle" />}
                </div>
                {currentSlide.tailPosition === 'right' ? (
                  <div className="absolute top-[30%] -right-6 w-0 h-0 border-t-[15px] border-t-transparent border-l-[25px] border-l-white border-b-[15px] border-b-transparent drop-shadow-md"></div>
                ) : (
                  <div className="absolute top-[30%] -left-6 w-0 h-0 border-t-[15px] border-t-transparent border-r-[25px] border-r-white border-b-[15px] border-b-transparent drop-shadow-md"></div>
                )}
              </div>
            </div>
          </>
        )}

        {/* PETUNJUK TAP LANJUTKAN */}
        <div className="absolute bottom-[max(0.45rem,env(safe-area-inset-bottom))] lg:bottom-5 left-0 right-0 z-40 flex justify-center pointer-events-none">
          <span className="text-white/90 bg-black/65 border border-white/15 px-3.5 py-0.5 lg:py-1 rounded-full text-[10px] lg:text-xs font-mono tracking-widest animate-pulse">
            {isTyping ? 'KLIK LAYAR UNTUK PERCEPAT TEKS' : 'KLIK LAYAR UNTUK MELANJUTKAN'}
          </span>
        </div>
      </div>
    </>
  );
};

export default IntroSequence;
