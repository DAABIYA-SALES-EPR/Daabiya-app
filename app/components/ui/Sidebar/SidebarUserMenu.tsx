"use client";

import { useCallback, useRef, useState } from "react";
import { MoreHorizontal } from "lucide-react";
import type { SidebarUser } from "./types";
import { getInitials } from "./utils";
import { useDismissable } from "./useDismissable";

const menuItemClass =
  "block w-full px-4 py-2 text-left text-[13.5px] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-muted)]";

export function SidebarUserMenu({
  user,
  displayName,
  displaySubtitle,
  platformName,
  onOpenSettings,
  onSignOut,
}: {
  user: SidebarUser;
  displayName: string;
  displaySubtitle: string;
  platformName: string;
  onOpenSettings: () => void;
  onSignOut: () => void;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismissable(open, containerRef, close);

  return (
    <div
      ref={containerRef}
      className="relative mt-auto border-t border-[var(--border-subtle)] px-1.5 pt-3"
    >
      {open && (
        <div
          role="menu"
          className="absolute bottom-[calc(100%+8px)] left-1 right-1 z-30 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2 shadow-sm"
        >
          {user.email && (
            <div className="truncate px-4 py-2 text-[12.5px] text-[var(--text-muted)]">
              {user.email}
            </div>
          )}
          <button
            type="button"
            role="menuitem"
            className={menuItemClass}
            onClick={() => {
              close();
              onOpenSettings();
            }}
          >
            Settings
          </button>
          <button
            type="button"
            role="menuitem"
            className={menuItemClass}
            onClick={() => {
              close();
              onSignOut();
            }}
          >
            Sign out of {platformName} AI
          </button>
        </div>
      )}

      <div className="flex items-center gap-2.5">
        {user.avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={user.avatarUrl}
            alt={displayName}
            className="h-8 w-8 shrink-0 rounded-full object-cover"
          />
        ) : (
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--bg-surface-muted)] text-xs font-semibold text-[var(--text-secondary)]">
            {getInitials(displayName || platformName)}
          </span>
        )}
        <span className="min-w-0 leading-tight">
          <b className="block truncate text-[12.5px] font-semibold text-[var(--text-primary)]">
            {displayName}
          </b>
          <span className="block truncate text-[var(--text-micro)] text-[var(--text-muted)]">
            {displaySubtitle}
          </span>
        </span>
        <button
          type="button"
          aria-label="Account menu"
          aria-expanded={open}
          aria-haspopup="menu"
          onClick={() => setOpen((prev) => !prev)}
          className={`ml-auto rounded-[var(--radius-sm)] p-1.5 text-[var(--text-subtle)] transition-colors hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)] ${
            open ? "bg-[var(--bg-surface-muted)] text-[var(--text-primary)]" : ""
          }`}
        >
          <MoreHorizontal size={16} strokeWidth={1.8} />
        </button>
      </div>
    </div>
  );
}
