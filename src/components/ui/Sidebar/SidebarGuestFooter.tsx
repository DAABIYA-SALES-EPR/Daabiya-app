import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";

export function SidebarGuestFooter({
  platformName,
  loginHref,
  title,
  subtitle,
}: {
  platformName: string;
  loginHref: string;
  title: string;
  subtitle: string;
}) {
  return (
    <a
      href={loginHref}
      className="mt-auto flex items-center gap-2.5 border-t border-[var(--border-subtle)] px-1.5 pt-3 text-left transition-opacity hover:opacity-80"
    >
      <BrandMark initial={platformName[0]} size="sm" />
      <span className="min-w-0 leading-tight">
        <b className="block truncate text-[12.5px] font-semibold text-[var(--text-primary)]">
          {title}
        </b>
        <span className="block truncate text-[var(--text-micro)] text-[var(--text-muted)]">
          {subtitle}
        </span>
      </span>
    </a>
  );
}
