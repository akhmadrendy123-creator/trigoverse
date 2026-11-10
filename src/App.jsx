import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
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

/**
 * Trigoverse App.jsx (Sistem Routing)
 * Memetakan alur navigasi:
 * / -> <SplashScreen/>
 * /intro -> <IntroSequence/>
 * /confirmation -> <ConfirmationScreen/>
 * /map -> <LevelMap/>
 * /story/:id -> <StoryLevel/>
 * /boss -> <BossStage/>
 * /quotes -> <EndQuotes/>
 * /menu -> <MainMenu/>
 */
export default function App() {
  return (
    <BrowserRouter>
      {/* Global Orientation Lock Guard */}
      <OrientationLock />

      {/* Kontainer Utama Layar Penuh Landscape */}
      <div className="w-screen h-screen overflow-hidden bg-black text-white select-none">
        <Routes>
          <Route path="/" element={<SplashScreen />} />
          <Route path="/intro" element={<IntroSequence />} />
          <Route path="/confirmation" element={<ConfirmationScreen />} />
          <Route path="/map" element={<LevelMap />} />
          <Route path="/story/:id" element={<StoryLevel />} />
          <Route path="/boss" element={<BossStage />} />
          <Route path="/quotes" element={<EndQuotes />} />
          <Route path="/menu" element={<MainMenu />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
