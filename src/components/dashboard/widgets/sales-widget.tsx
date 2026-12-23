"use client";

import { ShoppingCart, TrendingUp, TrendingDown } from "lucide-react";

interface SalesWidgetProps {
  sales?: number;
  orders?: number;
  change?: number;
  period?: string;
}

export function SalesWidget({
  sales = 0,
  orders = 0,
  change = 0,
  period = "Today",
}: SalesWidgetProps) {
  const isPositive = change >= 0;

  return (
    <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-[var(--bg-surface-muted)] p-2">
            <ShoppingCart className="h-5 w-5 text-[var(--text-primary)]" />
          </div>
          <div>
            <p className="text-sm font-medium text-[var(--text-muted)]">
              Sales
            </p>
            <p className="text-xs text-[var(--text-subtle)]">{period}</p>
          </div>
        </div>
        {change !== 0 && (
          <div
            className={`flex items-center gap-1 text-sm ${isPositive ? "text-green-500" : "text-red-500"}`}
          >
            {isPositive ? (
              <TrendingUp className="h-4 w-4" />
            ) : (
              <TrendingDown className="h-4 w-4" />
            )}
            <span>{Math.abs(change)}%</span>
          </div>
        )}
      </div>
      <p className="mt-4 text-2xl font-semibold text-[var(--text-primary)]">
        ${sales.toLocaleString()}
      </p>
      <p className="mt-1 text-xs text-[var(--text-subtle)]">{orders} orders</p>
    </div>
  );
}
