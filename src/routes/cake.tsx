import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Mic } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import wetCat from "@/assets/wet-cat.png.asset.json";
import { Cake } from "@/components/Cake";
import { Petals } from "@/components/Petals";
import { candleBlownOut, HOLD_MS, holdProgress, isBlowing, isUnlocked } from "@/lib/birthday";
import { playCandleOut, playTap, playWrong, unlockSounds } from "@/lib/sounds";

export const Route = createFileRoute("/cake")({
  head: () => ({
    meta: [
      { title: "Make a wish" },
      { name: "description", content: "One cake, one candle, one wish." },
      { property: "og:title", content: "Make a wish" },
      { property: "og:description", content: "One cake, one candle, one wish." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CakePage,
});

const CONFETTI = Array.from({ length: 36 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  delay: `${(i % 9) * 0.18}s`,
  duration: `${3.2 + (i % 5) * 0.5}s`,
  tone: i % 3,
}));
const TONES = ["bg-primary", "bg-frosting", "bg-flame"] as const;

type MicInput = {
  context: AudioContext;
  analyser: AnalyserNode;
  stream: MediaStream;
  samples: Float32Array<ArrayBuffer>;
};

function readLevel(mic: MicInput): number {
  mic.analyser.getFloatTimeDomainData(mic.samples);
  let sum = 0;
  for (const sample of mic.samples) sum += sample * sample;
  return Math.sqrt(sum / mic.samples.length);
}

// Listens for half a second and returns the room's typical loudness.
function measureRoom(mic: MicInput): Promise<number> {
  return new Promise((resolve) => {
    const levels: number[] = [];
    const began = performance.now();
    const sample = () => {
      levels.push(readLevel(mic));
      if (performance.now() - began < 500) {
        requestAnimationFrame(sample);
        return;
      }
      levels.sort((a, b) => a - b);
      resolve(levels[Math.floor(levels.length / 2)] ?? 0);
    };
    requestAnimationFrame(sample);
  });
}

function CakePage() {
  const navigate = useNavigate();
  const [allowed, setAllowed] = useState(false);
  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const [hearing, setHearing] = useState(false);
  const [blown, setBlown] = useState(false);
  const [micState, setMicState] = useState<"off" | "on" | "blocked">("off");
  const [missed, setMissed] = useState(false);
  const micRef = useRef<MicInput | null>(null);
  const startRef = useRef(0);
  const lastRef = useRef(0);
  const blowMsRef = useRef(0);
  const frameRef = useRef(0);
  const roomRef = useRef(0);

  // Fetch the cat early so it is ready the moment the candle goes out.
  useEffect(() => {
    new Image().src = wetCat.url;
  }, []);

  useEffect(() => {
    if (isUnlocked()) setAllowed(true);
    else void navigate({ to: "/", replace: true });
  }, [navigate]);

  const closeMic = useCallback(() => {
    const mic = micRef.current;
    if (!mic) return;
    mic.stream.getTracks().forEach((track) => track.stop());
    void mic.context.close();
    micRef.current = null;
  }, []);

  const turnOnMic = useCallback(async () => {
    unlockSounds();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        // Noise suppression would filter out the very sound of blowing.
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      });
      const context = new AudioContext();
      const analyser = context.createAnalyser();
      analyser.fftSize = 1024;
      context.createMediaStreamSource(stream).connect(analyser);
      const mic = { context, analyser, stream, samples: new Float32Array(analyser.fftSize) };
      micRef.current = mic;
      roomRef.current = await measureRoom(mic);
      setMicState("on");
    } catch {
      setMicState("blocked");
    }
  }, []);

  const stop = useCallback(() => {
    cancelAnimationFrame(frameRef.current);
    setHolding(false);
    setHearing(false);
    setProgress(0);
  }, []);

  const start = useCallback(() => {
    if (blown || !micRef.current) return;
    unlockSounds();
    cancelAnimationFrame(frameRef.current);
    startRef.current = performance.now();
    lastRef.current = startRef.current;
    blowMsRef.current = 0;
    setMissed(false);
    setHolding(true);
    const tick = () => {
      const mic = micRef.current;
      if (!mic) return;
      const now = performance.now();
      const heard = isBlowing(readLevel(mic), roomRef.current);
      if (heard) blowMsRef.current += now - lastRef.current;
      lastRef.current = now;
      setHearing(heard);

      const held = now - startRef.current;
      setProgress(holdProgress(held));
      if (held >= HOLD_MS) {
        setHolding(false);
        setHearing(false);
        if (candleBlownOut(held, blowMsRef.current)) {
          setBlown(true);
          closeMic();
          playCandleOut();
        } else {
          setProgress(0);
          setMissed(true);
          playWrong();
        }
        return;
      }
      frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
  }, [blown, closeMic]);

  useEffect(
    () => () => {
      cancelAnimationFrame(frameRef.current);
      closeMic();
    },
    [closeMic],
  );

  if (!allowed) return <main className="page-bg min-h-screen" />;

  const secondsLeft = Math.ceil((HOLD_MS * (1 - progress)) / 1000);

  return (
    <main className="page-bg relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 py-14 text-center">
      <Petals />

      {blown && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
          {CONFETTI.map((c, i) => (
            <span
              key={i}
              className={`confetti absolute -top-4 h-3 w-2 rounded-xs ${TONES[c.tone] ?? "bg-primary"}`}
              style={{ left: c.left, animationDelay: c.delay, animationDuration: c.duration }}
            />
          ))}
        </div>
      )}

      <div className="relative flex w-full max-w-xl flex-col items-center">
        <div className="min-h-36" aria-live="polite">
          {blown ? (
            <div className="rise flex flex-col items-center">
              <figure className="mb-8 flex items-end justify-center gap-3">
                <img
                  src={wetCat.url}
                  alt="A soaking wet cat staring at you"
                  width={265}
                  height={267}
                  className="size-28 shrink-0 rounded-3xl border border-border object-cover shadow-soft sm:size-32"
                />
                <figcaption className="max-w-56 rounded-3xl rounded-bl-md border border-border bg-card px-4 py-3 text-left text-sm font-semibold text-foreground shadow-soft">
                  You could've gone easy on the flying spit there, but still…
                </figcaption>
              </figure>
              <p className="text-sm font-semibold tracking-[0.3em] text-primary uppercase">
                Congratulations, you did it
              </p>
              <h1 className="mt-3 font-display text-6xl leading-none text-foreground sm:text-8xl">
                Happy Birthday!
              </h1>
            </div>
          ) : (
            <div>
              <p className="text-sm font-semibold tracking-[0.3em] text-primary uppercase">
                Make a wish
              </p>
              <h1 className="mt-3 font-display text-5xl leading-tight text-foreground sm:text-6xl">
                One candle, just for you
              </h1>
            </div>
          )}
        </div>

        <div className="mt-2 flex w-full justify-center">
          <Cake lit={!blown} blowing={hearing} />
        </div>

        {blown ? (
          <div className="rise mt-8 flex flex-col items-center">
            <p className="max-w-sm text-base text-muted-foreground">
              May every wish you just made find its way to you.
            </p>
            <Link
              to="/surprise"
              onClick={playTap}
              className="mt-6 inline-flex h-13 items-center justify-center rounded-full bg-primary px-9 text-base font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-[1.03]"
            >
              Continue
            </Link>
          </div>
        ) : (
          <div className="mt-8 flex flex-col items-center">
            <p className="max-w-sm text-base text-muted-foreground">
              Hold this button for 5 seconds and blow air to blow out the candle.
            </p>
            {micState === "on" ? (
              <>
                <button
                  type="button"
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    start();
                  }}
                  onPointerUp={stop}
                  onPointerCancel={stop}
                  onKeyDown={(e) => {
                    if ((e.key === " " || e.key === "Enter") && !e.repeat) {
                      e.preventDefault();
                      start();
                    }
                  }}
                  onKeyUp={(e) => {
                    if (e.key === " " || e.key === "Enter") stop();
                  }}
                  onBlur={stop}
                  onContextMenu={(e) => e.preventDefault()}
                  className="relative mt-6 h-16 w-full max-w-xs touch-none overflow-hidden rounded-full border border-primary/30 bg-card text-base font-semibold text-foreground shadow-soft outline-hidden transition-transform select-none focus-visible:ring-3 focus-visible:ring-ring active:scale-[0.98]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 bg-primary/35"
                    style={{ width: `${progress * 100}%` }}
                  />
                  <span className="relative">
                    {holding ? `Keep blowing… ${secondsLeft}` : "Hold & blow"}
                  </span>
                </button>
                <p role="status" className="mt-4 min-h-5 text-sm font-medium text-destructive">
                  {missed
                    ? "I couldn't hear you blowing. Hold again and blow towards the screen."
                    : ""}
                </p>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => void turnOnMic()}
                  className="mt-6 inline-flex h-16 w-full max-w-xs items-center justify-center gap-2 rounded-full bg-primary text-base font-semibold text-primary-foreground shadow-soft outline-hidden transition-transform hover:scale-[1.02] focus-visible:ring-3 focus-visible:ring-ring"
                >
                  <Mic className="size-5" aria-hidden="true" />
                  Turn on microphone
                </button>
                <p role="status" className="mt-4 min-h-5 max-w-xs text-sm text-muted-foreground">
                  {micState === "blocked"
                    ? "The microphone is blocked. Allow it for this site, then tap again."
                    : "So I can hear you blow."}
                </p>
              </>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
