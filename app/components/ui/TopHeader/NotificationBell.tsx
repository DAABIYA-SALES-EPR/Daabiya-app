import { Bell } from "lucide-react";

export function NotificationBell({
  unreadCount = 0,
  onClick,
}: {
  unreadCount?: number;
  onClick?: () => void;
}) {
  const label =
    unreadCount > 0 ? `Notifications, ${unreadCount} unread` : "Notifications";

  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="relative rounded-[var(--radius-sm)] p-2 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]"
    >
      <Bell size={18} strokeWidth={1.7} />
      {unreadCount > 0 && (
        <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--brand-primary)] px-1 text-[10px] font-semibold leading-none text-white">
          {unreadCount > 9 ? "9+" : unreadCount}
        </span>
      )}
    </button>
  );
}