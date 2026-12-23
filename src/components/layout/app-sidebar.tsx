"use client";

import { useState } from "react";
import type { AppNavGroup } from "@/types";
import { Sidebar } from "@/components/ui/Sidebar";

interface AppSidebarProps {
  platformName: string;
  loginHref: string;
  apps: AppNavGroup[];
  activeView?: string;
  onNewChat?: () => void;
  onOpenSettings?: () => void;
  onOpenProfile?: () => void;
}

export function AppSidebar({
  platformName,
  loginHref,
  apps,
  activeView = "dashboard",
  onNewChat,
  onOpenSettings,
  onOpenProfile,
}: AppSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [drawer, setDrawer] = useState(false);

  return (
    <>
      {drawer && (
        <div
          className="fixed inset-0 z-10 bg-black/40 md:hidden"
          onClick={() => setDrawer(false)}
        />
      )}

      <Sidebar
        platformName={platformName}
        loginHref={loginHref}
        apps={apps}
        drawer={drawer}
        collapsed={collapsed}
        activeView={activeView}
        onClose={() => (drawer ? setDrawer(false) : setCollapsed(true))}
        onNewChat={onNewChat}
        onOpenSettings={onOpenSettings}
        onOpenProfile={onOpenProfile}
      />
    </>
  );
}
