import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";

import { isUnlocked } from "@/lib/birthday";

export const Route = createFileRoute("/surprise")({
  head: () => ({
    meta: [
      { title: "Something more" },
      { name: "description", content: "The next part of the birthday surprise." },
      { property: "og:title", content: "Something more" },
      { property: "og:description", content: "The next part of the birthday surprise." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: SurprisePage,
});

// Page 3: intentionally empty for now.
function SurprisePage() {
  const navigate = useNavigate();
  useEffect(() => {
    if (!isUnlocked()) void navigate({ to: "/", replace: true });
  }, [navigate]);

  return <main className="page-bg min-h-screen" />;
}
