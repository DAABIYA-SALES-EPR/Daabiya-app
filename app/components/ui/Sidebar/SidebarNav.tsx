import { Search, Settings, SquarePen } from "lucide-react";
import type { SidebarView } from "./types";

export function SidebarNav({
  loginHref,
  activeView,
  onNewChat,
  onOpenSettings,
}: {
  loginHref: string;
  activeView: SidebarView;
  onNewChat: () => void;
  onOpenSettings: () => void;
}) {
  return (
    <nav className="flex flex-col gap-0.5">
      <button
        type="button"
        className="coddle-nav-item w-full text-left"
        onClick={onNewChat}
      >
        <SquarePen size={16} strokeWidth={1.8} />
        New chat
      </button>
      <a href={loginHref} className="coddle-nav-item">
        <Search size={16} strokeWidth={1.8} />
        Search chats
      </a>
      <button
        type="button"
        onClick={onOpenSettings}
        className={`coddle-nav-item w-full text-left ${
          activeView === "settings"
            ? "bg-[var(--bg-surface-muted)] text-[var(--text-primary)]"
            : ""
        }`}
      >
        <Settings size={16} strokeWidth={1.8} />
        Settings
      </button>
    </nav>
  );
}
