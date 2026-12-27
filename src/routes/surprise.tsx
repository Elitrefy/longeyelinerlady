import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { isUnlocked } from "@/lib/birthday";

export const Route = createFileRoute("/surprise")({
  head: () => ({
    meta: [
      { title: "A little something for you" },
      { name: "description", content: "A little space for what comes next." },
      { property: "og:title", content: "A little something for you" },
      { property: "og:description", content: "A little space for what comes next." },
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

  return <main aria-label={allowed ? "Next page" : undefined} className="page-bg min-h-screen" />;
}
