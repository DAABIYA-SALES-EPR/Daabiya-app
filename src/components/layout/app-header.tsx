"use client";

import type { Business } from "@/types";
import { TopHeader } from "@/components/ui/TopHeader/TopHeader";

interface AppHeaderProps {
  tagline?: string;
  loginHref?: string;
  signupHref?: string;
  isLoggedIn?: boolean;
  businesses?: Business[];
  activeBusinessId?: string;
  onSelectBusiness?: (business: Business) => void;
  unreadCount?: number;
  onOpenNotifications?: () => void;
  onOpenSidebar?: () => void;
  showOpenButton?: boolean;
}

export function AppHeader({
  tagline = "Your business, all in one place",
  loginHref = "/login",
  signupHref = "/register",
  isLoggedIn,
  businesses = [],
  activeBusinessId,
  onSelectBusiness,
  unreadCount = 0,
  onOpenNotifications,
  onOpenSidebar = () => {},
  showOpenButton = false,
}: AppHeaderProps) {
  return (
    <TopHeader
      tagline={tagline}
      loginHref={loginHref}
      signupHref={signupHref}
      showOpenButton={showOpenButton}
      onOpenSidebar={onOpenSidebar}
      isLoggedIn={isLoggedIn}
      businesses={businesses}
      activeBusinessId={activeBusinessId}
      onSelectBusiness={onSelectBusiness}
      unreadCount={unreadCount}
      onOpenNotifications={onOpenNotifications}
    />
  );
}
