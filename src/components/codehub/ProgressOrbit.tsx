import type { Difficulty, Problem } from "@/data/problems";

const tone: Record<Difficulty, string> = { Easy: "bg-easy", Medium: "bg-medium", Hard: "bg-hard" };
const text: Record<Difficulty, string> = { Easy: "text-easy", Medium: "text-medium", Hard: "text-hard" };

export function ProgressOrbit({ problems, solved }: { problems: Problem[]; solved: Set<number> }) {
  const total = problems.length;
  const done = problems.filter((p) => solved.has(p.id)).length;
  const r = 52;
  const c = 2 * Math.PI * r;
  const pct = total ? done / total : 0;

  const levels: Difficulty[] = ["Easy", "Medium", "Hard"];

  return (
    <div className="flex items-center gap-8">
      <div className="relative size-36 shrink-0">
        <svg viewBox="0 0 120 120" className="size-full -rotate-90">
          <defs>
            <linearGradient id="orbit" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--primary)" />
              <stop offset="100%" stopColor="var(--primary-glow)" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r={r} fill="none" stroke="var(--surface-hover)" strokeWidth="6" />
          <circle
            cx="60"
            cy="60"
            r={r}
            fill="none"
            stroke="url(#orbit)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - Math.max(pct, 0.012))}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-3xl font-semibold">{done}</span>
          <span className="text-xs text-muted-foreground">of {total} solved</span>
        </div>
      </div>

      <ul className="space-y-3 text-sm">
        {levels.map((level) => {
          const all = problems.filter((p) => p.difficulty === level);
          const got = all.filter((p) => solved.has(p.id)).length;
          return (
            <li key={level} className="w-40">
              <div className="mb-1.5 flex items-baseline justify-between">
                <span className={text[level]}>{level}</span>
                <span className="font-mono text-xs text-muted-foreground">
                  {got}/{all.length}
                </span>
              </div>
              <div className="h-1 overflow-hidden rounded-full bg-surface-hover">
                <div className={`h-full rounded-full ${tone[level]}`} style={{ width: `${all.length ? (got / all.length) * 100 : 0}%` }} />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
