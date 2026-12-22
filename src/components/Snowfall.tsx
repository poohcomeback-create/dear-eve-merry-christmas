import React, { useMemo } from 'react';

interface Flake {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  kind: 'snow' | 'star';
}

export const Snowfall: React.FC = () => {
  const flakes = useMemo<Flake[]>(() => {
    const items: Flake[] = [];
    const total = 26;
    for (let i = 0; i < total; i++) {
      // Deterministic spread so flakes look organic without random jumps
      const leftPct = ((i * 37.3 + 7) % 96) + 2;
      const size = i % 5 === 0 ? 10 : (i % 3 === 0 ? 7 : 5);
      const durationSec = 11 + ((i * 3.7) % 10);
      const delaySec = -((i * 1.9) % 14);
      const driftPx = ((i % 2 === 0 ? 1 : -1) * (14 + ((i * 7) % 24)));
      items.push({
        id: i,
        left: `${leftPct.toFixed(1)}%`,
        size,
        duration: `${durationSec.toFixed(1)}s`,
        delay: `${delaySec.toFixed(1)}s`,
        drift: `${driftPx}px`,
        kind: i % 6 === 0 ? 'star' : 'snow',
      });
    }
    return items;
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="animate-snowfall absolute top-0 block"
          style={
            {
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              '--snow-duration': flake.duration,
              '--snow-delay': flake.delay,
              '--drift-x': flake.drift,
            } as React.CSSProperties
          }
        >
          {flake.kind === 'star' ? (
            <svg viewBox="0 0 24 24" fill="#DFC384" className="w-full h-full opacity-80">
              <path d="M12 2l2.1 6.9L21 11l-6.9 2.1L12 20l-2.1-6.9L3 11l6.9-2.1L12 2z" />
            </svg>
          ) : (
            <span
              className="block w-full h-full rounded-full"
              style={{
                background: 'rgba(255, 255, 255, 0.92)',
                boxShadow: '0 0 6px rgba(212, 113, 131, 0.16)',
              }}
            />
          )}
        </span>
      ))}
    </div>
  );
};
