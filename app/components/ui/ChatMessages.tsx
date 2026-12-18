"use client";

import type { RefObject } from "react";
import type { Msg } from "../../types";

export function ChatMessages({
  messages,
  busy,
  endRef,
}: {
  messages: Msg[];
  busy: boolean;
  endRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      className="mb-5 flex w-full max-w-[700px] flex-col gap-3"
      aria-live="polite"
    >
      {messages.map((m, i) => (
        <div
          key={i}
          className={`max-w-[85%] px-4 py-2.5 ${
            m.role === "user"
              ? "coddle-bubble-user self-end"
              : "coddle-bubble-assistant self-start"
          }`}
        >
          {m.text}
        </div>
      ))}
      {busy && (
        <div className="self-start text-[var(--text-chip)] text-[var(--text-subtle)]">
          Thinking…
        </div>
      )}
      <div ref={endRef} />
    </div>
  );
}
