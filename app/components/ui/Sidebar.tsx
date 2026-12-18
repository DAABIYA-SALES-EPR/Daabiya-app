"use client";

import type { AppNavItem } from "./types";
import { BrandMark } from "./BrandMark";

const ToggleIcon = () => (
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
);

export function Sidebar({
  platformName,
  loginHref,
  apps,
  drawer,
  collapsed,
  activeView = "chat",
  onClose,
  onNewChat,
  onOpenSettings,
  footerTitle = "Make yourself at home",
  footerSubtitle = "Sign in to manage your business",
}: {
  platformName: string;
  loginHref: string;
  apps: AppNavItem[];
  drawer: boolean;
  collapsed: boolean;
  activeView?: "chat" | "settings";
  onClose: () => void;
  onNewChat: () => void;
  onOpenSettings: () => void;
  footerTitle?: string;
  footerSubtitle?: string;
}) {
  return (
    <>
      {drawer && (
        <div
          className="fixed inset-0 z-10 bg-black/40 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`coddle-sidebar fixed inset-y-0 left-0 z-20 flex w-[252px] flex-col overflow-y-auto border-r px-3 py-3 transition-transform md:static md:translate-x-0 ${
          drawer ? "translate-x-0" : "-translate-x-full"
        } ${collapsed ? "md:hidden" : ""}`}
      >
        <div className="mb-4 flex items-center justify-between px-1.5">
          <div className="flex items-center gap-2 text-[var(--text-brand)] font-bold tracking-tight text-[var(--brand-primary)]">
            <BrandMark initial={platformName[0]} size="sm" />
            {platformName}
          </div>
          <button
            type="button"
            aria-label="Close sidebar"
            className="rounded-[var(--radius-sm)] p-1.5 text-[var(--text-subtle)] transition-colors hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]"
            onClick={onClose}
          >
            <ToggleIcon />
          </button>
        </div>

        <nav className="flex flex-col gap-0.5">
          <button
            type="button"
            className="coddle-nav-item w-full text-left"
            onClick={onNewChat}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
            New chat
          </button>
          <a href={loginHref} className="coddle-nav-item">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            Search chats
          </a>
          <button
            type="button"
            onClick={onOpenSettings}
            className={`coddle-nav-item w-full text-left ${
              activeView === "settings"
                ? "bg-[var(--bg-surface-muted)] text-[var(--text-primary)]"
                : ""
            }`}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
            </svg>
            Settings
          </button>
        </nav>

        <p className="coddle-section-label mt-6 px-2 pb-1.5">
          Your App ecosystem
        </p>
        <div className="flex flex-col gap-0.5">
          {apps.map((app) => (
            <a key={app.name} href={app.href} className="coddle-nav-item group">
              <span className="text-[var(--text-muted)]">{app.icon}</span>
              <span>{app.name}</span>
              <span className="ml-auto text-xs text-[var(--text-subtle)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </a>
          ))}
        </div>

        <p className="coddle-section-label mt-6 px-2 pb-1">Chats</p>
        <p className="px-2 text-[var(--text-meta)] leading-relaxed text-[var(--text-subtle)]">
          A little space for big ideas.
          <br />
          Sign in to save your conversations.
        </p>

        <a
          href={loginHref}
          className="mt-auto flex items-center gap-2.5 border-t border-[var(--border-subtle)] px-1.5 pt-3 text-left transition-opacity hover:opacity-80"
        >
          <BrandMark initial={platformName[0]} size="sm" />
          <span className="min-w-0 leading-tight">
            <b className="block truncate text-[12.5px] font-semibold text-[var(--text-primary)]">
              {footerTitle}
            </b>
            <span className="block truncate text-[var(--text-micro)] text-[var(--text-muted)]">
              {footerSubtitle}
            </span>
          </span>
          <span className="ml-auto text-xs text-[var(--text-subtle)]">↗</span>
        </a>
      </aside>
    </>
  );
}
