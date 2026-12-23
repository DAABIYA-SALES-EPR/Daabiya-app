"use client";

import { useState, useEffect } from "react";

export function SidebarChats({ signedIn }: { signedIn: boolean }) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <>
      <p className="coddle-section-label mt-6 px-2 pb-1">Chats</p>
      <p className="px-2 text-[var(--text-meta)] leading-relaxed text-[var(--text-subtle)]">
        {isMounted && signedIn ? (
          "Your saved conversations will appear here."
        ) : (
          <>
            A little space for big ideas.
            <br />
            Sign in to save your conversations.
          </>
        )}
      </p>
    </>
  );
}
