import { createFileRoute } from "@tanstack/react-router";
import { QuietPage } from "@/components/codehub/QuietPage";

export const Route = createFileRoute("/chat")({
  head: () => ({
    meta: [
      { title: "Chat Room — CodeHub" },
      { name: "description", content: "Talk through problems with other CodeHub coders." },
      { property: "og:title", content: "Chat Room — CodeHub" },
      { property: "og:description", content: "Talk through problems with other CodeHub coders." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <QuietPage eyebrow="Chat Room" title="A quiet place to think out loud" body="Conversations with fellow coders will live here." />
  ),
});
