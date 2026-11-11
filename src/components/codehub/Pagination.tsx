import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { pageItems } from "@/lib/problems";

const cell =
  "flex size-12 items-center justify-center rounded-xl border border-border bg-surface font-display text-base text-muted-foreground transition-all hover:border-primary/40 hover:text-foreground disabled:pointer-events-none disabled:border-transparent disabled:bg-transparent disabled:opacity-40";

export function Pagination({
  page,
  total,
  onChange,
}: {
  page: number;
  total: number;
  onChange: (page: number) => void;
}) {
  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-3">
      <button className={cell} disabled={page === 1} onClick={() => onChange(page - 1)} aria-label="Previous page">
        <ChevronLeft className="size-4" />
      </button>
      {pageItems(page, total).map((item, i) =>
        item === "…" ? (
          <span key={`gap-${i}`} className="flex w-8 items-end justify-center text-faint">
            …
          </span>
        ) : (
          <button
            key={item}
            onClick={() => onChange(item)}
            aria-current={item === page ? "page" : undefined}
            className={cn(
              cell,
              item === page &&
                "border-transparent bg-gradient-primary font-semibold text-primary-foreground shadow-glow hover:text-primary-foreground",
            )}
          >
            {item}
          </button>
        ),
      )}
      <button className={cell} disabled={page === total} onClick={() => onChange(page + 1)} aria-label="Next page">
        <ChevronRight className="size-4" />
      </button>
    </nav>
  );
}
