import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FastForward } from 'lucide-react';

export const IntroSequence: React.FC = () => {
  const navigate = useNavigate();
  const [currentDialogIndex, setCurrentDialogIndex] = useState<number>(0);
  const [isTyping, setIsTyping] = useState<boolean>(true);
  const [displayedText, setDisplayedText] = useState<string>('');
  
  const typewriterTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // ARRAY ALUR CERITA 100% SESUAI FILE PDF
  const comicSlides = [
    // 1. Teks Pembuka (Latar Hitam)
    { id: 1, type: "intro-text", text: "Suatu pagi di SMA X Oceanic..." },
    
    // 2-4. Adegan di Kelas (Latar bg-kelas, pakai sprite karakter)
    { id: 2, type: "dialogue", bg: "/assets/bg-kelas.jpg", char: "/assets/mikael.png", pos: "left-10 bottom-0", bubblePos: "bottom-[55%] left-[30%]", isRightTail: false, speaker: "MIKAEL", text: "Duh, El... soal trigonometri tadi benar-benar bikin otak mau pecah. Mending disuruh push rank game lima jam nonstop daripada ngerjain soal sudut-sudut ini." },
    { id: 3, type: "dialogue", bg: "/assets/bg-kelas.jpg", char: "/assets/kaela.png", pos: "right-10 bottom-0", bubblePos: "bottom-[55%] right-[30%]", isRightTail: true, speaker: "KAELA", text: "Santai kali, Kel. Materi itu penting buat hidup kita. Apalagi Oecanic adalah negara Kepulauan, pasti kita harus paham materi ini. Ayo semangat, Kel. Kita harus lulus tepat waktu biar bisa lanjut ke Akademi Oceanic. Kamu nggak mau kuliah di kampus terbaik negeri ini?" },
    { id: 4, type: "dialogue", bg: "/assets/bg-kelas.jpg", char: "/assets/mikael.png", pos: "left-10 bottom-0", bubblePos: "bottom-[55%] left-[30%]", isRightTail: false, speaker: "MIKAEL", text: "El! Gawat ada bahaya!" },
    
    // 5. Panel Layar Penuh (Peringatan Merah Omega)
    { id: 5, type: "full-image", src: "/assets/panel-alert.jpg" },
    
    // 6-8. Adegan Panggilan Markas (Latar Hitam, pakai sprite karakter)
    { id: 6, type: "dialogue", bg: "black", char: "/assets/kaela.png", pos: "right-10 bottom-0", bubblePos: "bottom-[55%] right-[30%]", isRightTail: true, speaker: "KAELA", text: "Panggilan enkripsi dari Markas Pusat. Ubah frekuensi audio ke Mode Privat, Mikael." },
    { id: 7, type: "dialogue", bg: "black", char: "/assets/mikael.png", pos: "left-10 bottom-0", bubblePos: "bottom-[55%] left-[30%]", isRightTail: false, speaker: "MIKAEL", text: "Terhubung. Agen Mikael dan Agen Kaila siap menerima instruksi." },
    { id: 8, type: "dialogue", bg: "black", char: "/assets/jenderal.png", pos: "right-10 bottom-0", bubblePos: "bottom-[55%] right-[30%]", isRightTail: true, speaker: "TUAN JENDERAL", text: "Mikael, Kaila. Waktu bersantai kalian selesai. Kita punya situasi Darurat !!" },
    
    // 9. Panel Layar Penuh (Hologram Kilang)
    { id: 9, type: "full-image", src: "/assets/panel-hologram.jpg" },
    
    // 10. Panel Layar Penuh (Dialog Panjang di Pesawat/Kokpit)
    { id: 10, type: "full-image", src: "/assets/panel-pesawat.jpg" }
  ];

  const currentSlide = comicSlides[currentDialogIndex] || comicSlides[0];
  const fullText = currentSlide.text || "";

  // Logika Efek Mesin Tik
  useEffect(() => {
    // Jika slide adalah gambar penuh, tidak perlu efek mesin tik
    if (currentSlide.type === "full-image") {
      setIsTyping(false);
      return;
    }

    setIsTyping(true);
    setDisplayedText('');
    let charIndex = 0;
    const speed = 25; // Kecepatan ketikan (ms)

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
      if (typewriterTimeoutRef.current) {
        clearTimeout(typewriterTimeoutRef.current);
      }
    };
  }, [currentDialogIndex, fullText, currentSlide.type]);

  // Logika Navigasi Lanjut
  const advanceDialogue = () => {
    if (currentDialogIndex < comicSlides.length - 1) {
      setCurrentDialogIndex((prev) => prev + 1);
    } else {
      // Jika array cerita habis, pindah ke layar Konfirmasi
      navigate('/confirmation');
    }
  };

  // Logika Interaksi Klik Layar
  const handleScreenClick = () => {
    if (isTyping && currentSlide.type !== "full-image") {
      // Jika sedang mengetik, klik akan memunculkan semua teks langsung
      if (typewriterTimeoutRef.current) {
        clearTimeout(typewriterTimeoutRef.current);
      }
      setDisplayedText(fullText);
      setIsTyping(false);
    } else {
      // Lanjut ke adegan berikutnya
      advanceDialogue();
    }
  };

  return (
    <div
      onClick={handleScreenClick}
      className="w-screen h-screen relative overflow-hidden select-none cursor-pointer flex items-center justify-center transition-colors duration-500 bg-black"
      style={{ 
        backgroundImage: currentSlide.type === "dialogue" && currentSlide.bg !== "black" ? `url(${currentSlide.bg})` : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      {/* TOMBOL SKIP DI POJOK KANAN ATAS */}
      <div className="absolute top-6 right-6 z-50 pointer-events-auto">
        <button
          onClick={(e) => { e.stopPropagation(); navigate('/confirmation'); }}
          className="px-4 py-2 rounded-lg bg-black/60 border border-slate-600 text-white text-xs font-bold tracking-widest uppercase flex items-center gap-2 hover:bg-white hover:text-black transition-all"
        >
          <span>Skip Intro</span>
          <FastForward className="w-4 h-4" />
        </button>
      </div>

      {/* RENDER MODE 1: TEKS PEMBUKA SAJA */}
      {currentSlide.type === "intro-text" && (
        <div className="text-white text-2xl md:text-4xl font-mono tracking-widest text-center animate-pulse drop-shadow-lg">
          {displayedText}
          {isTyping && <span className="inline-block w-3 h-8 ml-2 bg-white align-middle" />}
        </div>
      )}

      {/* RENDER MODE 2: PANEL GAMBAR UTUH (Peringatan, Hologram, Pesawat) */}
      {currentSlide.type === "full-image" && (
        <img 
          src={currentSlide.src} 
          alt="Panel Komik" 
          className="w-full h-full object-contain bg-black z-10" 
        />
      )}

      {/* RENDER MODE 3: DIALOG KOMIK DENGAN KARAKTER MELAYANG */}
      {currentSlide.type === "dialogue" && (
        <>
          {/* Gambar Karakter */}
          <img 
            src={currentSlide.char} 
            alt={currentSlide.speaker} 
            className={`absolute h-[80vh] max-w-none object-contain ${currentSlide.pos} drop-shadow-[0_0_30px_rgba(0,0,0,0.8)] z-10 animate-[fadeIn_0.3s_ease-out]`}
            onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
          />
          
          {/* Gelembung Dialog */}
          <div className={`absolute w-[90%] max-w-lg bg-white text-black p-6 rounded-3xl shadow-2xl border-4 border-gray-300 z-20 ${currentSlide.bubblePos}`}>
            <div className="font-bold text-xl text-blue-900 border-b-2 border-gray-200 pb-2 mb-3 tracking-widest">
              {currentSlide.speaker}
            </div>
            <div className="text-xl leading-relaxed font-medium">
              {displayedText}
              {isTyping && <span className="inline-block w-2 h-5 ml-1 bg-blue-500 animate-pulse align-middle" />}
            </div>
            
            {/* Segitiga Ekor Gelembung Dialog */}
            {currentSlide.isRightTail ? (
              <div className="absolute top-1/2 -right-6 w-0 h-0 border-t-[15px] border-t-transparent border-l-[25px] border-l-white border-b-[15px] border-b-transparent translate-y-[-50%] drop-shadow-md"></div>
            ) : (
              <div className="absolute top-1/2 -left-6 w-0 h-0 border-t-[15px] border-t-transparent border-r-[25px] border-r-white border-b-[15px] border-b-transparent translate-y-[-50%] drop-shadow-md"></div>
            )}
          </div>
        </>
      )}

      {/* INDIKATOR KLIK */}
      <div className="absolute bottom-6 text-white/50 text-xs font-mono tracking-widest pointer-events-none animate-pulse z-40">
        KLIK LAYAR UNTUK MELANJUTKAN
      </div>
    </div>
  );
};

export default IntroSequence;
