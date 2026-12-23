"use client";

import { useEffect, useState } from "react";

const CHAT_MODES = [
  "General",
  "Business Ops",
  "Hotel & Front Desk",
  "Restaurant & Kitchen",
];

export function SettingsPanel({
  platformName = "Coddle",
}: {
  platformName?: string;
}) {
  const [darkMode, setDarkMode] = useState(false);
  const [chatMode, setChatMode] = useState(CHAT_MODES[0]);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setDarkMode(isDark);
    const savedMode = localStorage.getItem("coddle-chat-mode");
    if (savedMode && CHAT_MODES.includes(savedMode)) {
      setChatMode(savedMode);
    }
  }, []);

  function toggleDarkMode() {
    const next = !darkMode;
    setDarkMode(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("coddle-theme", next ? "dark" : "light");
  }

  function handleChatModeChange(mode: string) {
    setChatMode(mode);
    localStorage.setItem("coddle-chat-mode", mode);
  }

  return (
    <div className="w-full max-w-[680px] py-10">
      <h1 className="coddle-title-hero mb-6">Settings</h1>

      {/* Tab bar */}
      <div className="mb-6 border-b border-[var(--border-subtle)]">
        <button
          type="button"
          className="relative pb-2.5 text-[var(--text-chip)] font-medium text-[var(--text-primary)]"
        >
          Preferences
          <span className="absolute inset-x-0 bottom-[-1px] h-[2px] rounded-full bg-[var(--text-primary)]" />
        </button>
      </div>

      {/* Setting cards */}
      <div className="flex flex-col gap-3.5">
        {/* Dark mode */}
        <div className="flex items-center justify-between gap-4 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-4 shadow-[var(--shadow-chip)]">
          <div>
            <p className="text-[var(--text-nav)] font-medium text-[var(--text-primary)]">
              Dark mode
            </p>
            <p className="mt-0.5 text-[var(--text-meta)] text-[var(--text-muted)]">
              Use a dark background for {platformName} AI.
            </p>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={darkMode}
            aria-label="Toggle dark mode"
            onClick={toggleDarkMode}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
              darkMode
                ? "bg-[var(--brand-primary)]"
                : "bg-zinc-200 dark:bg-zinc-700"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${
                darkMode ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        {/* Chat mode */}
        <div className="flex items-center justify-between gap-4 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-4 shadow-[var(--shadow-chip)]">
          <div>
            <p className="text-[var(--text-nav)] font-medium text-[var(--text-primary)]">
              Chat mode
            </p>
            <p className="mt-0.5 text-[var(--text-meta)] text-[var(--text-muted)]">
              Choose your default chat experience.
            </p>
          </div>

          <div className="relative">
            <select
              value={chatMode}
              onChange={(e) => handleChatModeChange(e.target.value)}
              className="appearance-none rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--bg-surface)] py-2 pl-3.5 pr-9 text-[var(--text-chip)] font-medium text-[var(--text-primary)] outline-none transition-colors hover:bg-[var(--bg-surface-soft)] focus:border-[var(--text-primary)]"
            >
              {CHAT_MODES.map((mode) => (
                <option key={mode} value={mode}>
                  {mode}
                </option>
              ))}
            </select>
            <svg
              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
