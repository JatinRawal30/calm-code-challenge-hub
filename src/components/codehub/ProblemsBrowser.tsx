import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check, Search, X } from "lucide-react";
import type { Topic } from "@/data/topics";
import { cn } from "@/lib/utils";
import { problems, solvedIds, type Difficulty } from "@/data/problems";
import {
  PAGE_SIZE,
  filterProblems,
  pageCount,
  type DifficultyFilter,
  type StatusFilter,
} from "@/lib/problems";
import { Pagination } from "./Pagination";

const diffText: Record<Difficulty, string> = { Easy: "text-easy", Medium: "text-medium", Hard: "text-hard" };
const diffDot: Record<Difficulty, string> = { Easy: "bg-easy", Medium: "bg-medium", Hard: "bg-hard" };

function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex items-center gap-1" role="radiogroup" aria-label={label}>
      <span className="mr-2 text-xs uppercase tracking-[0.18em] text-faint">{label}</span>
      {options.map((o) => (
        <button
          key={o}
          role="radio"
          aria-checked={value === o}
          onClick={() => onChange(o)}
          className={cn(
            "rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground",
            value === o && "bg-surface-hover text-foreground",
          )}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

export function ProblemsBrowser({ topic }: { topic?: Topic | undefined }) {
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState<DifficultyFilter>("All");
  const [status, setStatus] = useState<StatusFilter>("All");
  const [page, setPage] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);
  const firstRender = useRef(true);

  // Opening a topic card starts the list at page 1 and glides down to it.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      if (!topic) return;
    }
    setPage(1);
    if (topic) sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [topic]);

  const filtered = useMemo(
    () => filterProblems(problems, solvedIds, query, difficulty, status, topic?.tag),
    [query, difficulty, status, topic],
  );
  const total = pageCount(filtered.length);
  const current = Math.min(page, total);
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const reset = <T,>(fn: (v: T) => void) => (v: T) => {
    fn(v);
    setPage(1);
  };

  return (
    <section ref={sectionRef} id="problems" className="mt-16 scroll-mt-24">
      {topic && (
        <div className="mb-6 flex items-center gap-3">
          <span className="text-xs uppercase tracking-[0.18em] text-faint">Topic</span>
          <span className="font-display text-lg font-medium text-primary">{topic.title}</span>
          <span className="text-sm text-muted-foreground">· {filtered.length} problems</span>
          <Link
            to="/"
            search={{}}
            resetScroll={false}
            className="ml-1 flex items-center gap-1 rounded-full bg-surface px-3 py-1 text-sm text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground"
          >
            <X className="size-3.5" /> Show all
          </Link>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <label className="flex h-11 min-w-0 flex-1 basis-72 items-center gap-3 rounded-full bg-surface px-5 text-muted-foreground transition-colors focus-within:bg-surface-hover">
          <Search className="size-4 shrink-0" />
          <input
            value={query}
            onChange={(e) => reset(setQuery)(e.target.value)}
            placeholder="Search questions by title or number…"
            className="w-full bg-transparent text-foreground outline-none placeholder:text-muted-foreground"
          />
        </label>
        <Segmented label="Level" options={["All", "Easy", "Medium", "Hard"] as const} value={difficulty} onChange={reset(setDifficulty)} />
        <Segmented label="Status" options={["All", "Solved", "Unsolved"] as const} value={status} onChange={reset(setStatus)} />
      </div>

      <div className="mt-10 hidden grid-cols-[4.5rem_1fr_8rem_17rem] px-4 pb-3 text-xs uppercase tracking-[0.18em] text-faint md:grid">
        <span>Status</span>
        <span>Title</span>
        <span>Level</span>
        <span>Topics</span>
      </div>

      <ul className="mt-2 md:mt-0">
        {visible.map((p, i) => {
          const solved = solvedIds.has(p.id);
          return (
            <li
              key={p.id}
              style={{ animationDelay: `${i * 30}ms` }}
              className="fade-up group grid cursor-pointer grid-cols-[4.5rem_1fr] items-center gap-y-1 rounded-2xl px-4 py-4 transition-colors hover:bg-surface md:grid-cols-[4.5rem_1fr_8rem_17rem]"
            >
              <span>
                {solved ? (
                  <span className="flex size-6 items-center justify-center rounded-full bg-easy/15 text-easy">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                ) : (
                  <span className="ml-2 block size-1.5 rounded-full bg-faint/60" />
                )}
              </span>
              <span className="flex items-baseline gap-3 truncate">
                <span className="w-7 shrink-0 text-right font-mono text-xs text-faint">{p.id}</span>
                <span className="truncate font-display text-base font-medium transition-colors group-hover:text-primary">{p.title}</span>
              </span>
              <span className={cn("col-start-2 flex items-center gap-2 pl-10 text-sm md:col-start-auto md:pl-0", diffText[p.difficulty])}>
                <span className={cn("size-1.5 rounded-full", diffDot[p.difficulty])} />
                {p.difficulty}
              </span>
              <span className="col-start-2 truncate pl-10 font-display text-sm font-normal text-muted-foreground md:col-start-auto md:pl-0">
                {p.tags.join("  ·  ")}
              </span>
            </li>
          );
        })}
        {visible.length === 0 && (
          <li className="py-20 text-center text-muted-foreground">No questions match that search — try something softer.</li>
        )}
      </ul>

      {filtered.length > 0 && (
        <div className="mt-12">
          <Pagination page={current} total={total} onChange={setPage} />
        </div>
      )}
    </section>
  );
}
