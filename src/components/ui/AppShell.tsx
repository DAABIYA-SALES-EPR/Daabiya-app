"use client";

import { useRef, useState } from "react";
import type { AppNavItem, Msg, SuggestionChip, Business } from "@/types";

interface AppNavGroup {
  label: string;
  items: AppNavItem[];
}
import { BrandMark } from "./BrandMark";
import { Sidebar } from "./Sidebar";
import { TopHeader } from "./TopHeader/TopHeader";
import { ChatMessages } from "./ChatMessages";
import { Composer } from "./Composer";
import { SuggestionChips } from "./SuggestionChips";
import { SettingsPanel } from "@/components/pages/SettingsPanel";
import { ProfilePanel } from "@/components/pages/ProfilePanel";

export function AppShell({
  platformName,
  tagline = "Your business, all in one place",
  heroPrompt = "What can I help with?",
  placeholder = "Ask anything about the platform",
  helperText = "Run every part of your business from one place.",
  disclaimer = "The assistant can make mistakes. Check important information.",
  ecosystemNote = "Part of your HMS ecosystem.",
  loginHref = "/login",
  signupHref = "/register",
  apps,
  chips,
  onAsk,
  isLoggedIn,
  businesses = [],
  activeBusinessId,
  onSelectBusiness,
  unreadCount = 0,
  onOpenNotifications,
  onOpenProfile,
  children,
}: {
  platformName: string;
  tagline?: string;
  heroPrompt?: string;
  placeholder?: string;
  helperText?: string;
  disclaimer?: string;
  ecosystemNote?: string;
  loginHref?: string;
  signupHref?: string;
  apps: AppNavGroup[];
  chips: SuggestionChip[];
  onAsk: (question: string) => Promise<string>;
  isLoggedIn?: boolean;
  businesses?: Business[];
  activeBusinessId?: string;
  onSelectBusiness?: (business: Business) => void;
  unreadCount?: number;
  onOpenNotifications?: () => void;
  onOpenProfile?: () => void;
  children?: React.ReactNode;
}) {
  const [view, setView] = useState<"chat" | "settings" | "profile">("chat");
  const [collapsed, setCollapsed] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  async function send(text: string) {
    const t = text.trim();
    if (!t || busy) return;
    setView("chat");
    setInput("");
    setBusy(true);
    setMessages((m) => [...m, { role: "user", text: t }]);
    try {
      const reply = await onAsk(t);
      setMessages((m) => [...m, { role: "assistant", text: reply }]);
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          text: "Something went wrong. Try again in a moment.",
        },
      ]);
    } finally {
      setBusy(false);
      setTimeout(
        () => endRef.current?.scrollIntoView({ behavior: "smooth" }),
        0,
      );
    }
  }

  const chatting = messages.length > 0;

  return (
    <div className="coddle-shell">
      <Sidebar
        platformName={platformName}
        loginHref={loginHref}
        apps={apps}
        drawer={drawer}
        collapsed={collapsed}
        activeView={view}
        onClose={() => (drawer ? setDrawer(false) : setCollapsed(true))}
        onNewChat={() => {
          setView("chat");
          setMessages([]);
          setInput("");
        }}
        onOpenSettings={() => {
          setView("settings");
          if (drawer) setDrawer(false);
        }}
        onOpenProfile={() => {
          setView("profile");
          if (drawer) setDrawer(false);
        }}
      />

      <main className="flex min-w-0 flex-1 flex-col bg-[var(--bg-canvas)]">
        <TopHeader
          tagline={tagline}
          loginHref={loginHref}
          signupHref={signupHref}
          showOpenButton={collapsed}
          onOpenSidebar={() =>
            window.innerWidth < 768 ? setDrawer(true) : setCollapsed(false)
          }
          isLoggedIn={isLoggedIn}
          businesses={businesses}
          activeBusinessId={activeBusinessId}
          onSelectBusiness={onSelectBusiness}
          unreadCount={unreadCount}
          onOpenNotifications={onOpenNotifications}
        />

        <section className="flex flex-1 flex-col items-center justify-center overflow-y-auto px-5 pb-12">
          {children ? (
            children
          ) : view === "settings" ? (
            <SettingsPanel platformName={platformName} />
          ) : view === "profile" ? (
            <ProfilePanel />
          ) : (
            <>
              {!chatting && (
                <h1 className="coddle-title-hero mb-7 flex items-center gap-3 text-center">
                  <BrandMark initial={platformName[0]} size="lg" />
                  {heroPrompt}
                </h1>
              )}

              {chatting && (
                <ChatMessages messages={messages} busy={busy} endRef={endRef} />
              )}

              <Composer
                value={input}
                busy={busy}
                placeholder={placeholder}
                helperText={helperText}
                onChange={setInput}
                onSend={send}
              />

              {!chatting && <SuggestionChips chips={chips} onSelect={send} />}
            </>
          )}
        </section>

        <p className="px-5 pb-3.5 text-center text-[var(--text-micro)] text-[var(--text-muted)]">
          {disclaimer}{" "}
          <span className="text-[var(--text-subtle)]">{ecosystemNote}</span>
        </p>
      </main>
    </div>
  );
}
