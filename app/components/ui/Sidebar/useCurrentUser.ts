"use client";

import { useCallback, useEffect, useState } from "react";
import type { SidebarUser } from "./types";

/**
 * Resolves the signed-in user: the `user` prop wins when provided
 * (even null), otherwise falls back to localStorage.
 */
export function useCurrentUser(userProp?: SidebarUser | null) {
  const [storedUser, setStoredUser] = useState<SidebarUser | null>(null);

  useEffect(() => {
    if (userProp !== undefined) return;
    try {
      const raw = localStorage.getItem("coddle_user");
      if (raw) setStoredUser(JSON.parse(raw));
    } catch {
      setStoredUser(null);
    }
  }, [userProp]);

  const currentUser = userProp !== undefined ? userProp : storedUser;

  const displayName =
    currentUser?.fullName ||
    currentUser?.name ||
    currentUser?.ownerName ||
    currentUser?.email ||
    "";
  const displaySubtitle = currentUser?.email ? "Coddle account" : "Signed in";

  const clearStoredSession = useCallback(() => {
    localStorage.removeItem("coddle_token");
    localStorage.removeItem("coddle_user");
    setStoredUser(null);
  }, []);

  return { currentUser, displayName, displaySubtitle, clearStoredSession };
}
