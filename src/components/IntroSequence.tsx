import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FastForward } from 'lucide-react';

export const IntroSequence: React.FC = () => {
  const navigate = useNavigate();
  const [currentDialogIndex, setCurrentDialogIndex] = useState<number>(0);
  const [isTyping, setIsTyping] = useState<boolean>(true);
  const [displayedText, setDisplayedText] = useState<string>('');
  
  // Menggunakan 'any' agar tidak kena error NodeJS.Timeout
  const typewriterTimeoutRef = useRef<any>(null);

  // PEMETAAN SLIDE KOMIK
  const comicSlides = [
    // 1. Panel Pembuka Sekolah (Video Animasi + Teks via Kode)
    { 
      id: 1, 
      type: "intro-video", 
      src: "/assets/bg-sekolah.mp4", 
      text: "Suatu pagi di SMA X Oceanic..." 
    },
    
    // 2-4. Adegan di Kelas
    { 
      id: 2, 
      type: "dialogue", 
      bg: "/assets/bg-kelas.jpg", 
      char: "/assets/mikael-nguap.png", 
      pos: "left-5 md:left-20 bottom-0", 
      bubblePos: "bottom-[52%] left-[5%] md:left-[22%]", 
      isRightTail: false, 
      speaker: "MIKAEL", 
      text: "Duh, El... soal trigonometri tadi benar-benar bikin otak mau pecah. Mending disuruh push rank game lima jam nonstop daripada ngerjain soal sudut-sudut ini." 
    },
    { 
      id: 3, 
      type: "dialogue", 
      bg: "/assets/bg-kelas.jpg", 
      char: "/assets/kaela-santai.png", 
      pos: "right-5 md:right-20 bottom-0", 
      bubblePos: "bottom-[52%] right-[5%] md:right-[22%]", 
      isRightTail: true, 
      speaker: "KAELA", 
      text: "Santai kali, Kel. Materi itu penting buat hidup kita. Apalagi Oecanic adalah negara Kepulauan, pasti kita harus paham materi ini. Ayo semangat, Kel. Kita harus lulus tepat waktu biar bisa lanjut ke Akademi Oceanic." 
    },
    { 
      id: 4, 
      type: "dialogue", 
      bg: "/assets/bg-kelas.jpg", 
      char: "/assets/mikael-kaget.png", 
      pos: "left-5 md:left-20 bottom-0", 
      bubblePos: "bottom-[52%] left-[5%] md:left-[22%]", 
      isRightTail: false, 
      speaker: "MIKAEL", 
      text: "El! Gawat ada bahaya!" 
    },
    
    // 5. Panel Layar Penuh (Alert Peringatan Merah)
    { id: 5, type: "full-image", src: "/assets/panel-alert.jpg" },
    
    // 6-8. Panggilan Enkripsi Mode Agen
    { 
      id: 6, 
      type: "dialogue", 
      bg: "black", 
      char: "/assets/kaela-serius.png", 
      pos: "right-5 md:right-20 bottom-0", 
      bubblePos: "bottom-[52%] right-[5%] md:right-[22%]", 
      isRightTail: true, 
      speaker: "KAELA", 
      text: "Panggilan enkripsi dari Markas Pusat. Ubah frekuensi audio ke Mode Privat, Mikael." 
    },
    { 
      id: 7, 
      type: "dialogue", 
      bg: "black", 
      char: "/assets/mikael-siaga.png", 
      pos: "left-5 md:left-20 bottom-0", 
      bubblePos: "bottom-[52%] left-[5%] md:left-[22%]", 
      isRightTail: false, 
      speaker: "MIKAEL", 
      text: "Terhubung. Agen Mikael dan Agen Kaila siap menerima instruksi." 
    },
    { 
      id: 8, 
      type: "dialogue", 
      bg: "black", 
      char: "/assets/jenderal.png", 
      pos: "right-5 md:right-20 bottom-0", 
      bubblePos: "bottom-[52%] right-[5%] md:right-[22%]", 
      isRightTail: true, 
      speaker: "TUAN JENDERAL", 
      text: "Mikael, Kaila. Waktu bersantai kalian selesai. Kita punya situasi Darurat !!" 
    },
    
    // 9-10. Panel Layar Penuh Briefing Misi
    { id: 9, type: "full-image", src: "/assets/panel-hologram.jpg" },
    { id: 10, type: "full-image", src: "/assets/panel-pesawat.jpg" }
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
    <div
      onClick={handleScreenClick}
      className="w-screen h-screen relative overflow-hidden select-none cursor-pointer flex items-center justify-center bg-black"
    >
      <div className="absolute top-4 right-4 md:top-6 md:right-6 z-50 pointer-events-auto">
        <button
          onClick={(e) => { e.stopPropagation(); navigate('/confirmation'); }}
          className="px-4 py-2 rounded-lg bg-black/60 border border-slate-600 text-white text-xs font-bold tracking-widest uppercase flex items-center gap-2 hover:bg-white hover:text-black transition-all cursor-pointer"
        >
          <span>Skip Intro</span>
          <FastForward className="w-4 h-4" />
        </button>
      </div>

      {currentSlide.type === "intro-video" && (
        <>
          <video 
            src={currentSlide.src} 
            autoPlay 
            muted 
            loop 
            playsInline
            className="absolute inset-0 w-full h-full object-cover z-0 opacity-70 pointer-events-none"
          />
          <div className="z-10 text-white text-3xl md:text-5xl font-mono tracking-widest text-center animate-pulse drop-shadow-[0_0_15px_rgba(0,0,0,1)] px-8">
            {displayedText}
            {isTyping && <span className="inline-block w-3 h-8 md:h-12 ml-3 bg-white align-middle shadow-[0_0_10px_rgba(255,255,255,0.8)]" />}
          </div>
        </>
      )}

      {currentSlide.type === "dialogue" && currentSlide.bg !== "black" && (
        <img 
          src={currentSlide.bg} 
          alt="Latar Ruangan"
          className="absolute inset-0 w-full h-full object-cover opacity-80 pointer-events-none"
        />
      )}

      {currentSlide.type === "full-image" && (
        <img 
          src={currentSlide.src} 
          alt="Panel Komik" 
          className="absolute inset-0 w-full h-full object-cover z-10 pointer-events-none" 
        />
      )}

      {currentSlide.type === "dialogue" && (
        <>
          <img 
            src={currentSlide.char} 
            alt={currentSlide.speaker} 
            className={`absolute h-[65vh] md:h-[80vh] max-w-none object-contain ${currentSlide.pos} drop-shadow-[0_0_25px_rgba(0,0,0,0.85)] z-20 animate-[fadeIn_0.3s_ease-out] pointer-events-none`}
            onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
          />
          
          <div className={`absolute w-[85%] md:w-[90%] max-w-lg bg-white text-black p-5 md:p-6 rounded-2xl md:rounded-3xl shadow-2xl border-4 border-gray-300 z-30 ${currentSlide.bubblePos}`}>
            <div className="font-bold text-lg md:text-xl text-blue-900 border-b-2 border-gray-200 pb-2 mb-2 md:mb-3 tracking-widest">
              {currentSlide.speaker}
            </div>
            <div className="text-base md:text-xl leading-relaxed font-medium">
              {displayedText}
              {isTyping && <span className="inline-block w-2 h-4 md:h-5 ml-1 bg-blue-500 animate-pulse align-middle" />}
            </div>
            
            {currentSlide.isRightTail ? (
              <div className="absolute top-1/2 -right-4 md:-right-6 w-0 h-0 border-t-[10px] md:border-t-[15px] border-t-transparent border-l-[15px] md:border-l-[25px] border-l-white border-b-[10px] md:border-b-[15px] border-b-transparent translate-y-[-50%] drop-shadow-md"></div>
            ) : (
              <div className="absolute top-1/2 -left-4 md:-left-6 w-0 h-0 border-t-[10px] md:border-t-[15px] border-t-transparent border-r-[15px] md:border-r-[25px] border-r-white border-b-[10px] md:border-b-[15px] border-b-transparent translate-y-[-50%] drop-shadow-md"></div>
            )}
          </div>
        </>
      )}

      <div className="absolute bottom-4 md:bottom-6 text-white/60 text-[10px] md:text-xs font-mono tracking-widest pointer-events-none animate-pulse z-40">
        KLIK LAYAR UNTUK MELANJUTKAN
      </div>
    </div>
  );
};

export default IntroSequence;
