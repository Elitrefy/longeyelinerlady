import { useState } from "react";

import { Button } from "@/components/ui/button";

const INITIAL_POSITION = { left: "28%", top: "0px" } as const;

// After the first approach, No stays below the two initial buttons and away from Yes.
const POSITIONS = [
  { left: "24%", top: "88px" },
  { left: "72%", top: "132px" },
  { left: "30%", top: "164px" },
  { left: "70%", top: "82px" },
] as const;

const PHRASES = [
  { lang: "es", text: "¡Escúchame!" },
  { lang: "fr", text: "Écoute-moi !" },
  { lang: "it", text: "Ascoltami!" },
  { lang: "de", text: "Hör mir zu!" },
  { lang: "ja", text: "話を聞いて！" },
] as const;

export function HearMeOut({ onContinue }: { onContinue: () => void }) {
  const [dodges, setDodges] = useState(0);
  const position = dodges === 0 ? INITIAL_POSITION : POSITIONS[(dodges - 1) % POSITIONS.length] ?? INITIAL_POSITION;

  function dodge() {
    setDodges((value) => value + 1);
  }

  return (
    <section className="rise w-full max-w-3xl text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Just a little attention, please</p>
      <h1 className="mt-5 text-5xl font-bold leading-tight text-foreground sm:text-7xl">HEAR ME OUT!</h1>
      <p lang="hi-Latn" className="mt-4 font-display text-4xl text-primary sm:text-5xl">Meri baat suno!</p>
      <div className="mx-auto mt-8 grid w-full auto-rows-fr grid-cols-2 gap-3 sm:grid-cols-3">
        {PHRASES.map((phrase) => (
          <span
            key={phrase.lang}
            lang={phrase.lang}
            className="flex min-h-12 items-center justify-center rounded-2xl border border-border bg-card/70 px-3 py-3 text-sm text-muted-foreground"
          >
            {phrase.text}
          </span>
        ))}
      </div>
      <div className="relative mx-auto mt-8 h-64 w-full max-w-sm">
        <Button
          type="button"
          variant="outline"
          onPointerEnter={dodge}
          onPointerDown={(event) => { event.preventDefault(); dodge(); }}
          onFocus={dodge}
          onClick={dodge}
          style={position}
          className="absolute h-12 -translate-x-1/2 touch-none rounded-full bg-card px-5 text-sm text-muted-foreground transition-[left,top] duration-150"
        >
          No I wont
        </Button>
        <Button
          type="button"
          onClick={onContinue}
          className="absolute left-[72%] top-0 h-12 -translate-x-1/2 rounded-full px-5 text-sm shadow-soft"
        >
          Ok I will
        </Button>
      </div>
      <p role="status" className="min-h-6 text-xs text-muted-foreground">
        {dodges > 0 ? "That button seems to have other plans…" : "I promise it'll be worth listening."}
      </p>
    </section>
  );
}
