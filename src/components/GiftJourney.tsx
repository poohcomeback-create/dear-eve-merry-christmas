import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Heart,
  MailOpen,
  SkipForward,
  Sparkles,
} from 'lucide-react';
import { CHRISTMAS_ASSETS, GIFT_BOXES } from '../data/giftContent';
import { BoxAnswer, BoxNumber, GiftBoxConfig } from '../types';
import { PastelGiftBox } from './PastelGiftBox';
import { SafeIllustration } from './SafeIllustration';
import {
  playEnvelopeChime,
  playFinaleChime,
  playOpenBoxChime,
  playSoftSelectClick,
} from '../utils/sound';

interface GiftJourneyProps {
  muted: boolean;
  answers: Partial<Record<BoxNumber, BoxAnswer>>;
  openedBoxes: BoxNumber[];
  maxUnlocked: BoxNumber;
  onSaveAnswer: (boxId: BoxNumber, answer: BoxAnswer) => void;
  onMarkBoxOpened: (boxId: BoxNumber) => void;
  onComplete: () => void;
}

export const GiftJourney: React.FC<GiftJourneyProps> = ({
  muted,
  answers,
  openedBoxes,
  maxUnlocked,
  onSaveAnswer,
  onMarkBoxOpened,
  onComplete,
}) => {
  const [selectedBoxId, setSelectedBoxId] = useState<BoxNumber | null>(null);
  const [openingBoxId, setOpeningBoxId] = useState<BoxNumber | null>(null);
  const [letterOpened, setLetterOpened] = useState(false);

  // Draft form state for the currently opened box
  const [draftOption, setDraftOption] = useState<string>('');
  const [draftText, setDraftText] = useState<string>('');
  const [validationHint, setValidationHint] = useState<string>('');
  const [submittingFinale, setSubmittingFinale] = useState(false);

  const activeBox: GiftBoxConfig | null =
    selectedBoxId ? GIFT_BOXES.find((b) => b.id === selectedBoxId) ?? null : null;

  // Sync draft form whenever user opens a box
  useEffect(() => {
    if (!activeBox) return;
    const saved = answers[activeBox.id];
    setDraftOption(saved?.selectedOption ?? '');
    setDraftText(saved?.customText ?? '');
    setValidationHint('');
    if (activeBox.id === 4) {
      setLetterOpened(openedBoxes.includes(4));
    }
  }, [activeBox?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleBoxClick = (box: GiftBoxConfig) => {
    if (box.id > maxUnlocked) return;
    if (openingBoxId !== null) return;

    playOpenBoxChime(muted);
    setOpeningBoxId(box.id);

    window.setTimeout(() => {
      setOpeningBoxId(null);
      setSelectedBoxId(box.id);
    }, 520);
  };

  const advanceAfterBox = (boxId: BoxNumber) => {
    onMarkBoxOpened(boxId);
    if (boxId === 5) {
      setSubmittingFinale(true);
      playFinaleChime(muted);
      window.setTimeout(() => {
        setSubmittingFinale(false);
        onComplete();
      }, 650);
    } else {
      setSelectedBoxId(null);
    }
  };

  const handleSubmitAnswer = () => {
    if (!activeBox) return;
    setValidationHint('');

    if (activeBox.type === 'message') {
      advanceAfterBox(activeBox.id);
      return;
    }

    if (activeBox.type === 'text') {
      if (!draftText.trim()) {
        setValidationHint('พิมพ์คำตอบสักนิด หรือกดปุ่มข้ามคำถามด้านล่างได้เลยนะ');
        return;
      }
      onSaveAnswer(activeBox.id, {
        boxId: activeBox.id,
        questionTitle: activeBox.title,
        questionText: activeBox.question ?? '',
        customText: draftText.trim(),
        skipped: false,
        updatedAt: new Date().toISOString(),
      });
      advanceAfterBox(activeBox.id);
      return;
    }

    // Choice or choice_with_other
    if (!draftOption) {
      setValidationHint('ลองเลือกคำตอบที่รู้สึกใช่ที่สุด หรือกดข้ามคำถามก็ได้นะ');
      return;
    }

    const chosenOpt = activeBox.options?.find((o) => o.label === draftOption);
    if (chosenOpt?.allowsCustomText && !draftText.trim()) {
      setValidationHint('พิมพ์ข้อความเพิ่มเติมอีกนิด หรือกดข้ามคำถามก็ได้นะ');
      return;
    }

    onSaveAnswer(activeBox.id, {
      boxId: activeBox.id,
      questionTitle: activeBox.title,
      questionText: activeBox.question ?? '',
      selectedOption: draftOption,
      customText: chosenOpt?.allowsCustomText ? draftText.trim() : undefined,
      skipped: false,
      updatedAt: new Date().toISOString(),
    });
    advanceAfterBox(activeBox.id);
  };

  const handleSkip = () => {
    if (!activeBox) return;
    playSoftSelectClick(muted);
    onSaveAnswer(activeBox.id, {
      boxId: activeBox.id,
      questionTitle: activeBox.title,
      questionText: activeBox.question ?? '',
      skipped: true,
      updatedAt: new Date().toISOString(),
    });
    advanceAfterBox(activeBox.id);
  };

  const handleOpenLetter = () => {
    playEnvelopeChime(muted);
    setLetterOpened(true);
    onMarkBoxOpened(4);
  };

  const selectedOptionConfig = activeBox?.options?.find((o) => o.label === draftOption);
  const completedCount = openedBoxes.length;
  const nextBoxToOpen = GIFT_BOXES.find((b) => !openedBoxes.includes(b.id) && b.id <= maxUnlocked);

  return (
    <section className="relative z-10 mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-10">
      {/* Header row with quiet unboxed metadata */}
      <div className="mb-8 flex flex-col items-center text-center">
        <div className="mb-2 flex items-center gap-2 text-xs sm:text-sm text-[#756760] tabular-nums">
          <span>Gift Box Journey</span>
          <span aria-hidden="true">·</span>
          <span>เปิดแล้ว {completedCount} จาก 5 กล่อง</span>
        </div>
        <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#4A3F3A] leading-tight">
          กล่องของขวัญทั้ง 5 ใบสำหรับอีฟ
        </h2>
        <p className="mt-2 max-w-xl text-sm sm:text-base text-[#756760]">
          {activeBox
            ? `กำลังเปิด ${activeBox.subtitle} · ${activeBox.title}`
            : nextBoxToOpen
              ? `แตะเปิด${nextBoxToOpen.subtitle} (${nextBoxToOpen.title}) เพื่อไปต่อได้เลยนะ`
              : 'เปิดครบทั้ง 5 กล่องแล้ว กดดูหน้าสุดท้ายได้เลยนะ'}
        </p>

        {/* Subtle pastel progress line */}
        <div className="mt-5 h-1.5 w-full max-w-md overflow-hidden rounded-full bg-[#EFE6DC]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#E699A7] via-[#D47183] to-[#6A8D70] transition-all duration-500 ease-out"
            style={{ width: `${(completedCount / 5) * 100}%` }}
          />
        </div>
      </div>

      {/* 5 Interactive Gift Boxes Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
        {GIFT_BOXES.map((box) => {
          const isOpened = openedBoxes.includes(box.id);
          const isActive = selectedBoxId === box.id;
          const isLocked = box.id > maxUnlocked;
          const status = isActive
            ? 'active'
            : isOpened
              ? 'opened'
              : isLocked
                ? 'locked'
                : 'ready';

          return (
            <PastelGiftBox
              key={box.id}
              box={box}
              status={status}
              isOpening={openingBoxId === box.id}
              onClick={() => handleBoxClick(box)}
            />
          );
        })}
      </div>

      {/* Active Gift Box Content Area */}
      <div className="mt-8">
        {!activeBox ? (
          <div className="keepsake-card mx-auto flex max-w-3xl flex-col items-center gap-6 rounded-[2rem] p-6 sm:flex-row sm:p-8 animate-soft-reveal">
            <div className="w-36 shrink-0 sm:w-44">
              <SafeIllustration
                src={CHRISTMAS_ASSETS.tree}
                alt="ต้นคริสต์มาสสีพาสเทลตกแต่งด้วยลูกบอลสีชมพูและโบสีเขียวเซจ"
                fallbackKind="tree"
                className="aspect-[3/4] w-full rounded-2xl object-contain"
              />
            </div>
            <div className="flex flex-1 flex-col items-center text-center sm:items-start sm:text-left">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#4A3F3A]">
                ค่อย ๆ เปิดทีละกล่องได้เลยนะ
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-[#6E6059] leading-[1.8]">
                ไม่มีคำตอบไหนถูกหรือผิดเลยนะคั้บ ทุกข้ออีฟเลือกตามความรู้สึกจริง ๆ ได้หมด
                แล้วถ้าข้อไหนไม่อยากตอบก็กดข้ามได้ตลอดเลย
              </p>

              {nextBoxToOpen ? (
                <button
                  type="button"
                  onClick={() => handleBoxClick(nextBoxToOpen)}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#D47183] px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-[0_10px_22px_-10px_rgba(212,113,131,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#BE5B6E] active:scale-[0.98] cursor-pointer whitespace-nowrap"
                >
                  <span>เปิด{nextBoxToOpen.subtitle}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    playFinaleChime(muted);
                    onComplete();
                  }}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#6A8D70] px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-[0_10px_22px_-10px_rgba(106,141,112,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#57795D] active:scale-[0.98] cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>เปิดหน้าของขวัญสุดท้าย</span>
                </button>
              )}
            </div>
          </div>
        ) : activeBox.type === 'message' ? (
          /* Box 4: Animated Secret Message Envelope */
          <div className="keepsake-card mx-auto max-w-2xl rounded-[2rem] p-6 sm:p-10 animate-soft-reveal">
            <div className="flex items-center justify-between gap-4 border-b border-[#EFE6DC] pb-4">
              <div>
                <p className="text-xs font-medium text-[#8B7D76]">{activeBox.subtitle}</p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#4A3F3A] mt-0.5">
                  {activeBox.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBoxId(null)}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs sm:text-sm text-[#756760] hover:bg-[#FAF2E9] hover:text-[#4A3F3A] transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>กลับไปดูกล่อง</span>
              </button>
            </div>

            {!letterOpened ? (
              <div className="mt-8 flex flex-col items-center text-center">
                <button
                  type="button"
                  onClick={handleOpenLetter}
                  className="group relative w-full max-w-md overflow-hidden rounded-3xl border border-[#F2CFD6] bg-[#FFFBF5] shadow-[0_20px_48px_-24px_rgba(74,63,58,0.28)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_54px_-22px_rgba(212,113,131,0.42)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D47183] focus-visible:ring-offset-2"
                >
                  <SafeIllustration
                    src={CHRISTMAS_ASSETS.envelope}
                    alt="ซองจดหมายสีชมพูอ่อนประทับตราขี้ผึ้งรูปหัวใจ"
                    fallbackKind="envelope"
                    blendMultiply={false}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3F312D]/78 via-[#3F312D]/35 to-transparent p-6 pt-12">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-5 py-2.5 text-sm sm:text-base font-semibold text-[#4A3F3A] shadow-sm transition-transform duration-200 group-hover:scale-105">
                      <MailOpen className="w-4 h-4 text-[#D47183]" aria-hidden="true" />
                      แตะเพื่อเปิดจดหมาย 💌
                    </span>
                  </div>
                </button>
                <p className="mt-4 text-sm text-[#756760]">
                  มีข้อความเล็ก ๆ ที่เค้าอยากฝากไว้ให้อีฟอ่านนะ
                </p>
              </div>
            ) : (
              <div className="mt-7 animate-envelope-reveal">
                <div className="relative overflow-hidden rounded-[1.75rem] border border-[#F0D5DA] bg-gradient-to-b from-[#FFFDF9] to-[#FCF3F4] p-6 sm:p-9 shadow-[0_18px_40px_-28px_rgba(212,113,131,0.45)]">
                  <div className="mb-5 flex items-center justify-between text-xs text-[#8B7D76]">
                    <span className="font-display text-sm text-[#B85C6E]">ถึง อีฟ ♡</span>
                    <span>Christmas Letter</span>
                  </div>

                  <p className="whitespace-pre-line text-base sm:text-lg leading-[2] text-[#4A3F3A] font-normal">
                    {activeBox.letterBody}
                  </p>

                  <div className="mt-7 flex items-center justify-end gap-2 text-sm font-display text-[#8B7D76]">
                    <Heart className="w-4 h-4 text-[#D47183] fill-[#F3BAC4]" aria-hidden="true" />
                    <span>จากคนที่ตั้งใจทำของขวัญชิ้นนี้</span>
                  </div>
                </div>

                <div className="mt-7 flex flex-col-reverse items-center justify-between gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => setLetterOpened(false)}
                    className="text-sm text-[#756760] hover:text-[#4A3F3A] underline-offset-4 hover:underline cursor-pointer"
                  >
                    พับเก็บจดหมายดูอีกครั้ง
                  </button>

                  <button
                    type="button"
                    onClick={handleSubmitAnswer}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#D47183] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_10px_24px_-10px_rgba(212,113,131,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#BE5B6E] active:scale-[0.98] cursor-pointer whitespace-nowrap"
                  >
                    <span>ไปเปิดกล่องสุดท้ายกัน</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Boxes 1, 2, 3, 5: Cozy Interactive Question Cards */
          <div className="keepsake-card mx-auto max-w-2xl rounded-[2rem] p-6 sm:p-10 animate-soft-reveal">
            <div className="flex items-start justify-between gap-4 border-b border-[#EFE6DC] pb-4">
              <div>
                <p className="text-xs font-medium text-[#8B7D76]">{activeBox.subtitle}</p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#4A3F3A] mt-0.5">
                  {activeBox.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBoxId(null)}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs sm:text-sm text-[#756760] hover:bg-[#FAF2E9] hover:text-[#4A3F3A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>กลับไปดูกล่อง</span>
              </button>
            </div>

            <div className="mt-6 space-y-2">
              {activeBox.prompt && (
                <p className="text-sm sm:text-base text-[#8C6D6F] font-medium">
                  {activeBox.prompt}
                </p>
              )}
              <p className="font-display text-lg sm:text-2xl font-semibold text-[#4A3F3A] leading-[1.6]">
                {activeBox.question}
              </p>
            </div>

            {/* Options (Boxes 1, 3, 5) */}
            {activeBox.options && (
              <div className="mt-6 space-y-3" role="radiogroup" aria-label={activeBox.question}>
                {activeBox.options.map((option) => {
                  const isSelected = draftOption === option.label;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => {
                        playSoftSelectClick(muted);
                        setDraftOption(option.label);
                        setValidationHint('');
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-5 py-4 text-left text-sm sm:text-base transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D47183] focus-visible:ring-offset-2 ${
                        isSelected
                          ? 'border-[#D47183] bg-[#FCECEF] text-[#4A3F3A] font-semibold shadow-[0_8px_20px_-14px_rgba(212,113,131,0.5)]'
                          : 'border-[#EDE3D8] bg-[#FFFDFA] text-[#5B4F49] hover:border-[#E5BFC7] hover:bg-[#FFF7F8]'
                      }`}
                    >
                      <span className="leading-relaxed">{option.label}</span>
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isSelected
                            ? 'border-[#D47183] bg-[#D47183] text-white'
                            : 'border-[#D8CBBF] bg-white'
                        }`}
                        aria-hidden="true"
                      >
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Free text box (Box 2 always, or Boxes 1 & 5 when custom option selected) */}
            {(activeBox.type === 'text' || selectedOptionConfig?.allowsCustomText) && (
              <div className="mt-5 animate-soft-reveal">
                <label
                  htmlFor={`textarea-box-${activeBox.id}`}
                  className="mb-2 block text-xs sm:text-sm font-medium text-[#756760]"
                >
                  {activeBox.type === 'text' ? 'คำตอบของอีฟ' : 'พิมพ์ข้อความของอีฟได้เลยนะ'}
                </label>
                <textarea
                  id={`textarea-box-${activeBox.id}`}
                  rows={4}
                  maxLength={1200}
                  value={draftText}
                  onChange={(e) => {
                    setDraftText(e.target.value);
                    setValidationHint('');
                  }}
                  placeholder={
                    selectedOptionConfig?.customPlaceholder ?? activeBox.placeholder
                  }
                  className="w-full rounded-2xl border border-[#E5D7C9] bg-[#FFFDFA] px-4 py-3.5 text-sm sm:text-base text-[#4A3F3A] placeholder:text-[#ABA098] focus:border-[#D47183] focus:outline-none focus:ring-2 focus:ring-[#D47183]/20 transition-all leading-relaxed resize-none"
                />
                <div className="mt-1.5 flex justify-end text-xs text-[#988B84] tabular-nums">
                  {draftText.length} / 1200
                </div>
              </div>
            )}

            {validationHint && (
              <p
                role="alert"
                className="mt-4 rounded-xl bg-[#FCECEF] px-4 py-2.5 text-sm text-[#A54A5C]"
              >
                {validationHint}
              </p>
            )}

            {/* Action buttons: genuine Skip + Save/Continue */}
            <div className="mt-8 flex flex-col-reverse items-stretch justify-between gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={handleSkip}
                disabled={submittingFinale}
                className="inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-3 text-sm font-medium text-[#756760] hover:bg-[#F5ECE2] hover:text-[#4A3F3A] transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60"
              >
                <SkipForward className="w-4 h-4" aria-hidden="true" />
                <span>{activeBox.skipLabel ?? 'ข้ามคำถามนี้'}</span>
              </button>

              <button
                type="button"
                onClick={handleSubmitAnswer}
                disabled={submittingFinale}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D47183] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_10px_24px_-10px_rgba(212,113,131,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#BE5B6E] active:scale-[0.98] cursor-pointer whitespace-nowrap disabled:opacity-80"
              >
                <span>
                  {submittingFinale
                    ? 'กำลังเปิดของขวัญสุดท้าย...'
                    : activeBox.id === 5
                      ? 'ส่งคำตอบและเปิดของขวัญสุดท้าย ❤️'
                      : 'บันทึกคำตอบและไปต่อ'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
