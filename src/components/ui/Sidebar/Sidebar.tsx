"use client";

import { useState, useEffect } from "react";
import { AppNavItem } from "@/types";
import type { SidebarUser, SidebarView } from "@/components/ui/Sidebar/types";
import { useCurrentUser } from "@/components/ui/Sidebar/useCurrentUser";
import { SidebarHeader } from "@/components/ui/Sidebar/SidebarHeader";
import { SidebarNav } from "@/components/ui/Sidebar/SidebarNav";
import { SidebarApps } from "@/components/ui/Sidebar/SidebarApps";
import { SidebarChats } from "@/components/ui/Sidebar/SidebarChats";
import { SidebarUserMenu } from "@/components/ui/Sidebar/SidebarUserMenu";
import { SidebarGuestFooter } from "@/components/ui/Sidebar/SidebarGuestFooter";

interface AppNavGroup {
  label: string;
  items: AppNavItem[];
}

export function Sidebar({
  platformName,
  loginHref,
  apps,
  drawer,
  collapsed,
  activeView = "chat",
  user,
  onClose,
  onNewChat,
  onOpenSettings,
  onOpenProfile,
  onSignOut,
  footerTitle = "Make yourself at home",
  footerSubtitle = "Sign in to manage your business",
}: {
  platformName: string;
  loginHref: string;
  apps: AppNavGroup[];
  drawer: boolean;
  collapsed: boolean;
  activeView?: SidebarView;
  user?: SidebarUser | null;
  onClose: () => void;
  onNewChat: () => void;
  onOpenSettings: () => void;
  onOpenProfile?: () => void;
  onSignOut?: () => void;
  footerTitle?: string;
  footerSubtitle?: string;
}) {
  const [isMounted, setIsMounted] = useState(false);
  const { currentUser, displayName, displaySubtitle, clearStoredSession } =
    useCurrentUser(user);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  function handleSignOut() {
    if (onSignOut) {
      onSignOut();
      return;
    }
    clearStoredSession();
    window.location.href = loginHref;
  }

  return (
    <>
      {drawer && (
        <div
          className="fixed inset-0 z-10 bg-black/40 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`coddle-sidebar fixed inset-y-0 left-0 z-20 flex w-[252px] flex-col overflow-y-auto border-r px-3 py-3 transition-transform md:static md:translate-x-0 ${
          drawer ? "translate-x-0" : "-translate-x-full"
        } ${collapsed ? "md:hidden" : ""}`}
      >
        <SidebarHeader platformName={platformName} onClose={onClose} />
        <SidebarNav
          loginHref={loginHref}
          activeView={activeView}
          onNewChat={onNewChat}
          onOpenSettings={onOpenSettings}
        />
        <SidebarApps apps={apps} />
        <SidebarChats signedIn={!!currentUser} />

        {isMounted && currentUser ? (
          <SidebarUserMenu
            user={currentUser}
            displayName={displayName}
            displaySubtitle={displaySubtitle}
            platformName={platformName}
            onOpenSettings={onOpenSettings}
            onOpenProfile={onOpenProfile}
            onSignOut={handleSignOut}
          />
        ) : (
          <SidebarGuestFooter
            platformName={platformName}
            loginHref={loginHref}
            title={footerTitle}
            subtitle={footerSubtitle}
          />
        )}
      </aside>
    </>
  );
}
