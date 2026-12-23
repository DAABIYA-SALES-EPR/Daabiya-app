"use client";

import { useCallback, useRef, useState } from "react";
import { MoreHorizontal } from "lucide-react";
import type { SidebarUser } from "@/components/ui/Sidebar/types";
import { getInitials } from "@/components/ui/Sidebar/utils";
import { useDismissable } from "@/components/ui/Sidebar/useDismissable";
import { UserProfile } from "@/components/ui/UserProfile";
import { UserDetails } from "@/components/ui/Sidebar/UserDetails";

const menuItemClass =
  "block w-full px-4 py-2 text-left text-[13.5px] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-muted)]";

export function SidebarUserMenu({
  user,
  displayName,
  displaySubtitle,
  platformName,
  onOpenSettings,
  onOpenProfile,
  onSignOut,
}: {
  user: SidebarUser;
  displayName: string;
  displaySubtitle: string;
  platformName: string;
  onOpenSettings: () => void;
  onOpenProfile?: () => void;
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
          className="absolute bottom-[calc(100%+8px)] left-1 right-1 z-30 w-64 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 shadow-sm"
        >
          <div className="mt-3 border-t border-[var(--border-subtle)] pt-2">
            <button
              type="button"
              role="menuitem"
              className={menuItemClass}
              onClick={() => {
                close();
                onOpenProfile?.();
              }}
            >
              Profile
            </button>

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
        </div>
      )}

      <div className="flex items-center gap-2.5">
        <UserDetails
          user={user}
          displayName={displayName}
          subtitle={user.role ? user.role : displaySubtitle}
          fallbackLabel={platformName}
        />
        <button
          type="button"
          aria-label="Account menu"
          aria-expanded={open}
          aria-haspopup="menu"
          onClick={() => setOpen((prev) => !prev)}
          className={`ml-auto rounded-[var(--radius-sm)] p-1.5 text-[var(--text-subtle)] transition-colors hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)] ${
            open
              ? "bg-[var(--bg-surface-muted)] text-[var(--text-primary)]"
              : ""
          }`}
        >
          <MoreHorizontal size={16} strokeWidth={1.8} />
        </button>
      </div>
    </div>
  );
}
