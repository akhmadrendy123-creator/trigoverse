import React, { useState, useEffect } from 'react';
import { RotateCw, Smartphone, Monitor } from 'lucide-react';
import { isPortraitOrientation } from '../utils/trigoverse';

export const OrientationLock: React.FC = () => {
  const [isPortrait, setIsPortrait] = useState<boolean>(false);
  const [forceUnlockForDev, setForceUnlockForDev] = useState<boolean>(false);

  useEffect(() => {
    const checkOrientation = () => {
      // Check window dimensions
      const portraitByDimensions = isPortraitOrientation(window.innerWidth, window.innerHeight);
      
      // Check screen orientation API if available
      const screenOrientation = window.screen?.orientation?.type;
      const isPortraitByScreen = screenOrientation
        ? screenOrientation.includes('portrait')
        : portraitByDimensions;

      // On mobile or narrow windows, enforce portrait lock
      setIsPortrait(portraitByDimensions || isPortraitByScreen);
    };

    checkOrientation();
    window.addEventListener('resize', checkOrientation);
    window.addEventListener('orientationchange', checkOrientation);

    return () => {
      window.removeEventListener('resize', checkOrientation);
      window.removeEventListener('orientationchange', checkOrientation);
    };
  }, []);

  if (!isPortrait || forceUnlockForDev) {
    return null;
  }

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="fixed inset-0 z-[99999] bg-black text-white flex flex-col items-center justify-center p-6 text-center select-none overflow-hidden"
    >
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-25" />
      
      {/* Red Alert Ambient Glow */}
      <div className="absolute w-72 h-72 rounded-full bg-red-600/15 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-md w-full flex flex-col items-center">
        {/* Animated Rotating Phone Graphic */}
        <div className="relative w-28 h-28 mb-8 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-red-500/40 animate-spin [animation-duration:8s]" />
          
          <div className="relative flex items-center justify-center">
            {/* Phone rotating between portrait & landscape */}
            <div className="w-14 h-24 border-2 border-cyan-400 rounded-xl bg-slate-900/80 flex flex-col items-center justify-between p-1.5 shadow-[0_0_20px_rgba(6,182,212,0.4)] animate-[bounce_2s_infinite]">
              <div className="w-4 h-1 bg-cyan-500/60 rounded-full" />
              <RotateCw className="w-6 h-6 text-red-400 animate-spin [animation-duration:3s]" />
              <div className="w-2 h-2 rounded-full border border-cyan-400" />
            </div>
          </div>
        </div>

        {/* Cyber Protocol Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-red-500/50 bg-red-950/60 text-red-400 text-xs tracking-widest uppercase font-mono mb-4">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          SYSTEM PROTOCOL: ORIENTATION_MISMATCH
        </div>

        {/* Warning Text (Requirement Exact Copy) */}
        <h1 className="text-xl md:text-2xl font-bold font-orbitron text-red-400 tracking-wide mb-3 leading-snug text-shadow-sm">
          MODE PORTRAIT TERDETEKSI
        </h1>

        <p className="text-base md:text-lg text-slate-200 font-rajdhani font-semibold leading-relaxed mb-6 px-2">
          Mohon putar perangkat Anda ke mode <span className="text-cyan-400 font-bold underline underline-offset-4">Landscape (Mendatar)</span> untuk menjalankan misi Trigoverse.
        </p>

        {/* Visual Cue Card */}
        <div className="w-full bg-slate-900/80 border border-slate-700/60 rounded-lg p-3 text-xs text-slate-400 flex items-center justify-around gap-4 mb-6">
          <div className="flex flex-col items-center gap-1 opacity-50">
            <Smartphone className="w-5 h-5 text-red-400" />
            <span>Portrait (Terkunci)</span>
          </div>
          <div className="text-cyan-400 font-bold text-sm">➔</div>
          <div className="flex flex-col items-center gap-1 text-cyan-300">
            <Smartphone className="w-5 h-5 text-cyan-400 rotate-90" />
            <span className="font-semibold">Landscape (Misi Aktif)</span>
          </div>
        </div>

        {/* Device note or bypass for dev / small desktop windows */}
        <button
          onClick={() => setForceUnlockForDev(true)}
          className="text-xs text-slate-500 hover:text-slate-300 underline underline-offset-2 transition-colors flex items-center gap-1.5 cursor-pointer py-1 px-3"
          title="Gunakan ini jika menguji pada browser desktop berukuran sempit"
        >
          <Monitor className="w-3.5 h-3.5" />
          <span>Lanjutkan Pratinjau (Abaikan jika di PC)</span>
        </button>
      </div>
    </div>
  );
};

export default OrientationLock;
