"use client";

import { useState } from "react";
import { AuthLayout } from "@/app/components/layout/AuthLayout";
import { SocialButtons } from "@/app/components/layout/SocialButtons";
import { loginUser } from "../../lib/services/auth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSubmit =
    email.trim().length > 0 && password.length >= 1 && !submitting;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;

    setError(null);
    setSubmitting(true);

    try {
      const data = await loginUser(email.trim(), password);
      localStorage.setItem("coddle_token", data.token);
      localStorage.setItem("coddle_user", JSON.stringify(data.user));
      window.location.href = "/";
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Invalid email or password.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout title="Log in to Coddle">
      <SocialButtons />

      <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
        <div>
          <label className="mb-1.5 block text-[var(--text-micro)] font-medium text-[var(--text-secondary)]">
            Email address
          </label>
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="h-11 w-full rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-[var(--text-chip)] text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-subtle)] focus:border-[var(--border-strong)]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[var(--text-micro)] font-medium text-[var(--text-secondary)]">
            Password
          </label>
          <input
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="h-11 w-full rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-[var(--text-chip)] text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-subtle)] focus:border-[var(--border-strong)]"
          />
        </div>

        {error && (
          <p className="rounded-[var(--radius-sm)] border border-red-500/30 bg-red-500/10 px-3 py-2 text-[var(--text-micro)] text-red-600 dark:text-red-400">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={!canSubmit}
          className="coddle-btn-pill coddle-btn-primary relative mt-1 h-11 w-full disabled:opacity-45"
        >
          <span>{submitting ? "Signing in…" : "Log in"}</span>
          <span className="absolute right-4 text-sm">→</span>
        </button>
      </form>

      <p className="mt-5 text-center text-[var(--text-meta)] text-[var(--text-muted)]">
        Don&apos;t have an account?{" "}
        <a
          href="/register"
          className="font-medium text-[var(--text-primary)] hover:underline"
        >
          Create account
        </a>
      </p>
    </AuthLayout>
  );
}
