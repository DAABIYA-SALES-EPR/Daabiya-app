"use client";

import type { SuggestionChip } from "../../types";

export function SuggestionChips({
  chips,
  onSelect,
}: {
  chips: SuggestionChip[];
  onSelect: (label: string) => void;
}) {
  return (
    <div className="mt-5 flex max-w-[740px] flex-wrap justify-center gap-2.5">
      {chips.map((c) => (
        <button
          key={c.label}
          type="button"
          onClick={() => onSelect(c.label)}
          className="coddle-chip"
        >
          <span className={c.iconColor}>{c.icon}</span>
          {c.label}
        </button>
      ))}
    </div>
  );
}
