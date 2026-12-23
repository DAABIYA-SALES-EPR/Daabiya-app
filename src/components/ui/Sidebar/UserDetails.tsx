"use client";

import type { SidebarUser } from "@/components/ui/Sidebar/types";
import { getInitials } from "@/components/ui/Sidebar/utils";

export function UserDetails({
  user,
  displayName,
  subtitle,
  fallbackLabel,
}: {
  user: SidebarUser;
  displayName: string;
  subtitle: string;
  fallbackLabel: string;
}) {
  return (
    <>
      {user.avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={user.avatarUrl}
          alt={displayName}
          className="h-8 w-8 shrink-0 rounded-full object-cover"
        />
      ) : (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--bg-surface-muted)] text-xs font-semibold text-[var(--text-secondary)]">
          {getInitials(displayName || fallbackLabel)}
        </span>
      )}
      <span className="min-w-0 leading-tight">
        <b className="block truncate text-[12.5px] font-semibold text-[var(--text-primary)]">
          {displayName}
        </b>
        <span className="block truncate text-[var(--text-micro)] text-[var(--text-muted)]">
          {subtitle}
        </span>
      </span>
    </>
  );
}
