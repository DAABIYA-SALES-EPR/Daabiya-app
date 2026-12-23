import { PanelLeftClose } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";

export function SidebarHeader({
  platformName,
  onClose,
}: {
  platformName: string;
  onClose: () => void;
}) {
  return (
    <div className="mb-4 flex items-center justify-between px-1.5">
      <div className="flex items-center gap-2 text-[var(--text-brand)] font-bold tracking-tight text-[var(--brand-primary)]">
        <BrandMark initial={platformName[0]} size="sm" />
        {platformName}
      </div>
      <button
        type="button"
        aria-label="Close sidebar"
        className="rounded-[var(--radius-sm)] p-1.5 text-[var(--text-subtle)] transition-colors hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]"
        onClick={onClose}
      >
        <PanelLeftClose size={17} strokeWidth={1.7} />
      </button>
    </div>
  );
}
