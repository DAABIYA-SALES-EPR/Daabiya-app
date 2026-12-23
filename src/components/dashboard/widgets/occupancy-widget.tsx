"use client";

import { Bed } from "lucide-react";

interface OccupancyWidgetProps {
  rate?: number;
  occupied?: number;
  total?: number;
}

export function OccupancyWidget({ rate = 0, occupied = 0, total = 0 }: OccupancyWidgetProps) {
  const getColor = (r: number) => {
    if (r >= 80) return "text-green-500";
    if (r >= 50) return "text-yellow-500";
    return "text-red-500";
  };

  return (
    <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
      <div className="flex items-center gap-2">
        <div className="rounded-lg bg-[var(--bg-surface-muted)] p-2">
          <Bed className="h-5 w-5 text-[var(--text-primary)]" />
        </div>
        <div>
          <p className="text-sm font-medium text-[var(--text-muted)]">Occupancy</p>
          <p className="text-xs text-[var(--text-subtle)]">Current</p>
        </div>
      </div>
      <p className={`mt-4 text-2xl font-semibold ${getColor(rate)}`}>{rate}%</p>
      <p className="mt-2 text-xs text-[var(--text-subtle)]">
        {occupied} of {total} rooms occupied
      </p>
      <div className="mt-3 h-2 w-full rounded-full bg-[var(--bg-surface-muted)]">
        <div
          className={`h-2 rounded-full ${rate >= 80 ? "bg-green-500" : rate >= 50 ? "bg-yellow-500" : "bg-red-500"}`}
          style={{ width: `${rate}%` }}
        />
      </div>
    </div>
  );
}
