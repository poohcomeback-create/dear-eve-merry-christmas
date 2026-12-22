import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Heart, RotateCcw, Settings, Star } from 'lucide-react';
import { CHRISTMAS_ASSETS, GIFT_BOXES, THANK_YOU_COPY } from '../data/giftContent';
import { BoxAnswer, BoxNumber } from '../types';
import { SafeIllustration } from './SafeIllustration';

interface ThankYouScreenProps {
  answers: Partial<Record<BoxNumber, BoxAnswer>>;
  onReplay: () => void;
  onOpenAdmin: () => void;
}

interface FloatingParticle {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  kind: 'heart' | 'star';
  color: string;
}

export const ThankYouScreen: React.FC<ThankYouScreenProps> = ({
  answers,
  onReplay,
  onOpenAdmin,
}) => {
  const [showSummary, setShowSummary] = useState(false);

  const particles = useMemo<FloatingParticle[]>(
    () => [
      { id: 1, left: '12%', size: 22, duration: '4.4s', delay: '0s', drift: '-18px', kind: 'heart', color: '#E88B9D' },
      { id: 2, left: '22%', size: 18, duration: '3.9s', delay: '0.7s', drift: '14px', kind: 'star', color: '#DFBE74' },
      { id: 3, left: '34%', size: 16, duration: '4.6s', delay: '1.3s', drift: '-12px', kind: 'heart', color: '#F1AAB8' },
      { id: 4, left: '49%', size: 24, duration: '4.2s', delay: '0.3s', drift: '16px', kind: 'heart', color: '#D47183' },
      { id: 5, left: '63%', size: 19, duration: '4.8s', delay: '1.1s', drift: '-16px', kind: 'star', color: '#C69F58' },
      { id: 6, left: '75%', size: 20, duration: '4.1s', delay: '0.5s', drift: '20px', kind: 'heart', color: '#E88B9D' },
      { id: 7, left: '86%', size: 16, duration: '4.5s', delay: '1.6s', drift: '-14px', kind: 'star', color: '#8BB090' },
    ],
    [],
  );

  const questionBoxes = GIFT_BOXES.filter((b) => b.type !== 'message');

  return (
    <section className="relative z-10 mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Main Finale Keepsake Card */}
      <div className="keepsake-card relative overflow-hidden rounded-[2.25rem] p-6 sm:p-12 text-center animate-soft-reveal">
        {/* Floating Hearts & Stars Celebration */}
        <div className="pointer-events-none absolute inset-x-0 bottom-20 h-44 overflow-hidden" aria-hidden="true">
          {particles.map((p) => (
            <span
              key={p.id}
              className="animate-heart-rise absolute bottom-0 block"
              style={
                {
                  left: p.left,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  '--rise-duration': p.duration,
                  '--rise-delay': p.delay,
                  '--heart-drift': p.drift,
                } as React.CSSProperties
              }
            >
              {p.kind === 'heart' ? (
                <Heart
                  className="w-full h-full"
                  style={{ color: p.color, fill: p.color }}
                />
              ) : (
                <Star
                  className="w-full h-full"
                  style={{ color: p.color, fill: p.color }}
                />
              )}
            </span>
          ))}
        </div>

        {/* Finale Illustration */}
        <div className="relative mx-auto w-full max-w-[360px] mb-6">
          <div className="overflow-hidden rounded-[1.75rem] bg-[#FFFBF5] p-2">
            <SafeIllustration
              src={CHRISTMAS_ASSETS.finaleBox}
              alt="กล่องของขวัญคริสต์มาสเปิดออกพร้อมหัวใจและดาวสีทองลอยขึ้นมา"
              fallbackKind="finale"
              className="aspect-[4/3] w-full object-cover animate-gentle-float"
            />
          </div>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#4A3F3A] leading-[1.3]">
          {THANK_YOU_COPY.heading}
        </h1>

        <div className="mx-auto mt-6 max-w-lg space-y-3 text-base sm:text-lg text-[#5D504A] leading-[1.85]">
          <p>{THANK_YOU_COPY.line1}</p>
          <p>{THANK_YOU_COPY.line2}</p>
        </div>

        <p className="mt-8 font-display text-base sm:text-lg font-medium text-[#B85C6E]">
          {THANK_YOU_COPY.signature}
        </p>

        {/* Actions */}
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => setShowSummary((prev) => !prev)}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E5D7C9] bg-white px-6 py-3 text-sm font-medium text-[#4A3F3A] hover:bg-[#FAF3EB] transition-colors cursor-pointer whitespace-nowrap"
          >
            {showSummary ? (
              <ChevronUp className="w-4 h-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{showSummary ? 'ซ่อนคำตอบที่เลือก' : 'ดูคำตอบที่อีฟเลือกไว้'}</span>
          </button>

          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D47183] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_-10px_rgba(212,113,131,0.55)] hover:bg-[#BE5B6E] transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>เปิดกล่องใหม่อีกครั้ง</span>
          </button>
        </div>

        {/* Collapsible Answer Summary */}
        {showSummary && (
          <div className="mt-8 rounded-2xl border border-[#EDE3D8] bg-[#FFFBF5] p-5 sm:p-6 text-left animate-soft-reveal">
            <h2 className="font-display text-lg font-bold text-[#4A3F3A] mb-4">
              สรุปคำตอบในรอบนี้
            </h2>
            <div className="divide-y divide-[#EFE6DC]">
              {questionBoxes.map((box) => {
                const ans = answers[box.id];
                return (
                  <div key={box.id} className="py-3.5 first:pt-0 last:pb-0">
                    <p className="text-xs text-[#8B7D76]">
                      {box.subtitle} · {box.title}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#4A3F3A]">
                      {box.question}
                    </p>
                    {!ans || ans.skipped ? (
                      <p className="mt-1 text-sm italic text-[#988B84]">
                        (ข้ามคำถามนี้)
                      </p>
                    ) : (
                      <div className="mt-1 space-y-1 text-sm text-[#6A8D70]">
                        {ans.selectedOption && (
                          <p className="font-medium text-[#B85C6E]">{ans.selectedOption}</p>
                        )}
                        {ans.customText && (
                          <p className="whitespace-pre-wrap text-[#4A3F3A] bg-white rounded-xl border border-[#EFE6DC] px-3.5 py-2.5 mt-1.5">
                            {ans.customText}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Honest Storage Status Note (never fakes cloud save) */}
        <div className="mt-9 border-t border-[#EFE6DC] pt-6 text-center">
          <p className="text-xs sm:text-sm text-[#84766F] leading-relaxed">
            หมายเหตุสำหรับเจ้าของเว็บไซต์: ขณะนี้ยังไม่ได้เชื่อมต่อ Firebase Firestore
            คำตอบรอบนี้จึงถูกเก็บไว้ชั่วคราวเฉพาะในเบราว์เซอร์เครื่องนี้เท่านั้น
            <span className="block sm:inline sm:ml-1">
              (ยังไม่ได้ส่งไปยังฐานข้อมูลออนไลน์)
            </span>
          </p>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="mt-3 inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#6A8D70] hover:text-[#4E6E54] underline underline-offset-4 cursor-pointer"
          >
            <Settings className="w-3.5 h-3.5" aria-hidden="true" />
            <span>ดูวิธีตั้งค่า Firebase และหน้า Admin</span>
          </button>
        </div>
      </div>
    </section>
  );
};
