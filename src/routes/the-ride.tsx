import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { ReasonsDeck } from "@/components/ReasonsDeck";
import { isUnlocked } from "@/lib/birthday";
import { playTap } from "@/lib/sounds";

export const Route = createFileRoute("/the-ride")({
  head: () => ({
    meta: [
      { title: "A very serious presentation" },
      { name: "description", content: "Four extremely convincing reasons, presented with absolutely no bias." },
      { property: "og:title", content: "A very serious presentation" },
      { property: "og:description", content: "Four extremely convincing reasons, presented with absolutely no bias." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: TheRidePage,
});

function TheRidePage() {
  const navigate = useNavigate();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (isUnlocked()) setAllowed(true);
    else void navigate({ to: "/", replace: true });
  }, [navigate]);

  if (!allowed) return <main className="page-bg min-h-screen" />;

  return (
    <ReasonsDeck
      onEnd={() => {
        playTap();
        void navigate({ to: "/the-end" });
      }}
    />
  );
}
