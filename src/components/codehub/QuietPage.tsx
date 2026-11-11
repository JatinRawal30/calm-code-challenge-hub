import { Link } from "@tanstack/react-router";
import { PageShell } from "./PageShell";

export function QuietPage({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <PageShell>
      <section className="fade-up mx-auto flex max-w-xl flex-col items-center pt-32 text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
        <h1 className="font-display text-5xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-5 text-lg text-muted-foreground">{body}</p>
        <Link to="/" className="mt-10 rounded-full bg-gradient-primary px-6 py-3 font-medium text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5">
          Back to problems
        </Link>
      </section>
    </PageShell>
  );
}
