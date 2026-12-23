"use client";

import { useEffect, useState } from "react";
import { UserProfile, UserProfileData } from "@/components/ui/user/UserProfile";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export function ProfilePanel() {
  const [user, setUser] = useState<UserProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProfile() {
      const token = localStorage.getItem("coddle_token");
      if (!token) {
        setLoading(false);
        setError("No authentication token found. Please log in.");
        return;
      }

      try {
        const response = await fetch(`${API_URL}/auth/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          const errorText = await response.text();
          setError(
            `Failed to fetch profile: ${response.status} - ${errorText}`,
          );
          setLoading(false);
          return;
        }

        const data = await response.json();
        setUser(data);
      } catch (err) {
        setError("Network error. Please check your connection.");
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="w-full max-w-[680px] py-10">
        <div className="animate-pulse">
          <div className="mb-6 h-8 w-32 rounded bg-[var(--bg-surface-muted)]" />
          <div className="h-64 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]" />
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="w-full max-w-[680px] py-10">
        <h1 className="coddle-title-hero mb-6">Profile</h1>
        <p className="text-[var(--text-muted)]">
          {error || "Unable to load profile. Please log in again."}
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[680px] py-10">
      <h1 className="coddle-title-hero mb-6">Profile</h1>
      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-chip)]">
        <UserProfile user={user} />
      </div>
    </div>
  );
}
