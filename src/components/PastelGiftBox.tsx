import React from 'react';
import { Check, Lock } from 'lucide-react';
import { GiftBoxConfig } from '../types';

interface PastelGiftBoxProps {
  box: GiftBoxConfig;
  status: 'locked' | 'ready' | 'opened' | 'active';
  isOpening?: boolean;
  onClick: () => void;
}

export const PastelGiftBox: React.FC<PastelGiftBoxProps> = ({
  box,
  status,
  isOpening = false,
  onClick,
}) => {
  const isLocked = status === 'locked';
  const isOpened = status === 'opened';
  const isActive = status === 'active';
  const isReady = status === 'ready';

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isLocked}
      aria-label={`${box.subtitle}: ${box.title} (${
        isLocked ? 'ยังไม่ได้เปิด' : isOpened ? 'เปิดแล้ว' : 'พร้อมเปิด'
      })`}
      className={`group relative flex flex-col items-center justify-between rounded-2xl p-4 sm:p-5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D47183] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBF5] min-h-[146px] sm:min-h-[162px] ${
        isLocked
          ? 'bg-white/55 border border-[#EDE3D8]/80 opacity-65 cursor-not-allowed'
          : isActive
            ? 'bg-white border-2 border-[#D47183] shadow-[0_14px_32px_-16px_rgba(212,113,131,0.45)] -translate-y-1 cursor-pointer'
            : isOpened
              ? 'bg-white/95 border border-[#C9DCC6] hover:-translate-y-1 hover:shadow-[0_12px_28px_-18px_rgba(106,141,112,0.45)] cursor-pointer'
              : 'bg-white border border-[#F2CFD6] hover:-translate-y-1.5 hover:shadow-[0_14px_30px_-16px_rgba(212,113,131,0.38)] cursor-pointer'
      }`}
    >
      {/* Top corner state indicator (accessible icon + subtle label) */}
      <div className="flex w-full items-center justify-between text-xs text-[#756760] mb-1">
        <span className="font-medium tabular-nums">{box.subtitle}</span>
        {isOpened && (
          <span className="inline-flex items-center gap-1 text-[#527458] font-medium">
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
            เปิดแล้ว
          </span>
        )}
        {isLocked && (
          <Lock className="w-3.5 h-3.5 text-[#A59891]" aria-hidden="true" />
        )}
        {isReady && (
          <span className="text-[#C15D70] font-medium">แตะเปิด</span>
        )}
      </div>

      {/* Illustrated SVG Pastel Gift Box */}
      <div
        className={`relative w-16 h-16 sm:w-20 sm:h-20 my-1 flex items-center justify-center transition-transform duration-200 ${
          !isLocked && !isOpening ? 'group-hover:scale-105' : ''
        } ${isOpening ? 'animate-gift-wobble' : ''}`}
      >
        <svg viewBox="0 0 120 112" className="w-full h-full overflow-visible">
          {/* Soft floor shadow */}
          <ellipse cx="60" cy="100" rx="40" ry="7" fill="rgba(74,63,58,0.08)" />

          {/* Box Body */}
          <rect
            x="22"
            y="46"
            width="76"
            height="52"
            rx="8"
            fill={box.boxColor}
            stroke="#DFCFC0"
            strokeWidth="2"
          />
          {/* Vertical ribbon on body */}
          <rect
            x="53"
            y="46"
            width="14"
            height="52"
            fill={box.ribbonColor}
            opacity="0.9"
          />
          {/* Subtle inner glow when opened */}
          {(isOpened || isOpening) && (
            <ellipse
              cx="60"
              cy="47"
              rx="32"
              ry="7"
              fill="#FFE9A8"
              opacity="0.85"
            />
          )}

          {/* Animated Lid + Bow */}
          <g
            className={isOpening ? 'animate-lid-pop' : 'transition-transform duration-300'}
            style={{
              transformOrigin: '24px 46px',
              transform: isOpened && !isOpening ? 'translate(-8px, -16px) rotate(-18deg)' : undefined,
            }}
          >
            {/* Lid */}
            <rect
              x="16"
              y="32"
              width="88"
              height="18"
              rx="6"
              fill={box.lidColor}
              stroke="#DFCFC0"
              strokeWidth="2"
            />
            {/* Lid vertical ribbon */}
            <rect
              x="53"
              y="32"
              width="14"
              height="18"
              fill={box.ribbonColor}
            />
            {/* Bow left loop */}
            <path
              d="M60 32 C46 10, 26 14, 34 28 C38 34, 52 33, 60 32 Z"
              fill={box.ribbonColor}
              opacity="0.94"
            />
            {/* Bow right loop */}
            <path
              d="M60 32 C74 10, 94 14, 86 28 C82 34, 68 33, 60 32 Z"
              fill={box.ribbonColor}
              opacity="0.94"
            />
            {/* Bow center knot */}
            <circle cx="60" cy="30" r="6.5" fill={box.ribbonColor} />
            <circle cx="60" cy="29.5" r="3" fill="#FFFBF5" opacity="0.45" />
          </g>
        </svg>
      </div>

      {/* Box Title */}
      <span className="font-display text-xs sm:text-sm font-semibold text-[#4A3F3A] text-center leading-snug line-clamp-1">
        {box.title}
      </span>
    </button>
  );
};
