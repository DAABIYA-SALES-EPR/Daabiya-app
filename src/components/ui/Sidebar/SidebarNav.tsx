import {
  Building2,
  LayoutDashboard,
  Search,
  Settings,
  SquarePen,
} from "lucide-react";
import type { SidebarView } from "@/components/ui/Sidebar/types";

export function SidebarNav({
  loginHref,
  activeView,
  dashboardHref = "/dashboard",
  businessUnitsHref = "/organisation/business-units",
  onNewChat,
  onOpenSettings,
}: {
  loginHref: string;
  activeView: SidebarView;
  dashboardHref?: string;
  businessUnitsHref?: string;
  onNewChat: () => void;
  onOpenSettings: () => void;
}) {
  const activeClass = "bg-[var(--bg-surface-muted)] text-[var(--text-primary)]";

  return (
    <nav className="flex flex-col gap-3">
      <div className="flex flex-col gap-0.5">
        {/* <button
          type="button"
          className="coddle-nav-item w-full text-left"
          onClick={onNewChat}
        >
          <SquarePen size={16} strokeWidth={1.8} />
          New chat
        </button>
        <a href={loginHref} className="coddle-nav-item">
          <Search size={16} strokeWidth={1.8} />
          Search chats
        </a> */}
        <a
          href={dashboardHref}
          className={`coddle-nav-item ${
            activeView === "dashboard" ? activeClass : ""
          }`}
        >
          <LayoutDashboard size={16} strokeWidth={1.8} />
          Dashboard
        </a>
        <button
          type="button"
          onClick={onOpenSettings}
          className={`coddle-nav-item w-full text-left ${
            activeView === "settings" ? activeClass : ""
          }`}
        >
          <Settings size={16} strokeWidth={1.8} />
          Settings
        </button>
      </div>

      <div className="flex flex-col gap-0.5">
        <p className="px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
          ORGANISATION
        </p>
        <a
          href={businessUnitsHref}
          className={`coddle-nav-item ${
            activeView === "business-units" ? activeClass : ""
          }`}
        >
          <Building2 size={16} strokeWidth={1.8} />
          Business Units
        </a>
      </div>
    </nav>
  );
}
