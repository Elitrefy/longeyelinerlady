import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { isUnlocked } from "@/lib/birthday";

export const Route = createFileRoute("/the-ride")({
  head: () => ({
    meta: [
      { title: "The next chapter" },
      { name: "description", content: "A little space for the next part of our story." },
      { property: "og:title", content: "The next chapter" },
      { property: "og:description", content: "A little space for the next part of our story." },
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

  return <main aria-label={allowed ? "Next chapter" : undefined} className="page-bg min-h-screen" />;
}