import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/codehub/PageShell";
import { ProblemsBrowser } from "@/components/codehub/ProblemsBrowser";
import { TopicIllustrations } from "@/components/codehub/TopicIllustrations";
import { problems } from "@/data/problems";
import { findTopic, topics } from "@/data/topics";
import { countByTag } from "@/lib/problems";

const counts = Object.fromEntries(topics.map((t) => [t.slug, countByTag(problems, t.tag)]));

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { topic?: string } => {
    const slug = search["topic"];
    return typeof slug === "string" && findTopic(slug) ? { topic: slug } : {};
  },
  head: () => ({
    meta: [
      { title: "Problems — CodeHub" },
      { name: "description", content: "Practice coding interview questions, sharpen algorithmic skills and compete with peers on CodeHub." },
      { property: "og:title", content: "Problems — CodeHub" },
      { property: "og:description", content: "Practice coding interview questions, sharpen algorithmic skills and compete with peers." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { topic } = Route.useSearch();
  return (
    <PageShell>
      <section className="fade-up max-w-2xl pt-16">
        <p className="mb-4 text-sm tracking-[0.2em] text-primary uppercase">Breathe in. Code out.</p>
        <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
          Welcome to Code<span className="text-brand">Hub</span>
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          Practice coding interview questions, sharpen algorithmic skills, and compete with peers — one calm problem at a time.
        </p>
      </section>
      <TopicIllustrations counts={counts} />
      <ProblemsBrowser topic={findTopic(topic)} />
    </PageShell>
  );
}
