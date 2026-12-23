"use client";

import { Activity } from "lucide-react";

interface ActivityItem {
  id: string;
  type: string;
  description: string;
  time: string;
}

interface ActivityWidgetProps {
  activities?: ActivityItem[];
}

export function ActivityWidget({ activities = [] }: ActivityWidgetProps) {
  const defaultActivities: ActivityItem[] = activities.length > 0 ? activities : [
    { id: "1", type: "booking", description: "New booking received", time: "2 min ago" },
    { id: "2", type: "checkin", description: "Guest checked in - Room 101", time: "15 min ago" },
    { id: "3", type: "payment", description: "Payment received - $250", time: "1 hour ago" },
    { id: "4", type: "checkout", description: "Guest checked out - Room 205", time: "2 hours ago" },
  ];

  return (
    <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
      <div className="flex items-center gap-2">
        <div className="rounded-lg bg-[var(--bg-surface-muted)] p-2">
          <Activity className="h-5 w-5 text-[var(--text-primary)]" />
        </div>
        <div>
          <p className="text-sm font-medium text-[var(--text-muted)]">Recent Activity</p>
          <p className="text-xs text-[var(--text-subtle)]">Latest updates</p>
        </div>
      </div>
      <div className="mt-4 space-y-3">
        {defaultActivities.map((item) => (
          <div key={item.id} className="flex items-start gap-3 border-b border-[var(--border-subtle)] pb-3 last:border-0 last:pb-0">
            <div className="mt-1 h-2 w-2 rounded-full bg-[var(--text-primary)]" />
            <div className="flex-1">
              <p className="text-sm text-[var(--text-primary)]">{item.description}</p>
              <p className="text-xs text-[var(--text-subtle)]">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
