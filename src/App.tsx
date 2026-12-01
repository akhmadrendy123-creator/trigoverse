import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { stopAllAudio } from './utils/soundEffects';
import OrientationLock from './components/OrientationLock';
import SplashScreen from './components/SplashScreen';
import IntroSequence from './components/IntroSequence';
import {
  ConfirmationScreen,
  LevelMap,
  StoryLevel,
  BossStage,
  EndQuotes,
  MainMenu
} from './components/DummyScreens';

const RouteAudioCleanup: React.FC = () => {
  const location = useLocation();

  useEffect(() => () => stopAllAudio(), [location.key]);

  return null;
};

/**
 * Trigoverse Main Application Component
 * Implements complete routing system with full-screen landscape layout
 * and global orientation lock protection.
 */
export default function App(): React.ReactElement {
  return (
    <BrowserRouter>
      <RouteAudioCleanup />
      {/* Global Landscape Enforcement Guard */}
      <OrientationLock />

      {/* Main Application Container (Full Screen Landscape) */}
      <div className="w-screen h-screen overflow-hidden bg-black text-white select-none">
        <Routes>
          {/* TUGAS 1: Sistem Routing */}
          <Route path="/" element={<SplashScreen />} />
          <Route path="/intro" element={<IntroSequence />} />
          <Route path="/confirmation" element={<ConfirmationScreen />} />
          <Route path="/map" element={<LevelMap />} />
          <Route path="/story/:id" element={<StoryLevel />} />
          <Route path="/boss" element={<BossStage />} />
          <Route path="/quotes" element={<EndQuotes />} />
          <Route path="/menu" element={<MainMenu />} />

          {/* Catch-all redirect to SplashScreen */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
