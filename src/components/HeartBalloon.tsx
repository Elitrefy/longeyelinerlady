import { useEffect, useState } from "react";

export function HeartBalloon({ progress, blowing }: { progress: number; blowing: boolean }) {
  return (
    <svg
      viewBox="0 0 360 440"
      role="img"
      aria-label="Heart-shaped pink balloon"
      className="h-auto w-full max-w-xs overflow-visible"
    >
      <defs>
        <radialGradient id="balloon-shine" cx="32%" cy="24%" r="80%">
          <stop offset="0%" stopColor="var(--frosting)" />
          <stop offset="65%" stopColor="var(--primary)" />
          <stop offset="100%" stopColor="var(--foreground)" />
        </radialGradient>
      </defs>
      <path
        d="M180 281 C150 327 214 355 176 424"
        fill="none"
        stroke="var(--primary)"
        strokeWidth="2"
        opacity="0.5"
      />
      <g
        className={blowing ? "heart-balloon heart-balloon-blowing" : "heart-balloon"}
        style={{ scale: 1 + progress * 0.12 }}
      >
        <path
          d="M180 276 C158 253 40 185 40 105 C40 26 137 12 180 83 C223 12 320 26 320 105 C320 185 202 253 180 276Z"
          fill="url(#balloon-shine)"
          stroke="var(--primary)"
          strokeWidth="2"
        />
        <path d="M180 275 L171 292 Q180 288 189 292 Z" fill="var(--primary)" />
        <path
          d="M76 118 C70 78 104 54 135 67"
          fill="none"
          stroke="var(--card)"
          strokeWidth="12"
          strokeLinecap="round"
          opacity="0.55"
        />
        <ellipse cx="73" cy="145" rx="5" ry="9" fill="var(--card)" opacity="0.4" />
      </g>
    </svg>
  );
}

export function BalloonReveal({ onContinue }: { onContinue: () => void }) {
  const [playing, setPlaying] = useState(false);
  const [remaining, setRemaining] = useState(15);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    if (remaining === 0) {
      onContinue();
      return;
    }
    const timer = window.setTimeout(() => setRemaining((seconds) => seconds - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [playing, remaining, onContinue]);

  return (
    <div className="rise flex flex-col items-center py-16" aria-live="polite">
      <div aria-hidden="true" className="balloon-burst absolute inset-0 pointer-events-none">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className="balloon-fragment" style={{ rotate: `${i * 30}deg` }} />
        ))}
      </div>
      <h1 className="font-display text-9xl leading-tight text-foreground sm:text-[10rem]">Hi</h1>
      <p lang="hi" className="mt-2 text-xs font-medium tracking-wide text-primary">
        आई लाइक यू
      </p>
      <p className="mt-14 text-xs text-muted-foreground">
        {playing ? `Next page in ${remaining} seconds…` : "Take your time."}
      </p>
      <button
        type="button"
        onClick={() => setPlaying((value) => !value)}
        className="mt-3 rounded-full px-4 py-2 text-xs text-muted-foreground underline underline-offset-4 focus-visible:ring-3 focus-visible:ring-ring"
      >
        {playing ? "Pause countdown" : "Resume countdown"}
      </button>
    </div>
  );
}
