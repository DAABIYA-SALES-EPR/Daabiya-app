"use client";

import { DollarSign, TrendingUp, TrendingDown } from "lucide-react";

interface RevenueWidgetProps {
  revenue?: number;
  change?: number;
  period?: string;
}

export function RevenueWidget({ revenue = 0, change = 0, period = "This month" }: RevenueWidgetProps) {
  const isPositive = change >= 0;

  return (
    <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-[var(--bg-surface-muted)] p-2">
            <DollarSign className="h-5 w-5 text-[var(--text-primary)]" />
          </div>
          <div>
            <p className="text-sm font-medium text-[var(--text-muted)]">Revenue</p>
            <p className="text-xs text-[var(--text-subtle)]">{period}</p>
          </div>
        </div>
        {change !== 0 && (
          <div className={`flex items-center gap-1 text-sm ${isPositive ? "text-green-500" : "text-red-500"}`}>
            {isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
            <span>{Math.abs(change)}%</span>
          </div>
        )}
      </div>
      <p className="mt-4 text-2xl font-semibold text-[var(--text-primary)]">
        ${revenue.toLocaleString()}
      </p>
    </div>
  );
}
