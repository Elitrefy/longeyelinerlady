import { useState } from "react";

import coolEmoji from "@/assets/cool-emoji.png.asset.json";
import openMouthCat from "@/assets/open-mouth-cat.png.asset.json";
import shockedEmoji from "@/assets/shocked-emoji.png.asset.json";
import thumbsUp from "@/assets/thumbs-up.png.asset.json";
import { Petals } from "@/components/Petals";
import { Button } from "@/components/ui/button";
import { playSlideWhoosh } from "@/lib/sounds";

const SLIDES = [
  {
    eyebrow: "A very serious presentation",
    title: "Reasons I should be your boyfriend",
    body: "Please hold your objections until the end of this extremely unbiased slideshow.",
    image: thumbsUp.url,
    alt: "Thumbs up emoji",
    width: 612,
    height: 586,
  },
  {
    eyebrow: "Reason 1",
    title: "We, yes WE, like talking to each other daily!",
    body: "And I love to listen to every one of your rants...",
    image: openMouthCat.url,
    alt: "Open-mouthed cat reacting with excitement",
    width: 498,
    height: 401,
  },
  {
    eyebrow: "Reason 2",
    title: "I can stress you out with my annoying jokes so you don't have to be stressed out by any outside source",
    body: "#selfreliant",
    image: coolEmoji.url,
    alt: "Cool emoji wearing sunglasses and giving a thumbs up",
    width: 482,
    height: 360,
  },
  {
    eyebrow: "Reason 3",
    title: "I really like you",
    body: "(shockinggg, ik!! It's not like I was trynna flirt with you for like the entire last month or anything like that...)",
    image: shockedEmoji.url,
    alt: "Shocked emoji with its mouth wide open",
    width: 200,
    height: 154,
  },
] as const;

export function ReasonsDeck({ onEnd }: { onEnd: () => void }) {
  const [index, setIndex] = useState(0);
  const slide = SLIDES[index] ?? SLIDES[0];
  const isLast = index === SLIDES.length - 1;

  function nextSlide() {
    if (isLast) return;
    playSlideWhoosh(index);
    setIndex(index + 1);
  }

  return (
    <main className="page-bg relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10 sm:px-8">
      <Petals />
      {!isLast && (
        <button
          type="button"
          aria-label="Show the next slide"
          onClick={nextSlide}
          className="absolute inset-0 z-20 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
        />
      )}
      <div className={`relative z-10 w-full max-w-5xl ${isLast ? "" : "pointer-events-none"}`}>
        <div className="mb-5 flex items-center justify-between gap-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          <span>A totally unbiased PowerPoint</span>
          <span className="shrink-0">{index + 1} / {SLIDES.length}</span>
        </div>
        <section
          aria-live="polite"
          className="relative overflow-hidden rounded-[2rem] border border-border bg-card/85 shadow-soft"
        >
          <div
            key={index}
            className={`reason-slide reason-slide-${index} flex min-h-[32rem] flex-col items-center justify-center px-6 py-10 text-center sm:min-h-[36rem] sm:px-14`}
          >
            <p className="mb-6 rounded-full bg-secondary px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              {slide.eyebrow}
            </p>
            <img
              src={slide.image}
              alt={slide.alt}
              width={slide.width}
              height={slide.height}
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "low"}
              className={`mb-7 w-auto object-contain ${index === 0 ? "h-40 sm:h-52" : "h-44 sm:h-56"}`}
            />
            <h1 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
              {slide.title}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground sm:text-2xl">
              {slide.body}
            </p>
            {isLast && (
              <Button type="button" onClick={onEnd} className="mt-8 h-12 rounded-full px-8 text-base shadow-soft">
                End ppt
              </Button>
            )}
          </div>
        </section>
        <div className="mt-5 h-2 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-500"
            style={{ width: `${((index + 1) / SLIDES.length) * 100}%` }}
          />
        </div>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          {isLast ? "That's the whole case. No further questions." : "Click anywhere for the next reason"}
        </p>
      </div>
    </main>
  );
}
