import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Mic } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { BalloonReveal, HeartBalloon } from "@/components/HeartBalloon";
import { Petals } from "@/components/Petals";
import { candleBlownOut, HOLD_MS, holdProgress, isBlowing, isUnlocked } from "@/lib/birthday";
import { playBalloonPop, playWrong, unlockSounds } from "@/lib/sounds";

export const Route = createFileRoute("/cake")({
  head: () => ({
    meta: [
      { title: "A little secret" },
      { name: "description", content: "A heart balloon with a little secret inside." },
      { property: "og:title", content: "A little secret" },
      { property: "og:description", content: "A heart balloon with a little secret inside." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CakePage,
});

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
          playBalloonPop();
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

  const continueToNext = useCallback(() => {
    void navigate({ to: "/surprise" });
  }, [navigate]);

  if (!allowed) return <main className="page-bg min-h-screen" />;

  const secondsLeft = Math.ceil((HOLD_MS * (1 - progress)) / 1000);

  return (
    <main className="page-bg relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 py-14 text-center">
      <Petals />
      <div className="relative flex w-full max-w-xl flex-col items-center">
        {blown ? (
          <BalloonReveal onContinue={continueToNext} />
        ) : (
          <>
            <p className="text-xs font-semibold tracking-[0.3em] text-primary uppercase">
              A little secret
            </p>
            <h1 className="mt-3 font-display text-5xl leading-tight text-foreground sm:text-6xl">
              Something from the heart
            </h1>
            <div className="mt-8 flex w-full justify-center">
              <HeartBalloon progress={progress} blowing={hearing} />
            </div>
            <div className="flex flex-col items-center">
              <p className="max-w-sm text-base text-muted-foreground">
                Hold this button for 5 seconds and blow air to burst the balloon.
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
          </>
        )}
      </div>
    </main>
  );
}
