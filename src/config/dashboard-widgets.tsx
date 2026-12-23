import type { ReactNode } from "react";
import { RevenueWidget } from "@/components/dashboard/widgets/revenue-widget";
import { BookingsWidget } from "@/components/dashboard/widgets/bookings-widget";
import { OccupancyWidget } from "@/components/dashboard/widgets/occupancy-widget";
import { SalesWidget } from "@/components/dashboard/widgets/sales-widget";
import { ActivityWidget } from "@/components/dashboard/widgets/activity-widget";

export interface DashboardWidget {
  id: string;
  title: string;
  description?: string;
  component: ReactNode;
  permissions?: string[];
  modules?: string[];
  size?: "small" | "medium" | "large";
  order?: number;
}

export const DASHBOARD_WIDGETS: DashboardWidget[] = [
  {
    id: "revenue",
    title: "Revenue",
    description: "Total revenue for the selected period",
    component: <RevenueWidget />,
    permissions: ["dashboard:revenue:view"],
    modules: ["hotel", "restaurant", "retail", "pos"],
    size: "medium",
    order: 1,
  },
  {
    id: "bookings",
    title: "Bookings",
    description: "Today's bookings and reservations",
    component: <BookingsWidget />,
    permissions: ["dashboard:bookings:view"],
    modules: ["hotel"],
    size: "medium",
    order: 2,
  },
  {
    id: "occupancy",
    title: "Occupancy",
    description: "Current room occupancy rate",
    component: <OccupancyWidget />,
    permissions: ["dashboard:occupancy:view"],
    modules: ["hotel"],
    size: "small",
    order: 3,
  },
  {
    id: "sales",
    title: "Sales",
    description: "Today's sales transactions",
    component: <SalesWidget />,
    permissions: ["dashboard:sales:view"],
    modules: ["restaurant", "retail", "pos"],
    size: "medium",
    order: 4,
  },
  {
    id: "activity",
    title: "Recent Activity",
    description: "Latest system activities",
    component: <ActivityWidget />,
    permissions: ["dashboard:activity:view"],
    modules: ["hotel", "restaurant", "retail", "pos"],
    size: "large",
    order: 5,
  },
];

export function getWidgetsForModule(module: string, userPermissions: string[] = []): DashboardWidget[] {
  return DASHBOARD_WIDGETS
    .filter((widget) => widget.modules?.includes(module))
    .filter((widget) => {
      if (!widget.permissions || widget.permissions.length === 0) return true;
      return widget.permissions.some((perm) => userPermissions.includes(perm));
    })
    .sort((a, b) => (a.order || 0) - (b.order || 0));
}
