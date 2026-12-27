import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { Petals } from "@/components/Petals";
import { Button } from "@/components/ui/button";
import { isUnlocked } from "@/lib/birthday";
import { playTap } from "@/lib/sounds";

export const Route = createFileRoute("/before-we-begin")({
  head: () => ({
    meta: [
      { title: "Before we begin" },
      { name: "description", content: "A few things to clear up, straight from the heart." },
      { property: "og:title", content: "Before we begin" },
      { property: "og:description", content: "A few things to clear up, straight from the heart." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: BeforeWeBeginPage,
});

function BeforeWeBeginPage() {
  const navigate = useNavigate();
  const [allowed, setAllowed] = useState(false);
  const [continued, setContinued] = useState(false);

  useEffect(() => {
    if (isUnlocked()) setAllowed(true);
    else void navigate({ to: "/", replace: true });
  }, [navigate]);

  if (!allowed) return <main className="page-bg min-h-screen" />;

  return (
    <main className="page-bg relative min-h-screen px-5 py-14 sm:py-20">
      <Petals />
      <section className="rise relative mx-auto max-w-2xl">
        <p className="text-center text-xs font-semibold tracking-[0.3em] text-primary uppercase">Before we begin</p>
        <h1 className="mt-4 text-center font-display text-5xl text-foreground sm:text-6xl">A few things, from the heart</h1>
        <p lang="hi-Latn" className="mx-auto mt-6 max-w-xl text-center text-lg leading-relaxed text-muted-foreground">
          Mujhe pta h aap overthinking ke spiral me chli jaogi to mai pehle hi kuch cheeze clear krdu-
        </p>
        <ol lang="hi-Latn" className="mt-10 space-y-5">
          <li className="rounded-3xl border border-border bg-card/80 p-6 shadow-soft sm:p-8">
            <span className="mb-4 flex size-9 items-center justify-center rounded-full bg-secondary text-sm font-bold text-primary" aria-hidden="true">1</span>
            <p className="text-base leading-8 text-foreground"><strong>NAHI! Ye koi plot ya scheme ni thi,</strong> We definitely started as friends and vo kabhi ni bdlega (meri side se) but the thing is I gradually started falling for your bad jokes, coconut jaisa fierce persona but still caring nature, bad jokes, pyari si smile, bad jokes and main character vibes. (did i mention bad jokes?).</p>
          </li>
          <li className="rounded-3xl border border-border bg-card/80 p-6 shadow-soft sm:p-8">
            <span className="mb-4 flex size-9 items-center justify-center rounded-full bg-secondary text-sm font-bold text-primary" aria-hidden="true">2</span>
            <p className="text-base leading-8 text-foreground">Ye proposal ek dm se randomly ni aya h, maine socha 2026 end hone se pehle hi mai apni feelings express krdu taki your 2027 comes with a new beginning for you, <strong>no matter your response to my proposal.</strong></p>
          </li>
          <li className="rounded-3xl border border-border bg-card/80 p-6 shadow-soft sm:p-8">
            <span className="mb-4 flex size-9 items-center justify-center rounded-full bg-secondary text-sm font-bold text-primary" aria-hidden="true">3</span>
            <p className="text-base leading-8 text-foreground">No matter how difficult it is for you to read this. I can guarantee you ki even if its the last time, <strong>apko apne bad jokes pe hasake hi jaunga!</strong></p>
          </li>
        </ol>
        <div className="mt-10 text-center">
          <Button type="button" onClick={() => { playTap(); setContinued(true); }} className="h-14 max-w-full rounded-full px-8 text-base shadow-soft">lets get this ride started</Button>
          <p role="status" className="mt-4 min-h-5 text-sm text-muted-foreground">{continued ? "To be continued…" : ""}</p>
        </div>
      </section>
    </main>
  );
}