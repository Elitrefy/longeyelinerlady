import { useState } from "react";

import { Button } from "@/components/ui/button";

// Positions stay in the upper part of the arena, clear of the affirmative button.
const POSITIONS = [
  { left: "66%", top: "24px" },
  { left: "24%", top: "92px" },
  { left: "72%", top: "126px" },
  { left: "30%", top: "24px" },
] as const;

export function HearMeOut({ onContinue }: { onContinue: () => void }) {
  const [dodges, setDodges] = useState(0);
  const position = dodges === 0 ? { left: "50%", top: "70px" } : POSITIONS[(dodges - 1) % POSITIONS.length];

  function dodge() {
    setDodges((value) => value + 1);
  }

  return (
    <section className="rise w-full max-w-xl text-center">
      <p className="text-xs font-semibold tracking-[0.3em] text-primary uppercase">Just a little attention, please</p>
      <h1 className="mt-5 text-5xl font-bold leading-tight text-foreground sm:text-7xl">HEAR ME OUT!</h1>
      <p lang="hi-Latn" className="mt-4 font-display text-4xl text-primary sm:text-5xl">Meri baat suno!</p>
      <div className="mx-auto mt-8 flex max-w-md flex-wrap justify-center gap-3 text-sm text-muted-foreground">
        <span lang="es" className="rounded-full border border-border bg-card/70 px-4 py-2">¡Escúchame!</span>
        <span lang="fr" className="rounded-full border border-border bg-card/70 px-4 py-2">Écoute-moi !</span>
        <span lang="it" className="rounded-full border border-border bg-card/70 px-4 py-2">Ascoltami!</span>
        <span lang="de" className="rounded-full border border-border bg-card/70 px-4 py-2">Hör mir zu!</span>
        <span lang="ja" className="rounded-full border border-border bg-card/70 px-4 py-2">話を聞いて！</span>
      </div>
      <div className="relative mx-auto mt-4 h-72 w-full max-w-sm">
        <Button
          type="button"
          variant="outline"
          onPointerEnter={dodge}
          onPointerDown={(event) => { event.preventDefault(); dodge(); }}
          onFocus={dodge}
          onClick={dodge}
          style={position}
          className="absolute h-12 -translate-x-1/2 touch-none rounded-full bg-card px-5 text-muted-foreground"
        >
          No I wont
        </Button>
        <Button type="button" onClick={onContinue} className="absolute bottom-5 left-1/2 h-14 -translate-x-1/2 rounded-full px-10 text-base shadow-soft">
          Ok I will
        </Button>
      </div>
      <p role="status" className="min-h-6 text-xs text-muted-foreground">
        {dodges > 0 ? "That button seems to have other plans…" : "I promise it'll be worth listening."}
      </p>
    </section>
  );
}