import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Petals } from "@/components/Petals";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { isCorrectName, unlock } from "@/lib/birthday";
import { playCorrect, playWrong } from "@/lib/sounds";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "A little something for you" },
      { name: "description", content: "A birthday surprise, made just for one person." },
      { property: "og:title", content: "A little something for you" },
      { property: "og:description", content: "A birthday surprise, made just for one person." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [attempts, setAttempts] = useState(0);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isCorrectName(name)) {
      unlock();
      playCorrect();
      void navigate({ to: "/cake" });
      return;
    }
    playWrong();
    setAttempts((n) => n + 1);
  }

  const wrong = attempts > 0;

  return (
    <main className="page-bg relative flex min-h-screen items-center justify-center px-5 py-16">
      <Petals />
      <div
        key={attempts}
        className={`relative w-full max-w-md rounded-4xl border border-border bg-card/80 px-7 py-12 text-center shadow-soft backdrop-blur-md sm:px-10 ${wrong ? "shake" : "rise"}`}
      >
        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-secondary">
          <Heart className="size-6 fill-primary text-primary" aria-hidden="true" />
        </div>
        <h1 className="mt-6 font-display text-5xl leading-tight text-foreground sm:text-6xl">
          This one is just for you
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Only one person can open it. Prove it's you.
        </p>

        <form onSubmit={onSubmit} className="mt-9 text-left" noValidate>
          <label htmlFor="name" className="block text-center text-sm font-semibold text-foreground">
            The name I normally call you by
          </label>
          <Input
            id="name"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            autoFocus
            aria-invalid={wrong}
            aria-describedby={wrong ? "name-error" : undefined}
            placeholder="Type it here…"
            className="mt-3 h-13 rounded-full border-border bg-background px-6 text-center text-base"
          />
          <p
            id="name-error"
            role="alert"
            className="mt-3 min-h-5 text-center text-sm font-medium text-destructive"
          >
            {wrong ? "Hmm, that's not it. Try again." : ""}
          </p>
          <Button
            type="submit"
            size="lg"
            className="mt-3 h-13 w-full rounded-full text-base shadow-soft"
          >
            Let me in
          </Button>
        </form>
      </div>
    </main>
  );
}
