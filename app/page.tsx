"use client";

import { useState, useEffect } from "react";
import { AppShell } from "./components/ui/AppShell";
import { AppNavItem, SuggestionChip, Business } from "./types";

const APPS: AppNavItem[] = [
  {
    name: "Hotel",
    href: "/hotel",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 20h16" />
        <path d="M6 20V4h12v16" />
        <path d="M10 8h4M10 12h4M10 16h4" />
      </svg>
    ),
  },
  {
    name: "Housekeeping",
    href: "/housekeeping",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 6h18M3 12h18M3 18h18" />
      </svg>
    ),
  },
  {
    name: "Restaurant & Kitchen",
    href: "/restaurant",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 11h18M5 11v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8" />
        <path d="M12 3a4 4 0 0 0-4 4h8a4 4 0 0 0-4-4Z" />
      </svg>
    ),
  },
  {
    name: "Retail POS",
    href: "/retail",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M8 21h8M12 18v3" />
      </svg>
    ),
  },
  {
    name: "Events",
    href: "/events",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </svg>
    ),
  },
];

const CHIPS: SuggestionChip[] = [
  {
    label: "What can it do?",
    iconColor: "text-pink-500",
    icon: (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
      </svg>
    ),
  },
  {
    label: "Which apps do I need?",
    iconColor: "text-indigo-500",
    icon: (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v4M12 16h.01" />
      </svg>
    ),
  },
  {
    label: "How do I sign up?",
    iconColor: "text-amber-500",
    icon: (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M19 8v6M22 11h-6" />
      </svg>
    ),
  },
  {
    label: "Can it run a hotel with a restaurant?",
    iconColor: "text-[var(--text-secondary)]",
    icon: (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 12h18M3 6h18M3 18h18" />
      </svg>
    ),
  },
];

async function askPublicAssistant(question: string): Promise<string> {
  const q = question.toLowerCase();
  if (/sign ?up|register|start/.test(q))
    return "Choose Sign up for free, pick your business type, and the right apps are turned on for you.";
  if (/restaurant|hotel|both/.test(q))
    return "Yes. Hotels, restaurants, shops and venues can share customers, stock and billing, and you can charge a bill to a guest's room.";
  if (/app|need|module/.test(q))
    return "Hotels use Hotel and Housekeeping, restaurants use Restaurant & Kitchen, shops use Retail POS, and venues use Events.";
  if (/price|cost|plan/.test(q))
    return "Pricing is not published yet. Sign up to see the plans.";
  return "I can answer general questions here. Log in to ask about your own business.";
}

export default function HomePage() {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3001";
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [activeBusinessId, setActiveBusinessId] = useState<string>();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    try {
      const token = localStorage.getItem("coddle_token");
      const userStr = localStorage.getItem("coddle_user");
      if (token && userStr) {
        setIsLoggedIn(true);
        // TODO: Fetch businesses from backend /auth/me endpoint
        // For now, use mock data
        setBusinesses([
          { id: "1", name: "Global Dream Group" },
          { id: "2", name: "Second Location" },
        ]);
        setActiveBusinessId("1");
      }
    } catch {
      setIsLoggedIn(false);
    }
  }, []);

  function handleSelectBusiness(business: Business) {
    setActiveBusinessId(business.id);
    // TODO: Switch business context
  }

  function handleOpenNotifications() {
    // TODO: Open notifications panel
  }

  return (
    <AppShell
      platformName="Coddle"
      loginHref={`${appUrl}/login`}
      signupHref={`${appUrl}/register`}
      apps={APPS}
      chips={CHIPS}
      onAsk={askPublicAssistant}
      isLoggedIn={isLoggedIn}
      businesses={businesses}
      activeBusinessId={activeBusinessId}
      onSelectBusiness={handleSelectBusiness}
      unreadCount={unreadCount}
      onOpenNotifications={handleOpenNotifications}
    />
  );
}
