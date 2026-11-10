import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FastForward, Volume2, VolumeX, AlertTriangle, ChevronRight } from 'lucide-react';
import { INITIAL_DIALOGUES, getSpeakerTheme, DialogueItem } from '../utils/trigoverse';

export const IntroSequence: React.FC = () => {
  const navigate = useNavigate();
  const [currentDialogIndex, setCurrentDialogIndex] = useState<number>(0);
  const [isTyping, setIsTyping] = useState<boolean>(true);
  const [displayedText, setDisplayedText] = useState<string>('');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [autoPlay, setAutoPlay] = useState<boolean>(false);

  const typewriterTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const currentDialogue: DialogueItem = INITIAL_DIALOGUES[currentDialogIndex] || INITIAL_DIALOGUES[0];
  const fullText = currentDialogue.text;

  // Typewriter effect
  useEffect(() => {
    setIsTyping(true);
    setDisplayedText('');

    let charIndex = 0;
    const speed = 25; // ms per character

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
  }, [currentDialogIndex, fullText]);

  // Autoplay handler when text finishes typing
  useEffect(() => {
    if (!autoPlay || isTyping) return;

    const autoTimer = setTimeout(() => {
      advanceDialogue();
    }, 2800);

    return () => clearTimeout(autoTimer);
  }, [autoPlay, isTyping, currentDialogIndex]);

  // Keyboard navigation (Space, Enter, ArrowRight)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Enter' || e.code === 'ArrowRight') {
        e.preventDefault();
        handleScreenClick();
      } else if (e.code === 'Escape') {
        handleSkip();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isTyping, currentDialogIndex]);

  const advanceDialogue = () => {
    if (currentDialogIndex < INITIAL_DIALOGUES.length - 1) {
      setCurrentDialogIndex((prev) => prev + 1);
    } else {
      // Reached end of dialogue array: navigate to /confirmation
      navigate('/confirmation');
    }
  };

  const handleScreenClick = () => {
    if (isTyping) {
      // If typing, click reveals full text immediately
      if (typewriterTimeoutRef.current) {
        clearTimeout(typewriterTimeoutRef.current);
      }
      setDisplayedText(fullText);
      setIsTyping(false);
    } else {
      // If full text is already displayed, move to next dialogue
      advanceDialogue();
    }
  };

  const handleSkip = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    navigate('/confirmation');
  };

  const speakerTheme = getSpeakerTheme(currentDialogue.name);
  const isAlert = currentDialogue.effect === 'alert';

  return (
    <div
      onClick={handleScreenClick}
      className="w-screen h-screen relative overflow-hidden select-none cursor-pointer bg-black flex flex-col justify-between"
    >
      {/* Visual Scene Layer with Alert Shake effect */}
      <div className={`absolute inset-0 z-0 pointer-events-none transition-transform ${isAlert ? 'animate-shake' : ''}`}>
        {/* Background Image: covers full screen */}
        <div className="absolute inset-0 z-0">
          <img
            src={currentDialogue.bg}
            alt={`Background ${currentDialogue.name}`}
            className="w-full h-full object-cover object-center filter brightness-[0.75] contrast-[1.1] transition-opacity duration-500"
            onError={(e) => {
              // Elegant fallback gradient if user asset is not yet replaced
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
          {/* Dark Vignette Overlay for cinematic atmosphere */}
          <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/40 to-black/80 pointer-events-none" />
        </div>

        {/* Alert Special Effect: Red Flash Overlay & Siren Vignette */}
        {isAlert && (
          <div className="absolute inset-0 bg-red-600/50 z-10 pointer-events-none animate-pulse flex items-center justify-center">
            <div className="absolute top-20 flex items-center gap-3 bg-red-950/90 border-2 border-red-500 px-6 py-2 rounded-full text-red-200 font-orbitron font-bold tracking-widest text-sm shadow-[0_0_30px_rgba(239,68,68,0.8)]">
              <AlertTriangle className="w-5 h-5 text-red-400 animate-bounce" />
              <span>LEVEL OMEGA: SECURE TRANSMISSION INTERCEPTED</span>
            </div>
          </div>
        )}

        {/* Character Image: Appears above background, responsive landscape placement */}
        {currentDialogue.char ? (
          <div 
            className={`absolute bottom-20 z-15 pointer-events-none select-none transition-all duration-300 ${
              currentDialogue.name.toUpperCase() === 'KAELA'
                ? 'right-6 sm:right-16 md:right-28 lg:right-36'
                : currentDialogue.name.toUpperCase() === 'JENDERAL'
                ? 'left-1/2 -translate-x-1/2'
                : 'left-6 sm:left-16 md:left-28 lg:left-36'
            }`}
          >
            <div className="relative">
              {/* Hologram or Character Glow Aura */}
              <div
                style={{ backgroundColor: speakerTheme.color }}
                className="absolute inset-0 rounded-full blur-3xl opacity-20 transform scale-75"
              />
              
              <img
                src={currentDialogue.char}
                alt={currentDialogue.name}
                className="h-[52vh] sm:h-[58vh] md:h-[65vh] max-h-[580px] w-auto object-contain drop-shadow-[0_0_25px_rgba(0,0,0,0.9)] animate-[fadeIn_0.3s_ease-out]"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
          </div>
        ) : isAlert ? (
          <div className="absolute inset-0 flex items-center justify-center z-15 pointer-events-none">
            <div className="w-36 h-36 rounded-full border-4 border-red-500/80 flex items-center justify-center bg-black/60 backdrop-blur-md shadow-[0_0_50px_rgba(239,68,68,0.7)] animate-pulse">
              <AlertTriangle className="w-20 h-20 text-red-500" />
            </div>
          </div>
        ) : null}
      </div>

      {/* Top HUD Bar: Skip Intro & Audio Controls */}
      <header className="relative z-30 flex items-center justify-between px-6 py-4 pointer-events-none">
        {/* Left: Transmission Meta */}
        <div className="flex items-center gap-3 pointer-events-auto">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-md border border-cyan-500/40 text-xs font-mono text-cyan-300">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>TRANSMISI CERITA: {currentDialogIndex + 1} / {INITIAL_DIALOGUES.length}</span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setAutoPlay(!autoPlay);
            }}
            className={`px-3 py-1.5 rounded-lg border text-xs font-mono transition-all backdrop-blur-md cursor-pointer ${
              autoPlay
                ? 'bg-cyan-900/60 border-cyan-400 text-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.4)]'
                : 'bg-black/60 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
          >
            AUTO: {autoPlay ? 'ON' : 'OFF'}
          </button>
        </div>

        {/* Right: Sound toggle and SKIP INTRO Button */}
        <div className="flex items-center gap-3 pointer-events-auto">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSoundEnabled(!soundEnabled);
            }}
            className="p-2 rounded-lg bg-black/60 border border-slate-700/60 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/60 transition-all cursor-pointer backdrop-blur-md"
            aria-label={soundEnabled ? "Matikan Suara" : "Nyalakan Suara"}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4 text-red-400" />}
          </button>

          {/* Skip Intro Button (Mandatory Requirement) */}
          <button
            onClick={handleSkip}
            className="px-4 py-2 rounded-lg bg-slate-950/80 hover:bg-red-950/70 border border-slate-600 hover:border-red-400 text-white hover:text-red-300 font-orbitron text-xs tracking-wider uppercase flex items-center gap-2 shadow-lg backdrop-blur-md transition-all cursor-pointer active:scale-95 group"
          >
            <span>Skip Intro</span>
            <FastForward className="w-3.5 h-3.5 text-cyan-400 group-hover:text-red-400 transition-colors" />
          </button>
        </div>
      </header>

      {/* Dialog Box: Bottom placement with Glassmorphism (backdrop-blur-md bg-black/60) */}
      <footer className="relative z-25 mx-4 sm:mx-8 md:mx-16 lg:mx-24 mb-4 sm:mb-6 pointer-events-auto">
        <div className="relative backdrop-blur-md bg-black/60 border border-cyan-500/40 rounded-xl p-4 sm:p-6 shadow-[0_10px_35px_rgba(0,0,0,0.8)] transition-all">
          
          {/* Cyber Edge Corner Accents */}
          <span className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-cyan-400 rounded-tl" />
          <span className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-cyan-400 rounded-tr" />
          <span className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-cyan-400 rounded-bl" />
          <span className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-cyan-400 rounded-br" />

          {/* Speaker Tag / Name Badge */}
          <div className="flex items-center gap-3 mb-2 sm:mb-3">
            <div
              className={`px-3.5 py-1 rounded-md border text-xs sm:text-sm font-orbitron font-bold tracking-widest uppercase flex items-center gap-2 ${speakerTheme.badgeBg} ${speakerTheme.badgeBorder} ${speakerTheme.textColor}`}
            >
              <span
                style={{ backgroundColor: speakerTheme.color }}
                className="w-2 h-2 rounded-full animate-ping"
              />
              <span>{currentDialogue.name}</span>
            </div>

            <span className="hidden sm:inline-block text-[11px] font-mono text-slate-400 uppercase tracking-wider">
              [{speakerTheme.role}]
            </span>
          </div>

          {/* Dialogue Text with Typewriter Effect */}
          <div className="min-h-[3.6rem] sm:min-h-[4.2rem] flex items-start">
            <p className="font-rajdhani text-base sm:text-lg md:text-xl font-medium text-slate-100 leading-relaxed tracking-wide">
              {displayedText}
              {isTyping && (
                <span className="inline-block w-2 h-4 sm:h-5 ml-1 bg-cyan-400 animate-pulse align-middle" />
              )}
            </p>
          </div>

          {/* Next Indicator / Prompt to click */}
          <div className="mt-2 flex items-center justify-between text-xs font-mono text-slate-400 pt-2 border-t border-slate-800/80">
            <span className="hidden sm:inline text-slate-500">
              {isTyping ? 'Klik di mana saja untuk tampilkan teks cepat' : 'Klik atau tekan Spasi untuk lanjut'}
            </span>
            <div className="flex items-center gap-1.5 text-cyan-400 font-semibold ml-auto animate-pulse">
              <span>{currentDialogIndex < INITIAL_DIALOGUES.length - 1 ? 'LANJUT' : 'KONFIRMASI MISI'}</span>
              <ChevronRight className="w-4 h-4 text-cyan-400" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default IntroSequence;
