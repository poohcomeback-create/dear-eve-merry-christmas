import React, { useState } from 'react';
import { Gift, Heart, Mail, Trees } from 'lucide-react';

interface SafeIllustrationProps {
  src: string;
  alt: string;
  className?: string;
  fallbackKind?: 'gift' | 'tree' | 'envelope' | 'finale';
  blendMultiply?: boolean;
}

export const SafeIllustration: React.FC<SafeIllustrationProps> = ({
  src,
  alt,
  className = '',
  fallbackKind = 'gift',
  blendMultiply = true,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-[#FCECEF] via-[#FFFBF5] to-[#EBF2EA] border border-[#EDE3D8] p-8 text-[#756760] ${className}`}
        role="img"
        aria-label={alt}
      >
        {fallbackKind === 'tree' && <Trees className="w-12 h-12 text-[#6A8D70]" />}
        {fallbackKind === 'envelope' && <Mail className="w-12 h-12 text-[#D47183]" />}
        {fallbackKind === 'finale' && <Heart className="w-12 h-12 text-[#D47183]" />}
        {fallbackKind === 'gift' && <Gift className="w-12 h-12 text-[#D47183]" />}
        <span className="mt-3 text-sm font-display text-[#756760] text-center">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${blendMultiply ? 'watercolor-blend' : ''} select-none ${className}`}
    />
  );
};
