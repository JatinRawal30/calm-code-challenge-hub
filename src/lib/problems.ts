import type { Difficulty, Problem } from "@/data/problems";

export const PAGE_SIZE = 10;

export type DifficultyFilter = "All" | Difficulty;
export type StatusFilter = "All" | "Solved" | "Unsolved";

export function filterProblems(
  list: Problem[],
  solved: Set<number>,
  query: string,
  difficulty: DifficultyFilter,
  status: StatusFilter,
  tag?: string,
): Problem[] {
  const q = query.trim().toLowerCase();
  return list.filter((p) => {
    if (tag && !p.tags.includes(tag)) return false;
    if (difficulty !== "All" && p.difficulty !== difficulty) return false;
    if (status === "Solved" && !solved.has(p.id)) return false;
    if (status === "Unsolved" && solved.has(p.id)) return false;
    if (!q) return true;
    return p.title.toLowerCase().includes(q) || String(p.id) === q;
  });
}

export function pageCount(total: number, size = PAGE_SIZE): number {
  return Math.max(1, Math.ceil(total / size));
}

/** Page buttons to show, e.g. page 1 of 12 -> [1, 2, 3, 4, 5, "…", 12]. */
export function pageItems(current: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= 4) return [1, 2, 3, 4, 5, "…", total];
  if (current >= total - 3) return [1, "…", total - 4, total - 3, total - 2, total - 1, total];
  return [1, "…", current - 1, current, current + 1, "…", total];
}

/** How many problems carry the given topic tag. */
export function countByTag(list: Problem[], tag: string): number {
  return list.filter((p) => p.tags.includes(tag)).length;
}
