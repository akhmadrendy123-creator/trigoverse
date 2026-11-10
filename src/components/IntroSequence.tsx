import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FastForward } from 'lucide-react';

export const IntroSequence: React.FC = () => {
  const navigate = useNavigate();
  const [currentDialogIndex, setCurrentDialogIndex] = useState<number>(0);
  const [isTyping, setIsTyping] = useState<boolean>(true);
  const [displayedText, setDisplayedText] = useState<string>('');
  
  const typewriterTimeoutRef = useRef<NodeJS.Timeout | null>(null);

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

  // Logika Efek Ketikan (Typewriter)
  useEffect(() => {
    if (currentSlide.type === "full-image") {
      setIsTyping(false);
      return;
    }

    setIsTyping(true);
    setDisplayedText('');
    let char
