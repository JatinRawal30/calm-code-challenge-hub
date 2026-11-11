import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen">
      <div className="aurora" aria-hidden />
      <div className="dot-field" aria-hidden />
      <div className="relative z-10">
        <SiteHeader />
        <main className="mx-auto max-w-6xl px-6 pb-24">{children}</main>
      </div>
    </div>
  );
}
