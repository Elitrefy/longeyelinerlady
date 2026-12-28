// Sound effects, made on the spot with the browser's own synthesiser: no audio
// files to load. Every function is safe to call anywhere; without audio support
// it does nothing.

let context: AudioContext | null = null;

function audio(): AudioContext | null {
  if (typeof window === "undefined" || typeof AudioContext === "undefined") return null;
  try {
    context ??= new AudioContext();
    if (context.state === "suspended") void context.resume();
    return context;
  } catch {
    return null;
  }
}

/** Call from a tap or key press so later sounds are allowed to play. */
export function unlockSounds(): void {
  audio();
}

function tone(
  ac: AudioContext,
  frequency: number,
  at: number,
  length: number,
  type: OscillatorType = "sine",
  volume = 0.16,
  slideTo?: number,
): void {
  const start = ac.currentTime + at;
  const oscillator = ac.createOscillator();
  const gain = ac.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  if (slideTo) oscillator.frequency.exponentialRampToValueAtTime(slideTo, start + length);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  oscillator.connect(gain).connect(ac.destination);
  oscillator.start(start);
  oscillator.stop(start + length + 0.02);
}

function hiss(ac: AudioContext, at: number, length: number, volume: number, cutoff: number): void {
  const start = ac.currentTime + at;
  const buffer = ac.createBuffer(1, Math.ceil(ac.sampleRate * length), ac.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  const source = ac.createBufferSource();
  source.buffer = buffer;
  const filter = ac.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(cutoff, start);
  filter.frequency.exponentialRampToValueAtTime(200, start + length);
  const gain = ac.createGain();
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  source.connect(filter).connect(gain).connect(ac.destination);
  source.start(start);
}

/** A sad little "nope". */
export function playWrong(): void {
  const ac = audio();
  if (!ac) return;
  tone(ac, 220, 0, 0.16, "sawtooth", 0.1);
  tone(ac, 156, 0.16, 0.3, "sawtooth", 0.1);
}

/** A bright rising "yippee". */
export function playCorrect(): void {
  const ac = audio();
  if (!ac) return;
  [523.25, 659.25, 783.99, 1046.5].forEach((note, i) => tone(ac, note, i * 0.09, 0.3, "triangle"));
  tone(ac, 1318.5, 0.36, 0.5, "sine", 0.12);
}

/** The candle going out, then the opening of "Happy Birthday". */
export function playCandleOut(): void {
  const ac = audio();
  if (!ac) return;
  hiss(ac, 0, 0.5, 0.25, 3000);
  const tune: [number, number][] = [
    [392, 0.22],
    [392, 0.22],
    [440, 0.44],
    [392, 0.44],
    [523.25, 0.44],
    [493.88, 0.88],
  ];
  let at = 0.6;
  for (const [note, length] of tune) {
    tone(ac, note, at, length * 0.95, "triangle");
    at += length;
  }
}

/** A little balloon pop, followed by a warm chime. */
export function playBalloonPop(): void {
  const ac = audio();
  if (!ac) return;
  hiss(ac, 0, 0.14, 0.3, 6000);
  tone(ac, 160, 0, 0.1, "sine", 0.18, 50);
  [523.25, 659.25, 783.99].forEach((note, i) => tone(ac, note, 0.2 + i * 0.12, 0.5, "sine", 0.1));
}

/** A drumroll for the suspense before the last question. */
export function playDrumroll(): void {
  const ac = audio();
  if (!ac) return;
  for (let i = 0; i < 22; i++) hiss(ac, i * 0.055, 0.05, 0.05 + i * 0.006, 1800);
  hiss(ac, 1.25, 0.6, 0.3, 6000);
}

/** A cartoon whoosh and boing for changing presentation slides. */
export function playSlideWhoosh(variant = 0): void {
  const ac = audio();
  if (!ac) return;
  const rising = variant % 2 === 0;
  hiss(ac, 0, 0.24, 0.08, 5000);
  tone(ac, rising ? 180 : 620, 0, 0.3, "sine", 0.09, rising ? 620 : 180);
  tone(ac, 420 + variant * 70, 0.2, 0.18, "triangle", 0.06, rising ? 880 : 240);
}

/** A soft click for moving on. */
export function playTap(): void {
  const ac = audio();
  if (!ac) return;
  tone(ac, 880, 0, 0.08, "sine", 0.08);
}

/** The big finish on the last page. */
export function playFinale(): void {
  const ac = audio();
  if (!ac) return;
  const fanfare: [number, number, number][] = [
    [523.25, 0, 0.18],
    [523.25, 0.18, 0.18],
    [523.25, 0.36, 0.18],
    [659.25, 0.54, 0.3],
    [587.33, 0.84, 0.18],
    [783.99, 1.02, 0.9],
  ];
  for (const [note, at, length] of fanfare) tone(ac, note, at, length, "triangle");
  tone(ac, 392, 1.02, 0.9, "sine", 0.1);
  tone(ac, 1046.5, 1.02, 0.9, "sine", 0.08);
}
