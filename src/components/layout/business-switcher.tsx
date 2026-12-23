"use client";

import { useCallback, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import type { Business } from "@/types";
import { useDismissable } from "@/components/ui/Sidebar/useDismissable";

export function BusinessSwitcher({
  businesses,
  activeId,
  onSelect,
}: {
  businesses: Business[];
  activeId?: string;
  onSelect?: (business: Business) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismissable(open, ref, close);

  const active = businesses.find((b) => b.id === activeId) ?? businesses[0];
  if (!active) return null;

  // One business: just show the name, no dropdown
  if (businesses.length === 1) {
    return (
      <span className="truncate text-[var(--text-chip)] font-medium text-[var(--text-primary)]">
        {active.name}
      </span>
    );
  }

  return (
    <div ref={ref} className="relative min-w-0">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex max-w-[220px] items-center gap-1.5 rounded-[var(--radius-sm)] px-2 py-1.5 text-[var(--text-chip)] font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-muted)]"
      >
        <span className="truncate">{active.name}</span>
        <ChevronDown
          size={15}
          strokeWidth={1.8}
          className={`shrink-0 text-[var(--text-subtle)] transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Switch business"
          className="absolute left-0 top-[calc(100%+6px)] z-30 min-w-[220px] rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-1.5 shadow-sm"
        >
          {businesses.map((b) => (
            <li key={b.id} role="option" aria-selected={b.id === active.id}>
              <button
                type="button"
                onClick={() => {
                  close();
                  onSelect?.(b);
                }}
                className="flex w-full items-center gap-2 px-3.5 py-2 text-left text-[13.5px] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-muted)]"
              >
                <span className="truncate">{b.name}</span>
                {b.id === active.id && (
                  <Check
                    size={14}
                    strokeWidth={2}
                    className="ml-auto shrink-0"
                  />
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
