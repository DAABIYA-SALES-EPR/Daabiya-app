"use client";

import { AppNavItem } from "../../../types";
import type { SidebarUser, SidebarView } from "./types";
import { useCurrentUser } from "./useCurrentUser";
import { SidebarHeader } from "./SidebarHeader";
import { SidebarNav } from "./SidebarNav";
import { SidebarApps } from "./SidebarApps";
import { SidebarChats } from "./SidebarChats";
import { SidebarUserMenu } from "./SidebarUserMenu";
import { SidebarGuestFooter } from "./SidebarGuestFooter";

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
  onSignOut,
  footerTitle = "Make yourself at home",
  footerSubtitle = "Sign in to manage your business",
}: {
  platformName: string;
  loginHref: string;
  apps: AppNavItem[];
  drawer: boolean;
  collapsed: boolean;
  activeView?: SidebarView;
  user?: SidebarUser | null;
  onClose: () => void;
  onNewChat: () => void;
  onOpenSettings: () => void;
  onSignOut?: () => void;
  footerTitle?: string;
  footerSubtitle?: string;
}) {
  const { currentUser, displayName, displaySubtitle, clearStoredSession } =
    useCurrentUser(user);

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

        {currentUser ? (
          <SidebarUserMenu
            user={currentUser}
            displayName={displayName}
            displaySubtitle={displaySubtitle}
            platformName={platformName}
            onOpenSettings={onOpenSettings}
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
