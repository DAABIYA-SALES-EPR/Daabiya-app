"use client";

import { useEffect, useState } from "react";
import { PanelLeftOpen } from "lucide-react";
import { Business } from "@/app/types";
import { BusinessSwitcher } from "./BusinessSwitcher";
import { NotificationBell } from "./NotificationBell";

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
  const [hasStoredSession, setHasStoredSession] = useState(false);

  useEffect(() => {
    if (isLoggedIn !== undefined) return;
    try {
      const token = localStorage.getItem("coddle_token");
      setHasStoredSession(Boolean(token));
    } catch {
      setHasStoredSession(false);
    }
  }, [isLoggedIn]);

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
