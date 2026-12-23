"use client";

import type { ReactNode } from "react";
import { BrandMark } from "@/components/ui/BrandMark";

export function AuthLayout({
  platformName = "Coddle",
  title,
  subtitle = "One account for everything you do with Coddle.",
  exploreHref = "/",
  children,
}: {
  platformName?: string;
  title: string;
  subtitle?: string;
  exploreHref?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Top Header */}
      <header className="flex h-16 items-center justify-between px-6 md:px-8">
        <a href={exploreHref} className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-[var(--text-brand)] font-bold tracking-tight text-[var(--brand-primary)]">
            <BrandMark initial={platformName[0]} size="sm" />
            <span>{platformName}</span>
          </div>
          <span className="h-4 w-px bg-[var(--border-subtle)]" />
          <span className="text-[var(--text-chip)] text-[var(--text-muted)]">
            account
          </span>
        </a>

        <a
          href={exploreHref}
          className="text-[var(--text-chip)] font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
        >
          Explore {platformName}{" "}
          <span className="text-xs text-[var(--text-subtle)]">↗</span>
        </a>
      </header>

      {/* Main Centered Auth Card */}
      <main className="flex flex-1 flex-col items-center justify-center px-5 pb-12 pt-4">
        <div className="w-full max-w-[340px]">
          <div className="mb-6 flex flex-col items-center text-center">
            <BrandMark initial={platformName[0]} size="lg" />
            <h1 className="mt-4 text-[26px] font-medium tracking-tight text-[var(--text-primary)]">
              {title}
            </h1>
            <p className="mt-1.5 text-[var(--text-meta)] text-[var(--text-muted)]">
              {subtitle}
            </p>
          </div>

          {children}

          {/* Bottom ecosystem indicator */}
          <div className="mt-8 flex items-center justify-center gap-2 text-[11px] text-[var(--text-subtle)]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>Workspace</span>
            <span>·</span>
            <span>Learn</span>
            <span>·</span>
            <span>{platformName} AI</span>
            <span>·</span>
            <span>Workey</span>
          </div>
        </div>
      </main>
    </div>
  );
}
