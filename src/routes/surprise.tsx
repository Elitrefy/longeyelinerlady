import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { RotateCcw } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import yippeeCat from "@/assets/yippee-cat.png.asset.json";
import { Petals } from "@/components/Petals";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { isUnlocked } from "@/lib/birthday";
import { checkAnswer, FAREWELL, QUESTIONS } from "@/lib/quiz";
import { playCorrect, playDrumroll, playFinale, playTap, playWrong } from "@/lib/sounds";

export const Route = createFileRoute("/surprise")({
  head: () => ({
    meta: [
      { title: "A little quiz" },
      { name: "description", content: "Five questions stand between you and your gifts." },
      { property: "og:title", content: "A little quiz" },
      {
        property: "og:description",
        content: "Five questions stand between you and your gifts.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: SurprisePage,
});

type Phase = "buildup" | "ask" | "won" | "end";

const EYEBROW = "text-sm font-semibold tracking-[0.3em] text-primary uppercase";
const BIG_BUTTON = "mt-8 h-13 w-full rounded-full text-base shadow-soft";

function SurprisePage() {
  const navigate = useNavigate();
  const [allowed, setAllowed] = useState(false);
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState<Phase>(QUESTIONS[0]?.buildup ? "buildup" : "ask");
  const [typed, setTyped] = useState("");
  const [feedback, setFeedback] = useState("");
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    if (isUnlocked()) setAllowed(true);
    else void navigate({ to: "/", replace: true });
  }, [navigate]);

  // Fetch the cat early so it is ready at the first correct answer.
  useEffect(() => {
    new Image().src = yippeeCat.url;
  }, []);

  const question = QUESTIONS[step];
  if (!allowed || !question) return <main className="page-bg min-h-screen" />;

  function answer(input: string) {
    if (!question) return;
    const verdict = checkAnswer(question, input);
    if (verdict.correct) {
      setFeedback("");
      setTyped("");
      setPhase("won");
      playCorrect();
      return;
    }
    playWrong();
    setFeedback(verdict.message);
    setAttempts((n) => n + 1);
  }

  function next() {
    const upcoming = QUESTIONS[step + 1];
    setFeedback("");
    setAttempts(0);
    if (!upcoming) {
      setPhase("end");
      playFinale();
      return;
    }
    setStep(step + 1);
    if (upcoming.buildup) {
      setPhase("buildup");
      playDrumroll();
    } else {
      setPhase("ask");
      playTap();
    }
  }

  function replay() {
    setStep(0);
    setTyped("");
    setFeedback("");
    setAttempts(0);
    setPhase(QUESTIONS[0]?.buildup ? "buildup" : "ask");
    playTap();
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    answer(typed);
  }

  const wrong = feedback !== "";

  return (
    <main className="page-bg relative flex min-h-screen items-center justify-center px-5 py-16">
      <Petals />
      <div
        key={`${step}-${phase}-${attempts}`}
        className={`relative w-full max-w-lg rounded-4xl border border-border bg-card/80 px-7 py-11 text-center shadow-soft backdrop-blur-md sm:px-10 ${wrong ? "shake" : "rise"}`}
      >
        {phase === "buildup" && question.buildup && (
          <>
            <p className={EYEBROW}>Drumroll please</p>
            <h1 className="mt-4 font-display text-5xl leading-tight text-foreground sm:text-6xl">
              {question.buildup.title}
            </h1>
            <p className="mt-5 text-base text-muted-foreground">{question.buildup.body}</p>
            <Button
              size="lg"
              className={BIG_BUTTON}
              onClick={() => {
                setPhase("ask");
                playTap();
              }}
            >
              {question.buildup.button}
            </Button>
          </>
        )}

        {phase === "ask" && (
          <>
            <p className={EYEBROW}>{question.eyebrow}</p>
            <h1 className="mt-4 text-xl leading-snug font-semibold text-balance text-foreground sm:text-2xl">
              {question.prompt}
            </h1>

            {question.kind === "choice" ? (
              <div className="mt-8 flex flex-col gap-3">
                {question.options.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => answer(option)}
                    className="min-h-13 rounded-3xl border border-primary/30 bg-background px-6 py-3 text-base font-semibold text-foreground outline-hidden transition-colors hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring"
                  >
                    {option}
                  </button>
                ))}
                <p role="alert" className="mt-1 min-h-5 text-sm font-medium text-destructive">
                  {feedback}
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-8" noValidate>
                <label htmlFor="answer" className="sr-only">
                  Your answer
                </label>
                <Input
                  id="answer"
                  name="answer"
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  autoFocus
                  aria-invalid={wrong}
                  aria-describedby="answer-feedback"
                  placeholder="Type your answer…"
                  className="h-13 rounded-full border-border bg-background px-6 text-center text-base"
                />
                <p
                  id="answer-feedback"
                  role="alert"
                  className="mt-3 min-h-5 text-sm font-medium text-destructive"
                >
                  {feedback}
                </p>
                <Button
                  type="submit"
                  size="lg"
                  className="mt-3 h-13 w-full rounded-full text-base shadow-soft"
                >
                  Submit
                </Button>
              </form>
            )}
          </>
        )}

        {phase === "won" && (
          <>
            <img
              src={yippeeCat.url}
              alt="A tiny kitten held up in the air, cheering Yippie"
              width={412}
              height={397}
              className="mx-auto w-52 rounded-3xl border border-border shadow-soft"
            />
            <h1 className="mt-6 font-display text-5xl leading-tight text-foreground sm:text-6xl">
              {question.won.title}
            </h1>
            <p className="mt-4 text-base text-muted-foreground">{question.won.body}</p>
            <Button size="lg" className={BIG_BUTTON} onClick={next}>
              {question.won.button}
            </Button>
          </>
        )}

        {phase === "end" && (
          <>
            <p className={EYEBROW}>That's all the gifts</p>
            <h1 className="mt-4 font-display text-5xl leading-tight text-foreground sm:text-6xl">
              {FAREWELL.title}
            </h1>
            <div className="mt-7 space-y-4 text-left text-base leading-relaxed text-foreground">
              {FAREWELL.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-6 font-display text-4xl text-primary sm:text-5xl">
              {FAREWELL.signOff}
            </p>
            <Button
              size="lg"
              variant="outline"
              className="mt-8 h-13 w-full rounded-full border-primary/30 text-base"
              onClick={replay}
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Play again
            </Button>
          </>
        )}
      </div>
    </main>
  );
}
