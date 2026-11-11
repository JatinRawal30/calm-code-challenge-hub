import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen bg-background">
      <div className="relative z-10">
        <SiteHeader />
        <main className="mx-auto max-w-6xl px-6 pb-24">{children}</main>
      </div>
    </div>
  );
}
