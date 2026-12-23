"use client";

import { useSyncExternalStore } from "react";
import { PanelLeftOpen } from "lucide-react";
import { Business } from "@/types";
import { BusinessSwitcher } from "./BusinessSwitcher";
import { NotificationBell } from "./NotificationBell";

const TOKEN_KEY = "coddle_token";
const SESSION_EVENT = "coddle-session-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback); // changes from other tabs
  window.addEventListener(SESSION_EVENT, callback); // changes from this tab
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(SESSION_EVENT, callback);
  };
}

function getSnapshot() {
  try {
    return Boolean(localStorage.getItem(TOKEN_KEY));
  } catch {
    return false;
  }
}

function getServerSnapshot() {
  return false;
}

export function TopHeader({
  tagline,
  loginHref,
  signupHref,
  showOpenButton,
  onOpenSidebar,
  isLoggedIn,
  businesses = [],
  activeBusinessId,
  onSelectBusiness,
  unreadCount = 0,
  onOpenNotifications,
}: {
  tagline: string;
  loginHref: string;
  signupHref: string;
  showOpenButton: boolean;
  onOpenSidebar: () => void;
  isLoggedIn?: boolean;
  businesses?: Business[];
  activeBusinessId?: string;
  onSelectBusiness?: (business: Business) => void;
  unreadCount?: number;
  onOpenNotifications?: () => void;
}) {
  const hasStoredSession = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const authenticated = isLoggedIn ?? hasStoredSession;

  return (
    <header className="flex h-16 items-center gap-3 px-4 md:px-6">
      <button
        type="button"
        aria-label="Open sidebar"
        className={`rounded-[var(--radius-sm)] p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-surface-muted)] ${
          showOpenButton ? "" : "md:hidden"
        }`}
        onClick={onOpenSidebar}
      >
        <PanelLeftOpen size={17} strokeWidth={1.7} />
      </button>

      {authenticated ? (
        <>
          <BusinessSwitcher
            businesses={businesses}
            activeId={activeBusinessId}
            onSelect={onSelectBusiness}
          />
          <div className="ml-auto flex items-center gap-1">
            <NotificationBell
              unreadCount={unreadCount}
              onClick={onOpenNotifications}
            />
          </div>
        </>
      ) : (
        <>
          <span className="hidden text-[var(--text-chip)] text-[var(--text-subtle)] sm:block">
            {tagline}
          </span>
          <div className="ml-auto flex items-center gap-2">
            <a
              href={loginHref}
              className="coddle-btn-pill px-3.5 py-2 text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)]"
            >
              Log in
            </a>
            <a
              href={signupHref}
              className="coddle-btn-pill coddle-btn-primary px-4 py-2"
            >
              Sign up for free
            </a>
          </div>
        </>
      )}
    </header>
  );
}
