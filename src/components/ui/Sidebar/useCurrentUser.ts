"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { SidebarUser } from "@/components/ui/Sidebar/types";

const USER_KEY = "coddle_user";
const TOKEN_KEY = "coddle_token";
const SESSION_EVENT = "coddle-session-change";
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

interface AuthMeResponse {
  id: string;
  email: string;
  fullName: string;
  tenantId: string;
  tenantName: string;
  modules: string[];
  assignments: Array<{
    businessUnitId: string;
    businessUnitName: string;
    roleName: string;
    permissions: string[];
  }>;
}

/**
 * Fetches current user profile from backend
 */
async function fetchUserProfile(): Promise<SidebarUser | null> {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) return null;

  try {
    const response = await fetch(`${API_URL}/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) return null;

    const data: AuthMeResponse = await response.json();

    // Get primary role from first assignment
    const primaryRole = data.assignments[0]?.roleName || "Staff";

    return {
      id: data.id,
      email: data.email,
      fullName: data.fullName,
      role: primaryRole,
      tenantName: data.tenantName,
    };
  } catch {
    return null;
  }
}

/**
 * Resolves the signed-in user: the `user` prop wins when provided
 * (even null), otherwise falls back to localStorage or fetches from backend.
 */
export function useCurrentUser(userProp?: SidebarUser | null) {
  const [fetchedUser, setFetchedUser] = useState<SidebarUser | null>(null);

  useEffect(() => {
    // Only fetch if no user prop provided and we have a token
    if (userProp === undefined) {
      fetchUserProfile().then(setFetchedUser);
    }
  }, [userProp]);

  // Fallback to localStorage if fetch fails or loading
  const storedUser = useMemo(() => {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }, []);

  const currentUser =
    userProp !== undefined ? userProp : fetchedUser || storedUser;

  const displayName =
    currentUser?.fullName ||
    currentUser?.name ||
    currentUser?.ownerName ||
    currentUser?.email ||
    "";
  const displaySubtitle = currentUser?.role
    ? `${currentUser.role} at ${currentUser.tenantName || "Coddle"}`
    : currentUser?.email
      ? "Coddle account"
      : "Signed in";

  const clearStoredSession = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    window.dispatchEvent(new Event(SESSION_EVENT));
    setFetchedUser(null);
  }, []);

  return { currentUser, displayName, displaySubtitle, clearStoredSession };
}
