"use client";

import React from "react";
import { clsx } from "clsx";

/* ---------- Badge ---------- */
export function Badge({
  children,
  variant = "default",
  className,
}: {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "error" | "pending" | "lime";
  className?: string;
}) {
  const map: Record<string, string> = {
    default: "bg-bg-elevated text-text-secondary",
    success: "bg-status-success/15 text-status-success",
    warning: "bg-status-warning/15 text-status-warning",
    error: "bg-status-error/15 text-status-error",
    pending: "bg-status-pending/15 text-status-pending",
    lime: "bg-accent-lime/15 text-accent-lime",
  };
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium",
        map[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

/* ---------- Button ---------- */
export function Button({
  children,
  variant = "primary",
  size = "md",
  disabled,
  loading,
  className,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lime/50 disabled:opacity-40 disabled:pointer-events-none";

  const variants: Record<string, string> = {
    primary:
      "bg-accent-lime text-bg-primary hover:bg-accent-lime/90 active:scale-[0.98]",
    secondary:
      "bg-bg-elevated text-text-primary border border-border hover:border-text-tertiary active:scale-[0.98]",
    ghost: "text-text-secondary hover:text-text-primary hover:bg-bg-elevated",
    danger:
      "bg-status-error/15 text-status-error hover:bg-status-error/25 active:scale-[0.98]",
  };

  const sizes: Record<string, string> = {
    sm: "text-xs px-3 py-1.5",
    md: "text-sm px-4 py-2",
    lg: "text-sm px-5 py-2.5",
  };

  return (
    <button
      className={clsx(base, variants[variant], sizes[size], className)}
      disabled={disabled || loading}
      {...rest}
    >
      {loading && (
        <svg
          className="animate-spin h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="3"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
          />
        </svg>
      )}
      {children}
    </button>
  );
}

/* ---------- Input ---------- */
export function Input({
  label,
  error,
  className,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      {label && (
        <span className="text-xs font-medium text-text-secondary">
          {label}
        </span>
      )}
      <input
        className={clsx(
          "w-full rounded-lg bg-bg-primary border border-border px-3 py-2 text-sm text-text-primary placeholder:text-text-tertiary",
          "focus:outline-none focus:border-accent-lime/60 focus:ring-1 focus:ring-accent-lime/30 transition-colors",
          error && "border-status-error focus:border-status-error",
          className
        )}
        {...rest}
      />
      {error && <span className="text-xs text-status-error">{error}</span>}
    </label>
  );
}

/* ---------- Card wrapper ---------- */
export function Card({
  children,
  className,
  title,
  subtitle,
  icon,
}: {
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className={clsx("card animate-fade-in", className)}>
      {(title || icon) && (
        <div className="flex items-start gap-3 mb-4">
          {icon && (
            <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-accent-lime/10 flex items-center justify-center text-accent-lime">
              {icon}
            </div>
          )}
          <div>
            {title && (
              <h3 className="text-sm font-semibold text-text-primary">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-xs text-text-tertiary mt-0.5">{subtitle}</p>
            )}
          </div>
        </div>
      )}
      {children}
    </div>
  );
}
