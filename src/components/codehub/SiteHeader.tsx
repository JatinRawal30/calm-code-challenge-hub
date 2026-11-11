import { Link } from "@tanstack/react-router";
import { ChevronDown, Search } from "lucide-react";
import { Logo } from "./Logo";

const nav = [
  { to: "/", label: "Problems" },
  { to: "/contest", label: "Contest" },
  { to: "/chat", label: "Chat Room" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-10 px-6">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              className="group relative rounded-full px-4 py-2 text-[0.95rem] text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground"
            >
              {item.label}
              <span className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary opacity-0 transition-opacity group-data-[status=active]:opacity-100" />
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-4">
          <label className="hidden h-10 w-72 items-center gap-2.5 rounded-full bg-surface px-4 text-sm text-muted-foreground transition-colors focus-within:bg-surface-hover lg:flex">
            <Search className="size-4 shrink-0" />
            <input
              placeholder="Search users…"
              className="w-full bg-transparent text-foreground outline-none placeholder:text-muted-foreground"
            />
            <kbd className="font-mono text-[0.7rem] text-faint">⌘K</kbd>
          </label>
          <button className="flex items-center gap-1.5 rounded-full p-0.5 text-muted-foreground transition-colors hover:text-foreground" aria-label="Account menu">
            <span className="flex size-9 items-center justify-center rounded-full bg-gradient-primary font-display text-sm font-semibold text-primary-foreground">
              AK
            </span>
            <ChevronDown className="size-4" />
          </button>
        </div>
      </div>
      <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </header>
  );
}
