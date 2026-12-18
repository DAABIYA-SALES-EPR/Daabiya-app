"use client";

import { useState } from "react";
import { AuthLayout } from "@/app/components/layout/AuthLayout";
import { SocialButtons } from "@/app/components/layout/SocialButtons";
import { registerTenant } from "../../lib/services/auth";

const BUSINESS_TYPES = [
  { value: "HOTEL", label: "Hotel" },
  { value: "RESTAURANT", label: "Restaurant" },
  { value: "SHOP", label: "Shop / Retail" },
  { value: "VENUE", label: "Event Venue" },
] as const;

type BusinessType = (typeof BUSINESS_TYPES)[number]["value"];

export default function RegisterPage() {
  const [ownerName, setOwnerName] = useState("");
  const [tenantName, setTenantName] = useState("");
  const [businessType, setBusinessType] = useState<BusinessType>("HOTEL");
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const trimmedBusinessName = businessName.trim();
  const canSubmit =
    ownerName.trim().length >= 2 &&
    tenantName.trim().length >= 2 &&
    (trimmedBusinessName.length === 0 || trimmedBusinessName.length >= 2) &&
    email.trim().length > 0 &&
    password.length >= 8 &&
    password === confirmPassword &&
    accepted &&
    !submitting;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;

    setError(null);
    setSubmitting(true);

    const payload: {
      tenantName: string;
      businessType: BusinessType;
      ownerName: string;
      email: string;
      password: string;
      businessName?: string;
    } = {
      tenantName: tenantName.trim(),
      businessType,
      ownerName: ownerName.trim(),
      email: email.trim(),
      password,
    };

    if (trimmedBusinessName) {
      payload.businessName = trimmedBusinessName;
    }

    try {
      await registerTenant(payload);
      // Option A: send them to login
      window.location.href = "/login";
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not create your account.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout title="Create your Dabiya account">
      <SocialButtons />

      <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
        <div>
          <label className="mb-1.5 block text-[var(--text-micro)] font-medium text-[var(--text-secondary)]">
            Full name
          </label>
          <input
            type="text"
            required
            minLength={2}
            value={ownerName}
            onChange={(e) => setOwnerName(e.target.value)}
            placeholder="Your full name"
            className="h-11 w-full rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-[var(--text-chip)] text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-subtle)] focus:border-[var(--border-strong)]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[var(--text-micro)] font-medium text-[var(--text-secondary)]">
            Workspace / tenant name
          </label>
          <input
            type="text"
            required
            minLength={2}
            value={tenantName}
            onChange={(e) => setTenantName(e.target.value)}
            placeholder="e.g. Global Dream Group"
            className="h-11 w-full rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-[var(--text-chip)] text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-subtle)] focus:border-[var(--border-strong)]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[var(--text-micro)] font-medium text-[var(--text-secondary)]">
            Business type
          </label>
          <select
            value={businessType}
            onChange={(e) => setBusinessType(e.target.value as BusinessType)}
            className="h-11 w-full rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-[var(--text-chip)] text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--border-strong)]"
          >
            {BUSINESS_TYPES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="text-[var(--text-micro)] font-medium text-[var(--text-secondary)]">
              Business name
            </label>
            <span className="text-[var(--text-micro)] text-[var(--text-subtle)]">
              Optional
            </span>
          </div>
          <input
            type="text"
            minLength={2}
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="Defaults to workspace name"
            className="h-11 w-full rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-[var(--text-chip)] text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-subtle)] focus:border-[var(--border-strong)]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[var(--text-micro)] font-medium text-[var(--text-secondary)]">
            Email address
          </label>
          <input
            type="email"
            required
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
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 8 characters"
            className="h-11 w-full rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-[var(--text-chip)] text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-subtle)] focus:border-[var(--border-strong)]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[var(--text-micro)] font-medium text-[var(--text-secondary)]">
            Confirm password
          </label>
          <input
            type="password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Enter your password again"
            className="h-11 w-full rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-[var(--text-chip)] text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-subtle)] focus:border-[var(--border-strong)]"
          />
        </div>

        <label className="mt-1 flex cursor-pointer items-center gap-2 text-[var(--text-micro)] text-[var(--text-muted)]">
          <input
            type="checkbox"
            checked={accepted}
            onChange={(e) => setAccepted(e.target.checked)}
            className="h-3.5 w-3.5 rounded border-[var(--border-strong)] accent-[var(--brand-primary)]"
          />
          <span>
            I agree to Coddle&apos;s{" "}
            <a
              href="/terms"
              className="underline hover:text-[var(--text-primary)]"
            >
              Terms
            </a>{" "}
            and{" "}
            <a
              href="/privacy"
              className="underline hover:text-[var(--text-primary)]"
            >
              Privacy Policy
            </a>
            .
          </span>
        </label>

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
          <span>{submitting ? "Creating account…" : "Create account"}</span>
          <span className="absolute right-4 text-sm">→</span>
        </button>
      </form>

      <p className="mt-5 text-center text-[var(--text-meta)] text-[var(--text-muted)]">
        Already have an account?{" "}
        <a
          href="/login"
          className="font-medium text-[var(--text-primary)] hover:underline"
        >
          Log in
        </a>
      </p>
    </AuthLayout>
  );
}
