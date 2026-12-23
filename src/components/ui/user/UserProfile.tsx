"use client";

import { Building2, Layers, ShieldCheck, UserRound, Check } from "lucide-react";
import { getInitials } from "@/components/ui/Sidebar/utils";

export interface UserAssignment {
  businessUnitId: string;
  businessUnitName: string;
  roleName: string;
  permissions: string[];
}

export interface UserProfileData {
  id: string;
  email: string;
  fullName: string;
  tenantId: string;
  tenantName: string;
  modules: string[];
  assignments: UserAssignment[];
  avatarUrl?: string;
}

export function UserProfile({ user }: { user: UserProfileData }) {
  return (
    <div className="flex flex-col gap-5">
      {/* Profile header */}
      <div className="relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-3">
        <div className="flex items-center gap-3">
          {user.avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.avatarUrl}
              alt={user.fullName}
              className="h-12 w-12 shrink-0 rounded-xl object-cover ring-2 ring-[var(--bg-surface)]"
            />
          ) : (
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-surface)] text-sm font-bold text-[var(--text-primary)] ring-1 ring-[var(--border-subtle)]">
              {getInitials(user.fullName)}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <h3 className="truncate text-sm font-semibold tracking-tight text-[var(--text-primary)]">
              {user.fullName}
            </h3>
            <p className="mt-0.5 truncate text-xs text-[var(--text-muted)]">
              {user.email}
            </p>
            <div className="mt-2 flex min-w-0 items-center gap-1.5 text-[11px] font-medium text-[var(--text-secondary)]">
              <Building2 size={12} className="shrink-0" />
              <span className="truncate">{user.tenantName}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Business assignments */}
      {user.assignments.length > 0 && (
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck size={15} className="text-[var(--text-muted)]" />
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                Business assignments
              </h4>
            </div>
            <span className="rounded-full bg-[var(--bg-surface-muted)] px-2 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)]">
              {user.assignments.length}
            </span>
          </div>

          <div className="flex max-h-56 flex-col gap-2 overflow-y-auto pr-1">
            {user.assignments.map((assignment) => (
              <div
                key={`${assignment.businessUnitId}-${assignment.roleName}`}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 transition-colors hover:bg-[var(--bg-surface-muted)]"
              >
                <div className="flex items-start gap-2">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-surface-muted)] text-[var(--text-secondary)]">
                    <Building2 size={15} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
                      {assignment.businessUnitName}
                    </p>
                    <span className="mt-1 inline-flex rounded-md bg-[var(--bg-surface-muted)] px-2 py-1 text-[10px] font-medium text-[var(--text-secondary)]">
                      {assignment.roleName}
                    </span>
                  </div>
                </div>

                {assignment.permissions.length > 0 && (
                  <div className="mt-3 border-t border-[var(--border-subtle)] pt-2.5">
                    <p className="mb-2 text-[10px] font-medium text-[var(--text-muted)]">
                      Permissions ({assignment.permissions.length})
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {assignment.permissions.map((perm) => (
                        <span
                          key={perm}
                          className="inline-flex max-w-full items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2 py-1 text-[10px] text-[var(--text-secondary)]"
                        >
                          <Check size={10} className="shrink-0" />
                          <span className="break-all">{perm}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Enabled modules */}
      {user.modules.length > 0 && (
        <section className="space-y-2.5 border-t border-[var(--border-subtle)] pt-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Layers size={15} className="text-[var(--text-muted)]" />
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                Enabled modules
              </h4>
            </div>
            <span className="rounded-full bg-[var(--bg-surface-muted)] px-2 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)]">
              {user.modules.length}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {user.modules.map((mod) => (
              <span
                key={mod}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--text-secondary)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {mod.replace(/_/g, " ")}
              </span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
