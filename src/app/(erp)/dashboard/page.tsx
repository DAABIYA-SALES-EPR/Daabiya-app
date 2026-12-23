"use client";

import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { DashboardGrid } from "@/components/dashboard/dashboard-grid";
import { DASHBOARD_WIDGETS } from "@/config/dashboard-widgets";

export default function DashboardPage() {
  // TODO: Get user permissions and enabled modules from context
  const userPermissions: string[] = [];
  const enabledModules: string[] = ["hotel"];

  // For now, show all widgets (will filter by permissions/modules later)
  const widgets = DASHBOARD_WIDGETS;

  return (
    <DashboardShell>
      <DashboardHeader
        title="Dashboard"
        subtitle="Overview of your business operations"
      />
      <div className="flex-1 px-6 pb-6">
        <DashboardGrid widgets={widgets} />
      </div>
    </DashboardShell>
  );
}
