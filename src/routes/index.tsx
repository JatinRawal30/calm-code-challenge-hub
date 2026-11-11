import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/codehub/PageShell";
import { ProblemsBrowser } from "@/components/codehub/ProblemsBrowser";
import { ProgressOrbit } from "@/components/codehub/ProgressOrbit";
import { problems, solvedIds } from "@/data/problems";

export const Route = createFileRoute("/")({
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
  return (
    <PageShell>
      <section className="fade-up flex flex-col gap-12 pt-16 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <p className="mb-4 text-sm tracking-[0.2em] text-primary uppercase">Breathe in. Code out.</p>
          <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            Welcome to Code<span className="text-brand">Hub</span>
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Practice coding interview questions, sharpen algorithmic skills, and compete with peers — one calm problem at a time.
          </p>
        </div>
        <ProgressOrbit problems={problems} solved={solvedIds} />
      </section>
      <ProblemsBrowser />
    </PageShell>
  );
}
