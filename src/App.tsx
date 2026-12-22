/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { AdminSetupPage } from './components/AdminSetupPage';
import { GiftJourney } from './components/GiftJourney';
import { Snowfall } from './components/Snowfall';
import { ThankYouScreen } from './components/ThankYouScreen';
import { WelcomeScreen } from './components/WelcomeScreen';
import { AppView, BoxAnswer, BoxNumber } from './types';
import { saveLocalPreviewSubmission } from './utils/sessionStorage';

export default function App() {
  const [view, setView] = useState<AppView>('WELCOME');
  const [muted, setMuted] = useState(false);
  const [answers, setAnswers] = useState<Partial<Record<BoxNumber, BoxAnswer>>>({});
  const [openedBoxes, setOpenedBoxes] = useState<BoxNumber[]>([]);
  const [maxUnlocked, setMaxUnlocked] = useState<BoxNumber>(1);

  // Check URL hash on load for direct owner access (#admin)
  useEffect(() => {
    if (window.location.hash === '#admin') {
      setView('ADMIN');
    }
    const handleHashChange = () => {
      if (window.location.hash === '#admin') {
        setView('ADMIN');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (nextView: AppView) => {
    setView(nextView);
    if (nextView === 'ADMIN') {
      window.history.replaceState(null, '', '#admin');
    } else if (window.location.hash === '#admin') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveAnswer = (boxId: BoxNumber, answer: BoxAnswer) => {
    setAnswers((prev) => ({
      ...prev,
      [boxId]: answer,
    }));
  };

  const handleMarkBoxOpened = (boxId: BoxNumber) => {
    setOpenedBoxes((prev) => (prev.includes(boxId) ? prev : [...prev, boxId]));
    setMaxUnlocked((prev) => {
      const next = Math.min(5, boxId + 1) as BoxNumber;
      return next > prev ? next : prev;
    });
  };

  const handleCompleteJourney = () => {
    // Save strictly to local browser preview storage (clearly labeled as NOT Firebase cloud)
    saveLocalPreviewSubmission(answers);
    navigateTo('THANK_YOU');
  };

  const handleReplay = () => {
    setAnswers({});
    setOpenedBoxes([]);
    setMaxUnlocked(1);
    navigateTo('WELCOME');
  };

  return (
    <div className="relative flex min-h-screen flex-col text-[#4A3F3A]">
      {/* Gentle falling snow & starlight */}
      <Snowfall />

      {/* Minimal, airy 3-zone top bar */}
      <header className="relative z-20 mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-5 py-4 sm:gap-8 sm:px-8 sm:py-5">
        <button
          type="button"
          onClick={() => navigateTo('WELCOME')}
          className="font-display text-base sm:text-lg font-bold tracking-tight text-[#4A3F3A] hover:text-[#B85C6E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Gift for Eve
        </button>

        <nav className="hidden sm:flex items-center gap-6 text-sm font-medium text-[#756760]">
          <button
            type="button"
            onClick={() => navigateTo('WELCOME')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer hover:text-[#4A3F3A] ${
              view === 'WELCOME' ? 'text-[#B85C6E] underline underline-offset-4' : ''
            }`}
          >
            หน้าแรก
          </button>
          <button
            type="button"
            onClick={() => navigateTo('JOURNEY')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer hover:text-[#4A3F3A] ${
              view === 'JOURNEY' ? 'text-[#B85C6E] underline underline-offset-4' : ''
            }`}
          >
            กล่องของขวัญ
          </button>
          <button
            type="button"
            onClick={() => navigateTo('ADMIN')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer hover:text-[#4A3F3A] ${
              view === 'ADMIN' ? 'text-[#B85C6E] underline underline-offset-4' : ''
            }`}
          >
            ตั้งค่า Admin
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setMuted((prev) => !prev)}
          aria-label={muted ? 'เปิดเสียงเอฟเฟกต์' : 'ปิดเสียงเอฟเฟกต์'}
          title={muted ? 'เปิดเสียง' : 'ปิดเสียง'}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-[#E5D7C9] bg-white/85 px-3.5 text-xs font-medium text-[#6B5D56] hover:bg-white hover:text-[#4A3F3A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {muted ? (
            <VolumeX className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Volume2 className="w-4 h-4 text-[#D47183]" aria-hidden="true" />
          )}
          <span className="hidden xs:inline sm:inline">
            {muted ? 'ปิดเสียง' : 'เสียง'}
          </span>
        </button>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1">
        {view === 'WELCOME' && (
          <WelcomeScreen muted={muted} onStart={() => navigateTo('JOURNEY')} />
        )}

        {view === 'JOURNEY' && (
          <GiftJourney
            muted={muted}
            answers={answers}
            openedBoxes={openedBoxes}
            maxUnlocked={maxUnlocked}
            onSaveAnswer={handleSaveAnswer}
            onMarkBoxOpened={handleMarkBoxOpened}
            onComplete={handleCompleteJourney}
          />
        )}

        {view === 'THANK_YOU' && (
          <ThankYouScreen
            answers={answers}
            onReplay={handleReplay}
            onOpenAdmin={() => navigateTo('ADMIN')}
          />
        )}

        {view === 'ADMIN' && (
          <AdminSetupPage onBack={() => navigateTo('WELCOME')} />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-[#8C7E77] sm:flex-row sm:px-8">
        <span>A Little Christmas Gift for Eve · Made with warmth</span>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigateTo('JOURNEY')}
            className="sm:hidden hover:text-[#4A3F3A] transition-colors cursor-pointer"
          >
            กล่องของขวัญ
          </button>
          <button
            type="button"
            onClick={() => navigateTo('ADMIN')}
            className="hover:text-[#4A3F3A] underline underline-offset-4 transition-colors cursor-pointer"
          >
            สำหรับเจ้าของเว็บ · ตั้งค่า Firebase
          </button>
        </div>
      </footer>
    </div>
  );
}
