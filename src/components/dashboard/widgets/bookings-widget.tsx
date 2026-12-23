"use client";

import { Calendar, Users } from "lucide-react";

interface BookingsWidgetProps {
  total?: number;
  confirmed?: number;
  pending?: number;
  cancelled?: number;
}

export function BookingsWidget({ total = 0, confirmed = 0, pending = 0, cancelled = 0 }: BookingsWidgetProps) {
  return (
    <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
      <div className="flex items-center gap-2">
        <div className="rounded-lg bg-[var(--bg-surface-muted)] p-2">
          <Calendar className="h-5 w-5 text-[var(--text-primary)]" />
        </div>
        <div>
          <p className="text-sm font-medium text-[var(--text-muted)]">Bookings</p>
          <p className="text-xs text-[var(--text-subtle)]">Today</p>
        </div>
      </div>
      <p className="mt-4 text-2xl font-semibold text-[var(--text-primary)]">{total}</p>
      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-md bg-[var(--bg-surface-muted)] p-2">
          <p className="text-xs text-[var(--text-subtle)]">Confirmed</p>
          <p className="text-sm font-semibold text-green-500">{confirmed}</p>
        </div>
        <div className="rounded-md bg-[var(--bg-surface-muted)] p-2">
          <p className="text-xs text-[var(--text-subtle)]">Pending</p>
          <p className="text-sm font-semibold text-yellow-500">{pending}</p>
        </div>
        <div className="rounded-md bg-[var(--bg-surface-muted)] p-2">
          <p className="text-xs text-[var(--text-subtle)]">Cancelled</p>
          <p className="text-sm font-semibold text-red-500">{cancelled}</p>
        </div>
      </div>
    </div>
  );
}
