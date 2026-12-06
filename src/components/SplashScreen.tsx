import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Maximize2, Minimize2, Shield, Radar } from 'lucide-react';
import { playSfx } from '../utils/soundEffects';

// ============================================================================
// PENGHENTI OTOMATIS AUDIO ALARM DARURAT SAAT TAP LAYAR / SKIP DI INTRO
// ============================================================================

const initAlarmAudioGuard = () => {
  if (typeof window === 'undefined') return;
  const win = window as any;
  if (win.__trigoverseAlarmGuardReady) return;
  win.__trigoverseAlarmGuardReady = true;

  const trackedAudios = new Set<HTMLAudioElement>();
  win.__trigoverseTrackedAudios = trackedAudios;

  const origPlay = HTMLAudioElement.prototype.play;
  HTMLAudioElement.prototype.play = function (...args: any[]) {
    try {
      trackedAudios.add(this);
    } catch {
      // Abaikan jika gagal melacak elemen audio
    }
    return origPlay.apply(this, args as []);
  };

  win.__stopTrigoverseAlarmAudio = () => {
    trackedAudios.forEach((audio) => {
      const src = (audio.currentSrc || audio.src || '').toLowerCase();
      const isBgm = src.includes('bgm');
      if (!isBgm) {
        try {
          audio.pause();
          audio.currentTime = 0;
        } catch {
          // Abaikan error saat menghentikan audio
        }
      }
    });
  };

  const handleIntroTapOrSkip = () => {
    const path = `${window.location.pathname}${window.location.hash}`.toLowerCase();
    if (path.includes('/intro')) {
      win.__stopTrigoverseAlarmAudio?.();
    }
  };

  document.addEventListener('pointerdown', handleIntroTapOrSkip, true);
  document.addEventListener('keydown', handleIntroTapOrSkip, true);
};

export const SplashScreen: React.FC = () => {
  const navigate = useNavigate();
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [activeAgent, setActiveAgent] = useState<'mikael' | 'kaela' | null>(null);
  const [introLogoPhase, setIntroLogoPhase] = useState<'word' | 'mark' | 'hidden'>('hidden');
  const [isLogoAnimating, setIsLogoAnimating] = useState(false);

  useEffect(() => {
    initAlarmAudioGuard();

    const handleFsChange = () => {
      const doc = document as any;
      setIsFullscreen(Boolean(doc.fullscreenElement || doc.webkitFullscreenElement));
    };

    document.addEventListener('fullscreenchange', handleFsChange);
    document.addEventListener('webkitfullscreenchange', handleFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFsChange);
      document.removeEventListener('webkitfullscreenchange', handleFsChange);
    };
  }, []);

  useEffect(() => {
    if (!isLogoAnimating) return;

    const markTimer = window.setTimeout(() => setIntroLogoPhase('mark'), 1250);
    const finishTimer = window.setTimeout(() => {
      setIntroLogoPhase('hidden');
      setIsLogoAnimating(false);
      navigate('/intro');
    }, 4550);
    return () => {
      window.clearTimeout(markTimer);
      window.clearTimeout(finishTimer);
    };
  }, [isLogoAnimating, navigate]);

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

  const handleStart = () => {
    if (isLogoAnimating) return;
    playSfx('ui-click');
    playSfx('holo-open');
    setIntroLogoPhase('word');
    setIsLogoAnimating(true);
  };

  const handleAgentPointerEnter = (e: React.PointerEvent, agent: 'mikael' | 'kaela') => {
    if (e.pointerType === 'mouse') {
      playSfx('angle-tick');
      setActiveAgent(agent);
    }
  };

  const handleAgentPointerLeave = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') {
      setActiveAgent(null);
    }
  };

  const handleAgentTap = (e: React.MouseEvent, agent: 'mikael' | 'kaela') => {
    e.stopPropagation();
    playSfx('angle-tick');
    setActiveAgent((prev) => (prev === agent ? null : agent));
  };

  return (
    <div
      onClick={() => setActiveAgent(null)}
      className="w-screen h-[100dvh] relative overflow-hidden bg-[#040612] select-none flex items-center justify-center"
    >
      {/* Tombol Full Screen (HP, Tablet, & Laptop) */}
      <div className="fixed top-3.5 right-3.5 sm:top-5 sm:right-5 z-40 pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)]">
        <button
          type="button"
          onClick={handleToggleFullscreen}
          title={isFullscreen ? 'Keluar Layar Penuh' : 'Layar Penuh'}
          aria-label={isFullscreen ? 'Keluar Layar Penuh' : 'Layar Penuh'}
          className="px-3 py-2 sm:px-3.5 sm:py-2 rounded-full bg-slate-950/85 hover:bg-cyan-950/90 text-cyan-300 hover:text-white border border-cyan-400/70 shadow-[0_0_18px_rgba(6,182,212,0.45)] backdrop-blur-md flex items-center gap-2 text-xs font-orbitron tracking-wider uppercase cursor-pointer active:scale-95 transition-all"
        >
          {isFullscreen ? (
            <>
              <Minimize2 className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Exit Fullscreen</span>
            </>
          ) : (
            <>
              <Maximize2 className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Fullscreen</span>
            </>
          )}
        </button>
      </div>

      {/* 1. Deep Cosmic Nebula Background (Blue-Purple Glow) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#1e1b4b_0%,_#090d26_50%,_#02040a_100%)] pointer-events-none" />

      {/* Ambient Pulsing Color Clouds */}
      <div className="absolute top-1/3 left-1/4 w-[550px] h-[550px] rounded-full bg-blue-600/20 blur-[130px] pointer-events-none animate-pulse [animation-duration:8s]" />
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] rounded-full bg-indigo-600/25 blur-[140px] pointer-events-none animate-pulse [animation-duration:10s]" />
      <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[800px] h-[300px] rounded-full bg-cyan-600/15 blur-[120px] pointer-events-none animate-pulse [animation-duration:7s]" />

      {/* 2. Vector Artwork Background Layer with Comprehensive Animations */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Neon Glow Filters */}
          <filter id="cyanGlowSoft" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.5" result="blur1" />
            <feGaussianBlur stdDeviation="5.5" result="blur2" />
            <feMerge>
              <feMergeNode in="blur2" />
              <feMergeNode in="blur1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="intenseCyanGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="b1" />
            <feGaussianBlur stdDeviation="10" result="b2" />
            <feMerge>
              <feMergeNode in="b2" />
              <feMergeNode in="b1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <radialGradient id="portalCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.95" />
            <stop offset="30%" stopColor="#38bdf8" stopOpacity="0.9" />
            <stop offset="65%" stopColor="#0284c7" stopOpacity="0.8" />
            <stop offset="90%" stopColor="#1e3a8a" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="mountainFade" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85" />
            <stop offset="70%" stopColor="#6366f1" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#020617" stopOpacity="0.1" />
          </linearGradient>

          <linearGradient id="waveCyanGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.2" />
          </linearGradient>

          <linearGradient id="waveMagentaGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#d946ef" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#c084fc" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#d946ef" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* 2A. Animated Constellation Star Clusters (Twinkling) */}
        <g fill="#bae6fd">
          <circle cx="180" cy="120" r="1.8" className="animate-star-twinkle-1" />
          <circle cx="260" cy="90" r="2.4" className="animate-star-twinkle-2" />
          <circle cx="380" cy="160" r="2.0" className="animate-star-twinkle-3" />
          <circle cx="520" cy="80" r="2.2" className="animate-star-twinkle-1" />
          <circle cx="840" cy="95" r="2.8" className="animate-star-twinkle-2" />
          <circle cx="1180" cy="70" r="2.2" className="animate-star-twinkle-3" />
          <circle cx="1400" cy="110" r="2.0" className="animate-star-twinkle-1" />
          <circle cx="1620" cy="60" r="2.5" className="animate-star-twinkle-2" />
          <circle cx="1780" cy="150" r="2.2" className="animate-star-twinkle-3" />
          <circle cx="340" cy="380" r="1.8" className="animate-star-twinkle-2" />
          <circle cx="1600" cy="360" r="2.4" className="animate-star-twinkle-1" />
        </g>

        {/* Pulsing Constellation Lines */}
        <polyline
          points="260,90 380,160 520,80"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="0.8"
          strokeDasharray="4 3"
          className="animate-pulse [animation-duration:4s]"
          opacity="0.4"
        />
        <polyline
          points="1400,110 1620,60 1780,150"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="0.8"
          strokeDasharray="4 3"
          className="animate-pulse [animation-duration:4s]"
          opacity="0.4"
        />

        {/* 2B. TOP LEFT: Unit Circle & Coordinate Grid (Animated Dual Rotation) */}
        <g style={{ transformOrigin: '200px 180px' }}>
          <g
            style={{ transformOrigin: '200px 180px' }}
            className="animate-spin-clockwise-slow"
            stroke="#38bdf8"
            strokeWidth="1.2"
            fill="none"
            opacity="0.45"
            filter="url(#cyanGlowSoft)"
          >
            <circle cx="200" cy="180" r="105" />
            <circle cx="200" cy="180" r="42" strokeDasharray="3 3" opacity="0.6" />
            <line x1="75" y1="180" x2="325" y2="180" />
            <line x1="200" y1="55" x2="200" y2="305" />
            <line x1="126" y1="106" x2="274" y2="254" opacity="0.6" />
            <line x1="126" y1="254" x2="274" y2="106" opacity="0.6" />
          </g>

          <g
            style={{ transformOrigin: '200px 180px' }}
            className="animate-spin-counter-slow"
            stroke="#67e8f9"
            strokeWidth="1.2"
            fill="none"
            opacity="0.6"
          >
            <circle cx="200" cy="180" r="75" strokeDasharray="6 4" />
          </g>
        </g>

        {/* Stable Coordinates Labels (Floating softly) */}
        <g fill="#7dd3fc" fontFamily="monospace" fontSize="11" opacity="0.65" className="animate-formula-a">
          <text x="200" y="66" textAnchor="middle">90° (π/2)</text>
          <text x="66" y="184" textAnchor="end">180° (π)</text>
          <text x="334" y="184">0° (2π)</text>
          <text x="200" y="298" textAnchor="middle">270° (3π/2)</text>
        </g>

        {/* 2C. TOP CENTER: Upper Polar Radial Dial (Animated Rotation) */}
        <g
          style={{ transformOrigin: '960px 200px' }}
          className="animate-spin-clockwise-slow"
          stroke="#818cf8"
          strokeWidth="1"
          fill="none"
          opacity="0.38"
        >
          <ellipse cx="960" cy="200" rx="220" ry="90" />
          <ellipse cx="960" cy="200" rx="150" ry="60" strokeDasharray="8 6" />
          <circle cx="960" cy="200" r="65" stroke="#38bdf8" opacity="0.6" />
          <line x1="840" y1="200" x2="1080" y2="200" />
          <line x1="960" y1="110" x2="960" y2="290" />
        </g>

        {/* 2D. TOP RIGHT: Glowing Triangle with Alpha, Beta, Hypotenuse */}
        <g className="animate-triangle-pulse">
          <polygon
            points="1440,230 1760,230 1760,65"
            stroke="#38bdf8"
            strokeWidth="2"
            fill="none"
            filter="url(#intenseCyanGlow)"
          />
          <polyline points="1730,230 1730,200 1760,200" stroke="#38bdf8" strokeWidth="1.5" fill="none" />
          <path d="M 1490 230 A 50 50 0 0 0 1485 210" stroke="#38bdf8" strokeWidth="1.5" fill="none" />
        </g>
        <g fill="#bae6fd" fontFamily="'Orbitron', sans-serif" opacity="0.8" fontSize="13" className="animate-formula-b">
          <text x="1465" y="222">α</text>
          <text x="1740" y="98">β</text>
          <text x="1600" y="252" textAnchor="middle">b (samping)</text>
          <text x="1780" y="155">a (depan)</text>
          <text x="1575" y="132" textAnchor="middle">c (miring)</text>
        </g>

        {/* 2E. GLOWING MATHEMATICAL FORMULAS */}
        <g className="animate-formula-a">
          <text
            x="440"
            y="125"
            fontSize="26"
            letterSpacing="1"
            fill="#38bdf8"
            fontFamily="'Chakra Petch', monospace, sans-serif"
            fontWeight="bold"
            filter="url(#cyanGlowSoft)"
          >
            sin²x + cos²x = 1
          </text>
          <text
            x="440"
            y="310"
            fontSize="20"
            fill="#38bdf8"
            fontFamily="'Chakra Petch', monospace, sans-serif"
            fontWeight="bold"
            opacity="0.6"
          >
            sin²x + cos²x = 1
          </text>
        </g>

        <g className="animate-formula-b">
          <text
            x="1180"
            y="95"
            fontSize="22"
            letterSpacing="1"
            fill="#67e8f9"
            fontFamily="'Chakra Petch', monospace, sans-serif"
            fontWeight="bold"
            filter="url(#cyanGlowSoft)"
          >
            sin A / a = sin B / b
          </text>
        </g>

        <g className="animate-formula-a">
          <text
            x="1580"
            y="95"
            fontSize="22"
            fontFamily="'Orbitron', sans-serif"
            fill="#7dd3fc"
            fontWeight="900"
            letterSpacing="2"
            filter="url(#intenseCyanGlow)"
          >
            SOH CAH TOA
          </text>
          <text
            x="1360"
            y="280"
            fontSize="20"
            fill="#38bdf8"
            fontFamily="'Chakra Petch', monospace, sans-serif"
            fontWeight="bold"
          >
            tan θ = sin θ / cos θ
          </text>
          <text
            x="1750"
            y="280"
            fontSize="18"
            fill="#38bdf8"
            fontFamily="'Chakra Petch', monospace, sans-serif"
            fontWeight="bold"
          >
            tan θ = sin θ / cos θ
          </text>
        </g>

        <g className="animate-formula-b">
          <text
            x="390"
            y="960"
            fontSize="22"
            fill="#38bdf8"
            fontFamily="'Chakra Petch', monospace, sans-serif"
            fontWeight="bold"
            opacity="0.6"
          >
            sin A + sin B = 2 sin((A+B)/2) cos((A-B)/2)
          </text>
          <text
            x="1260"
            y="960"
            fontSize="20"
            fill="#38bdf8"
            fontFamily="'Chakra Petch', monospace, sans-serif"
            fontWeight="bold"
            opacity="0.6"
          >
            tan θ = sin θ / cos θ
          </text>
        </g>

        {/* 2F. 3D SYNTHWAVE WIREFRAME MOUNTAINS */}
        <g className="animate-mountain-glow">
          <g stroke="url(#mountainFade)" strokeWidth="1.6" fill="none" filter="url(#cyanGlowSoft)">
            <polyline points="0,780 140,660 260,740 380,590 520,720 680,570 780,690 880,820" />
            <polyline points="0,830 160,720 300,800 420,670 580,780 740,650 840,760 930,880" />
            <polyline points="0,880 200,780 360,860 500,750 660,840 820,730 920,840 980,940" />
            <line x1="140" y1="660" x2="220" y2="1080" />
            <line x1="260" y1="740" x2="340" y2="1080" />
            <line x1="380" y1="590" x2="480" y2="1080" />
            <line x1="520" y1="720" x2="620" y2="1080" />
            <line x1="680" y1="570" x2="780" y2="1080" />
            <line x1="780" y1="690" x2="880" y2="1080" />
          </g>

          <g stroke="url(#mountainFade)" strokeWidth="1.6" fill="none" filter="url(#cyanGlowSoft)">
            <polyline points="1040,820 1140,690 1240,570 1400,720 1540,590 1660,740 1780,660 1920,780" />
            <polyline points="990,880 1080,760 1180,650 1340,780 1500,670 1620,800 1760,720 1920,830" />
            <polyline points="940,940 1000,840 1100,730 1260,840 1420,750 1560,860 1720,780 1920,880" />
            <line x1="1140" y1="690" x2="1060" y2="1080" />
            <line x1="1240" y1="570" x2="1160" y2="1080" />
            <line x1="1400" y1="720" x2="1320" y2="1080" />
            <line x1="1540" y1="590" x2="1460" y2="1080" />
            <line x1="1660" y1="740" x2="1580" y2="1080" />
            <line x1="1780" y1="660" x2="1700" y2="1080" />
          </g>
        </g>

        {/* 2G. BOTTOM CENTER: 3D Polar Coordinate Rose / Ground Compass */}
        <g
          style={{ transformOrigin: '960px 940px' }}
          className="animate-spin-clockwise-slow"
          stroke="#38bdf8"
          strokeWidth="1.4"
          fill="none"
          opacity="0.5"
          filter="url(#cyanGlowSoft)"
        >
          <ellipse cx="960" cy="940" rx="380" ry="120" />
          <ellipse cx="960" cy="940" rx="260" ry="80" strokeDasharray="6 6" />
          <ellipse cx="960" cy="940" rx="140" ry="45" />
          <line x1="580" y1="940" x2="1340" y2="940" />
          <line x1="960" y1="820" x2="960" y2="1060" />
          <line x1="680" y1="870" x2="1240" y2="1010" />
          <line x1="680" y1="1010" x2="1240" y2="870" />
        </g>
        <g fill="#7dd3fc" fontFamily="monospace" fontSize="11" opacity="0.65" className="animate-formula-a">
          <text x="960" y="810" textAnchor="middle">0° / 360°</text>
          <text x="560" y="944" textAnchor="end">270°</text>
          <text x="1360" y="944">90°</text>
          <text x="960" y="1075" textAnchor="middle">180°</text>
        </g>

        {/* 2H. CONTINUOUSLY FLOWING NEON SINE & COSINE WAVES */}
        <path
          d="M 0 540 Q 240 380 480 540 T 960 540 T 1440 540 T 1920 540"
          fill="none"
          stroke="url(#waveCyanGrad)"
          strokeWidth="3"
          strokeDasharray="24 14"
          className="animate-wave-flow"
          filter="url(#intenseCyanGlow)"
        />
        <path
          d="M 0 540 Q 240 700 480 540 T 960 540 T 1440 540 T 1920 540"
          fill="none"
          stroke="url(#waveMagentaGrad)"
          strokeWidth="2.5"
          strokeDasharray="20 12"
          className="animate-wave-flow-reverse"
          filter="url(#cyanGlowSoft)"
        />
      </svg>

      {/* 3. Glowing Center Cosmic Portal / Orb behind Title */}
      <div className="absolute z-10 flex items-center justify-center pointer-events-none">
        <div className="w-[450px] sm:w-[540px] md:w-[650px] h-[450px] sm:h-[540px] md:h-[650px] rounded-full bg-gradient-to-tr from-cyan-500 via-sky-400 to-indigo-600 blur-[90px] opacity-40 animate-orb-rays" />
        <div className="absolute w-[240px] sm:w-[300px] md:w-[360px] h-[240px] sm:h-[300px] md:h-[360px] rounded-full bg-[radial-gradient(circle_at_35%_35%,_#bae6fd_0%,_#38bdf8_30%,_#0284c7_65%,_#0f172a_100%)] shadow-[0_0_90px_rgba(56,189,248,0.8)] opacity-90 animate-pulse-portal" />
      </div>

      {/* 4. LEFT CHARACTER: Agen Mikael + Hover/Tap Identity Card */}
      <div
        onPointerEnter={(e) => handleAgentPointerEnter(e, 'mikael')}
        onPointerLeave={handleAgentPointerLeave}
        onClick={(e) => handleAgentTap(e, 'mikael')}
        className="group absolute left-0 lg:left-4 bottom-0 z-20 select-none flex items-end cursor-pointer"
      >
        <img
          src="/assets/mikael-terbang.png"
          alt="Agen Mikael Terbang"
          className={`h-[72vh] sm:h-[76vh] md:h-[82vh] lg:h-[88vh] w-auto max-w-[44vw] object-contain animate-float-left origin-bottom-left transition-all duration-500 ${
            activeAgent === 'mikael'
              ? 'scale-[1.03] drop-shadow-[0_0_48px_rgba(6,182,212,0.9)]'
              : 'drop-shadow-[0_0_35px_rgba(6,182,212,0.55)] group-hover:scale-[1.03] group-hover:drop-shadow-[0_0_48px_rgba(6,182,212,0.9)]'
          }`}
        />

        {/* Indikator Tag Interaktif Kecil */}
        <div
          className={`absolute bottom-4 left-3 sm:bottom-6 sm:left-6 px-2.5 py-1 rounded-full bg-slate-950/85 border border-cyan-400/60 text-cyan-300 font-orbitron text-[10px] sm:text-xs tracking-wider uppercase flex items-center gap-1.5 backdrop-blur-md shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all duration-300 ${
            activeAgent === 'mikael'
              ? 'opacity-0 translate-y-2 pointer-events-none'
              : 'opacity-85 group-hover:opacity-0 group-hover:translate-y-2'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          <span>ID // MIKAEL</span>
        </div>

        {/* Kartu Identitas Agen Mikael */}
        <div
          className={`absolute bottom-4 left-3 sm:bottom-7 sm:left-6 w-[250px] sm:w-[295px] md:w-[325px] rounded-2xl bg-slate-950/90 border border-cyan-400/80 p-3.5 sm:p-4 text-left backdrop-blur-xl shadow-[0_0_32px_rgba(6,182,212,0.5)] transition-all duration-300 pointer-events-none ${
            activeAgent === 'mikael'
              ? 'opacity-100 translate-y-0 scale-100'
              : 'opacity-0 translate-y-4 scale-95 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100'
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 font-orbitron text-[10px] font-semibold tracking-widest uppercase">
              <Shield className="w-3 h-3 text-cyan-400" />
              AGENT // 01
            </span>
            <span className="text-[10px] font-mono text-cyan-200/75 uppercase">
              OCEANIC OPS
            </span>
          </div>

          <h2 className="font-orbitron font-bold text-base sm:text-lg text-white tracking-wider drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]">
            AGEN MIKAEL
          </h2>
          <p className="text-[11px] sm:text-xs font-semibold text-cyan-300 mb-2">
            Spesialis Navigasi Sudut &amp; Operasi Lapangan
          </p>
          <p className="text-[11px] sm:text-xs text-slate-300 leading-relaxed">
            Agen lapangan unit khusus Oceanic yang santai namun sigap membaca sudut elevasi dan lintasan target di medan misi Ultra Oceanic-X.
          </p>
        </div>
      </div>

      {/* 5. RIGHT CHARACTER: Agen Kaela + Hover/Tap Identity Card */}
      <div
        onPointerEnter={(e) => handleAgentPointerEnter(e, 'kaela')}
        onPointerLeave={handleAgentPointerLeave}
        onClick={(e) => handleAgentTap(e, 'kaela')}
        className="group absolute right-0 lg:right-4 bottom-0 z-20 select-none flex items-end justify-end cursor-pointer"
      >
        <img
          src="/assets/kaela-terbang.png"
          alt="Agen Kaela Terbang"
          className={`h-[72vh] sm:h-[76vh] md:h-[82vh] lg:h-[88vh] w-auto max-w-[44vw] object-contain animate-float-right origin-bottom-right transition-all duration-500 ${
            activeAgent === 'kaela'
              ? 'scale-[1.03] drop-shadow-[0_0_48px_rgba(236,72,153,0.9)]'
              : 'drop-shadow-[0_0_35px_rgba(236,72,153,0.55)] group-hover:scale-[1.03] group-hover:drop-shadow-[0_0_48px_rgba(236,72,153,0.9)]'
          }`}
        />

        {/* Indikator Tag Interaktif Kecil */}
        <div
          className={`absolute bottom-4 right-3 sm:bottom-6 sm:right-6 px-2.5 py-1 rounded-full bg-slate-950/85 border border-pink-400/60 text-pink-300 font-orbitron text-[10px] sm:text-xs tracking-wider uppercase flex items-center gap-1.5 backdrop-blur-md shadow-[0_0_15px_rgba(236,72,153,0.4)] transition-all duration-300 ${
            activeAgent === 'kaela'
              ? 'opacity-0 translate-y-2 pointer-events-none'
              : 'opacity-85 group-hover:opacity-0 group-hover:translate-y-2'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-ping" />
          <span>ID // KAELA</span>
        </div>

        {/* Kartu Identitas Agen Kaela */}
        <div
          className={`absolute bottom-4 right-3 sm:bottom-7 sm:right-6 w-[250px] sm:w-[295px] md:w-[325px] rounded-2xl bg-slate-950/90 border border-pink-400/80 p-3.5 sm:p-4 text-left backdrop-blur-xl shadow-[0_0_32px_rgba(236,72,153,0.5)] transition-all duration-300 pointer-events-none ${
            activeAgent === 'kaela'
              ? 'opacity-100 translate-y-0 scale-100'
              : 'opacity-0 translate-y-4 scale-95 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100'
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-pink-500/15 border border-pink-400/40 text-pink-300 font-orbitron text-[10px] font-semibold tracking-widest uppercase">
              <Radar className="w-3 h-3 text-pink-400" />
              AGENT // 02
            </span>
            <span className="text-[10px] font-mono text-pink-200/75 uppercase">
              INTEL &amp; RADAR
            </span>
          </div>

          <h2 className="font-orbitron font-bold text-base sm:text-lg text-white tracking-wider drop-shadow-[0_0_10px_rgba(236,72,153,0.8)]">
            AGEN KAELA
          </h2>
          <p className="text-[11px] sm:text-xs font-semibold text-pink-300 mb-2">
            Spesialis Analisis Trigonometri &amp; Sistem Radar
          </p>
          <p className="text-[11px] sm:text-xs text-slate-300 leading-relaxed">
            Rekan taktis yang analitis dan presisi, memetakan gelombang sinyal serta kalkulasi rasio trigonometri untuk melindungi kepulauan Oceanic.
          </p>
        </div>
      </div>

      {/* 6. CENTER MASSIVE 3D TITLE & MINIMALIST SCI-FI START BUTTON */}
      <main className="relative z-30 flex flex-col items-center justify-center text-center px-4 max-w-xl md:max-w-3xl">
        <h1
          className="title-3d-poster text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] xl:text-[8.5rem] tracking-[0.06em] uppercase select-none leading-none mb-6 drop-shadow-2xl"
        >
          TRIGOVERSE
        </h1>

        <div className="relative group mt-1">
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-500 rounded-full blur-md opacity-70 group-hover:opacity-100 transition duration-300 group-hover:scale-105" />

          <button
            onClick={handleStart}
            disabled={isLogoAnimating}
            className="relative px-8 sm:px-14 py-3.5 sm:py-4 rounded-full bg-slate-950/95 hover:bg-cyan-950/90 text-white font-orbitron font-bold text-sm sm:text-lg tracking-[0.2em] uppercase flex items-center justify-center gap-3 border-2 border-cyan-400 shadow-[0_0_25px_rgba(6,182,212,0.7)] hover:shadow-[0_0_40px_rgba(6,182,212,1)] hover:border-cyan-300 active:scale-95 transition-all cursor-pointer overflow-hidden backdrop-blur-md"
          >
            <span className="absolute inset-0 w-1/4 bg-gradient-to-r from-transparent via-cyan-300/35 to-transparent -skew-x-12 group-hover:translate-x-[400%] transition-transform duration-1000 ease-in-out" />

            <Play className="w-5 h-5 fill-cyan-400 text-cyan-400 group-hover:scale-115 transition-transform" />
            <span className="text-white drop-shadow-[0_0_12px_rgba(6,182,212,0.9)]">
              AYO MULAI
            </span>
          </button>
        </div>
      </main>

      {isLogoAnimating && introLogoPhase !== 'hidden' && (
        <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center bg-[#040612]">
          <style>{`
            @keyframes trigoverse-word-intro { 0% { opacity: 0; letter-spacing: .7em; transform: scale(1.22); filter: blur(9px); } 28% { opacity: 1; filter: blur(0); } 72% { opacity: 1; transform: scale(1); } 100% { opacity: 0; letter-spacing: .18em; transform: scale(.8); filter: blur(8px); } }
            @keyframes trigoverse-logo-intro { 0% { opacity: 0; transform: scale(.55) rotate(-12deg); filter: blur(12px) drop-shadow(0 0 0 rgba(34,211,238,0)); } 65% { opacity: 1; transform: scale(1.08) rotate(2deg); filter: blur(0) drop-shadow(0 0 42px rgba(34,211,238,.95)); } 100% { opacity: 1; transform: scale(1) rotate(0); filter: drop-shadow(0 0 28px rgba(34,211,238,.75)); } }
          `}</style>
          {introLogoPhase === 'word' ? (
            <div className="font-heading font-extrabold text-white text-3xl sm:text-6xl tracking-[0.24em] drop-shadow-[0_0_30px_rgba(34,211,238,0.9)]" style={{ animation: 'trigoverse-word-intro 950ms cubic-bezier(.2,.75,.25,1) forwards' }}>
              TRIGOVERSE
            </div>
          ) : (
            <img
              src="/assets/logo.png"
              alt="Logo Trigoverse"
              className="w-[92vw] h-[92vw] max-w-[56rem] max-h-[88vh] object-contain"
              style={{ animation: 'trigoverse-logo-intro 3100ms cubic-bezier(.2,.75,.25,1) both' }}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default SplashScreen;
