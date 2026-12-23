"use client";

import type { DashboardWidget } from "@/config/dashboard-widgets";

interface DashboardGridProps {
  widgets: DashboardWidget[];
}

export function DashboardGrid({ widgets }: DashboardGridProps) {
  const getSizeClass = (size?: string) => {
    switch (size) {
      case "small":
        return "col-span-1";
      case "large":
        return "col-span-1 md:col-span-2";
      default:
        return "col-span-1";
    }
  };

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {widgets.map((widget) => (
        <div key={widget.id} className={getSizeClass(widget.size)}>
          {widget.component}
        </div>
      ))}
    </div>
  );
}
