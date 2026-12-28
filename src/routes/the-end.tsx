import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { isUnlocked } from "@/lib/birthday";

export const Route = createFileRoute("/the-end")({
  head: () => ({
    meta: [
      { title: "A little pause" },
      { name: "description", content: "A quiet pink page after the presentation." },
      { property: "og:title", content: "A little pause" },
      { property: "og:description", content: "A quiet pink page after the presentation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: TheEndPage,
});

function TheEndPage() {
  const navigate = useNavigate();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (isUnlocked()) setAllowed(true);
    else void navigate({ to: "/", replace: true });
  }, [navigate]);

  return <main aria-label={allowed ? "After the presentation" : undefined} className="page-bg min-h-screen" />;
}
