let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playBellTone(ctx: AudioContext, freq: number, startOffset: number, duration: number, volume = 0.08) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, ctx.currentTime + startOffset);

  gain.gain.setValueAtTime(0.0001, ctx.currentTime + startOffset);
  gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + startOffset + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + startOffset + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime + startOffset);
  osc.stop(ctx.currentTime + startOffset + duration + 0.05);
}

export function playOpenBoxChime(muted: boolean) {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  // Gentle music-box triad (C5 - E5 - G5 - B5)
  playBellTone(ctx, 523.25, 0, 0.55, 0.055);
  playBellTone(ctx, 659.25, 0.09, 0.55, 0.05);
  playBellTone(ctx, 783.99, 0.18, 0.65, 0.05);
}

export function playSoftSelectClick(muted: boolean) {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  playBellTone(ctx, 698.46, 0, 0.18, 0.03);
}

export function playEnvelopeChime(muted: boolean) {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  playBellTone(ctx, 440, 0, 0.7, 0.045);
  playBellTone(ctx, 554.37, 0.14, 0.7, 0.045);
  playBellTone(ctx, 659.25, 0.28, 0.9, 0.05);
  playBellTone(ctx, 880, 0.42, 1.0, 0.04);
}

export function playFinaleChime(muted: boolean) {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  // Warm Christmas celesta arpeggio
  const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
  notes.forEach((n, idx) => {
    playBellTone(ctx, n, idx * 0.11, 1.15, 0.048);
  });
}
