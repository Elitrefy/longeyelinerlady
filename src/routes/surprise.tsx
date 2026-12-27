import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { HearMeOut } from "@/components/HearMeOut";
import { Petals } from "@/components/Petals";
import { isUnlocked } from "@/lib/birthday";
import { playTap } from "@/lib/sounds";

export const Route = createFileRoute("/surprise")({
  head: () => ({
    meta: [
      { title: "Hear me out!" },
      { name: "description", content: "Just a little attention, and something from the heart." },
      { property: "og:title", content: "Hear me out!" },
      { property: "og:description", content: "Just a little attention, and something from the heart." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: SurprisePage,
});

function SurprisePage() {
  const navigate = useNavigate();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (isUnlocked()) setAllowed(true);
    else void navigate({ to: "/", replace: true });
  }, [navigate]);

  if (!allowed) return <main className="page-bg min-h-screen" />;

  return (
    <main className="page-bg relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-16">
      <Petals />
      <div className="relative flex w-full justify-center">
        <HearMeOut onContinue={() => { playTap(); void navigate({ to: "/before-we-begin" }); }} />
      </div>
    </main>
  );
}
