import { createFileRoute } from "@tanstack/react-router";
import { QuietPage } from "@/components/codehub/QuietPage";

export const Route = createFileRoute("/contest")({
  head: () => ({
    meta: [
      { title: "Contest — CodeHub" },
      { name: "description", content: "Join CodeHub coding contests and compete with peers." },
      { property: "og:title", content: "Contest — CodeHub" },
      { property: "og:description", content: "Join CodeHub coding contests and compete with peers." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <QuietPage eyebrow="Contest" title="The next round is warming up" body="Weekly contests will appear here. Until then, keep your streak gentle and steady." />
  ),
});
