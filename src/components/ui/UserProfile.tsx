"use client";

import type { SidebarUser } from "@/components/ui/Sidebar/types";
import { getInitials } from "@/components/ui/Sidebar/utils";

interface UserProfileProps {
  user: SidebarUser;
  displayName?: string;
  displaySubtitle?: string;
}

export function UserProfile({
  user,
  displayName,
  displaySubtitle,
}: UserProfileProps) {
  const name =
    displayName || user.fullName || user.name || user.email || "User";
  const subtitle = displaySubtitle || user.email || "";

  return (
    <div className="flex items-center gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
      {user.avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={user.avatarUrl}
          alt={name}
          className="h-12 w-12 shrink-0 rounded-full object-cover"
        />
      ) : (
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--bg-surface-muted)] text-sm font-semibold text-[var(--text-secondary)]">
          {getInitials(name)}
        </span>
      )}
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-semibold text-[var(--text-primary)]">
          {name}
        </h3>
        <p className="truncate text-xs text-[var(--text-muted)]">{subtitle}</p>
        {user.role && (
          <span className="mt-1 inline-block rounded-full bg-[var(--bg-surface-muted)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
            {user.role}
          </span>
        )}
        {user.tenantName && (
          <p className="mt-1 text-[11px] text-[var(--text-subtle)]">
            {user.tenantName}
          </p>
        )}
      </div>
    </div>
  );
}
