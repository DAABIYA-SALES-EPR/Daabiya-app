"use client";

export function TopHeader({
  tagline,
  loginHref,
  signupHref,
  showOpenButton,
  onOpenSidebar,
}: {
  tagline: string;
  loginHref: string;
  signupHref: string;
  showOpenButton: boolean;
  onOpenSidebar: () => void;
}) {
  return (
    <header className="flex h-16 items-center gap-3 px-4 md:px-6">
      <button
        type="button"
        aria-label="Open sidebar"
        className={`rounded-[var(--radius-sm)] p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-surface-muted)] ${
          showOpenButton ? "" : "md:hidden"
        }`}
        onClick={onOpenSidebar}
      >
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <path d="M9 4v16" />
        </svg>
      </button>
      <span className="hidden text-[var(--text-chip)] text-[var(--text-subtle)] sm:block">
        {tagline}
      </span>
      <div className="ml-auto flex items-center gap-2">
        <a
          href={loginHref}
          className="coddle-btn-pill px-3.5 py-2 text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)]"
        >
          Log in
        </a>
        <a
          href={signupHref}
          className="coddle-btn-pill coddle-btn-primary px-4 py-2"
        >
          Sign up for free
        </a>
      </div>
    </header>
  );
}
