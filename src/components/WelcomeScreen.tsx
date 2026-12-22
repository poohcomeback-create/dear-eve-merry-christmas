import React, { useState } from 'react';
import { Gift, Star, Heart } from 'lucide-react';
import { CHRISTMAS_ASSETS, WELCOME_COPY } from '../data/giftContent';
import { SafeIllustration } from './SafeIllustration';
import { playOpenBoxChime } from '../utils/sound';

interface WelcomeScreenProps {
  muted: boolean;
  onStart: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ muted, onStart }) => {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    playOpenBoxChime(muted);
    setOpening(true);
    window.setTimeout(() => {
      onStart();
    }, 760);
  };

  return (
    <section className="relative z-10 mx-auto flex min-h-[calc(100vh-140px)] max-w-5xl flex-col items-center justify-center px-5 py-8 sm:px-8 sm:py-12">
      <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left: Heartfelt Welcome Copy */}
        <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-6 lg:items-start lg:text-left animate-soft-reveal">
          <div className="mb-3 inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#756760]">
            <span>Christmas Keepsake</span>
            <span aria-hidden="true">·</span>
            <span>For Eve</span>
          </div>

          <h1
            className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-[#4A3F3A] leading-[1.28]"
          >
            {WELCOME_COPY.heading}
          </h1>

          <div className="mt-5 max-w-lg space-y-2.5 text-base sm:text-lg text-[#665953] leading-[1.8]">
            <p>{WELCOME_COPY.line1}</p>
            <p>{WELCOME_COPY.line2}</p>
          </div>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:items-start">
            <button
              type="button"
              onClick={handleOpen}
              disabled={opening}
              className="group relative inline-flex items-center justify-center gap-2.5 rounded-full bg-[#D47183] px-8 py-4 text-base sm:text-lg font-semibold text-white shadow-[0_12px_28px_-10px_rgba(212,113,131,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#BE5B6E] active:translate-y-0 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D47183] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBF5] whitespace-nowrap cursor-pointer disabled:opacity-90"
            >
              <Gift
                className={`w-5 h-5 transition-transform duration-300 ${
                  opening ? 'animate-gift-wobble' : 'group-hover:-rotate-12'
                }`}
                aria-hidden="true"
              />
              <span>{opening ? 'กำลังเปิดของขวัญ...' : WELCOME_COPY.cta}</span>
            </button>
          </div>

          <p className="mt-6 text-xs sm:text-sm text-[#8B7D76]">
            ข้างในมีกล่องของขวัญเล็ก ๆ ทั้งหมด 5 กล่อง ค่อย ๆ เปิดทีละกล่องได้เลยนะ
          </p>
        </div>

        {/* Right: Hero Watercolor Gift Box Illustration */}
        <div className="order-1 flex justify-center lg:order-2 lg:col-span-6">
          <button
            type="button"
            onClick={handleOpen}
            aria-label="แตะเพื่อเปิดของขวัญคริสต์มาส"
            className={`group relative w-full max-w-[440px] rounded-[2rem] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D47183] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFFBF5] cursor-pointer transition-transform duration-500 ${
              opening ? 'scale-105' : 'hover:scale-[1.02]'
            }`}
          >
            {/* Subtle sparkle burst on open */}
            {opening && (
              <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
                <Star className="absolute -top-2 left-16 w-7 h-7 text-[#C69F58] fill-[#F4DC9A] animate-heart-rise" style={{ '--heart-drift': '-36px', '--rise-duration': '1.2s' } as React.CSSProperties} />
                <Heart className="absolute top-6 right-12 w-7 h-7 text-[#D47183] fill-[#F2A7B5] animate-heart-rise" style={{ '--heart-drift': '34px', '--rise-duration': '1.1s' } as React.CSSProperties} />
                <Star className="absolute bottom-10 left-10 w-6 h-6 text-[#6A8D70] fill-[#B8D4B7] animate-heart-rise" style={{ '--heart-drift': '-24px', '--rise-duration': '1.0s' } as React.CSSProperties} />
                <Heart className="absolute bottom-8 right-16 w-6 h-6 text-[#D47183] fill-[#F7C5CE] animate-heart-rise" style={{ '--heart-drift': '22px', '--rise-duration': '1.25s' } as React.CSSProperties} />
              </div>
            )}

            <div className="relative overflow-hidden rounded-[2rem] border border-[#EDE3D8]/90 bg-[#FFFBF5] p-3 sm:p-4 shadow-[0_24px_60px_-28px_rgba(74,63,58,0.22)]">
              <div
                className={`overflow-hidden rounded-[1.5rem] transition-all duration-500 ${
                  opening ? 'animate-gift-wobble' : 'animate-gentle-float'
                }`}
              >
                <SafeIllustration
                  src={CHRISTMAS_ASSETS.heroGift}
                  alt="กล่องของขวัญคริสต์มาสผูกโบสีชมพูพาสเทลและกิ่งสนสีเขียวเซจ"
                  fallbackKind="gift"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};
