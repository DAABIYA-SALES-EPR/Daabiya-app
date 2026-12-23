"use client";

import { useState, useEffect } from "react";
import { AppShell } from "@/components/ui/AppShell";
import { APP_GROUPS } from "@/config/navigation";
import type { SuggestionChip, Business } from "@/types";

interface ERPLayoutProps {
  children: React.ReactNode;
}

const CHIPS: SuggestionChip[] = [
  { label: "View today's bookings", prompt: "Show me today's hotel bookings" },
  {
    label: "Check room availability",
    prompt: "Which rooms are available today?",
  },
  { label: "Revenue overview", prompt: "What's our revenue this month?" },
  { label: "Pending tasks", prompt: "What tasks need attention?" },
];

export default function ERPLayout({ children }: ERPLayoutProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [activeBusinessId, setActiveBusinessId] = useState<
    string | undefined
  >();

  useEffect(() => {
    // Check login state
    const token = localStorage.getItem("coddle_token");
    setIsLoggedIn(!!token);

    // TODO: Fetch businesses from backend
    // For now, use mock data
    if (token) {
      setBusinesses([{ id: "1", name: "TestTenant" }]);
      setActiveBusinessId("1");
    }
  }, []);

  async function onAsk(question: string): Promise<string> {
    // TODO: Implement actual AI assistant
    return "This is a placeholder response. AI assistant coming soon.";
  }

  function handleSelectBusiness(business: Business) {
    setActiveBusinessId(business.id);
    // TODO: Switch business context
  }

  function handleOpenNotifications() {
    // TODO: Open notifications panel
  }

  function handleOpenProfile() {
    // TODO: Open profile panel
  }

  return (
    <AppShell
      platformName="Coddle"
      loginHref="/login"
      signupHref="/register"
      apps={APP_GROUPS}
      chips={CHIPS}
      onAsk={onAsk}
      isLoggedIn={isLoggedIn}
      businesses={businesses}
      activeBusinessId={activeBusinessId}
      onSelectBusiness={handleSelectBusiness}
      unreadCount={0}
      onOpenNotifications={handleOpenNotifications}
      onOpenProfile={handleOpenProfile}
    >
      {children}
    </AppShell>
  );
}
