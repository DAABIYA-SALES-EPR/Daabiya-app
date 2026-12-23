import { ArrowUpRight } from "lucide-react";
import type { AppNavItem } from "@/types";

interface AppNavGroup {
  label: string;
  items: AppNavItem[];
}

export function SidebarApps({ apps }: { apps: AppNavGroup[] }) {
  return (
    <>
      {/* <p className="coddle-section-label mt-6 px-2 pb-1.5">
        Your App ecosystem
      </p> */}
      <div className="flex flex-col gap-2">
        {apps.map((group) => (
          <div key={group.label} className="flex flex-col gap-0.5">
            <p className="px-2 text-[var(--text-meta)] font-medium text-[var(--text-subtle)]">
              {group.label}
            </p>
            {group.items.map((app) => (
              <a
                key={app.name}
                href={app.href}
                className="coddle-nav-item group"
              >
                <span className="text-[var(--text-muted)]">{app.icon}</span>
                <span>{app.name}</span>
                <ArrowUpRight
                  size={14}
                  strokeWidth={1.8}
                  className="ml-auto text-[var(--text-subtle)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
