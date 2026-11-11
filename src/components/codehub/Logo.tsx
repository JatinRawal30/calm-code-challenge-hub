import { Link } from "@tanstack/react-router";

export function Logo() {
  return (
    <Link to="/" aria-label="CodeHub home" className="flex items-center gap-1 font-logo text-[1.6rem] font-bold leading-none tracking-tight">
      <span className="text-foreground">Code</span>
      <span className="rounded-md bg-brand px-1.5 py-1 text-brand-foreground">Hub</span>
    </Link>
  );
}
