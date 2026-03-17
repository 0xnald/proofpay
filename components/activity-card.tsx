"use client";

import { useState, useEffect, useRef } from "react";
import { Card, Badge } from "./ui";
import type { Employee, GitHubActivityResult } from "@/lib/types";

interface Props {
  employee: Employee | null;
  activity: GitHubActivityResult | null;
  onFetch: (username: string) => Promise<void>;
}

export function ActivityCard({ employee, activity, onFetch }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const prevEmployeeId = useRef<string | null>(null);

  // Auto-fetch when a new employee is selected
  useEffect(() => {
    if (!employee) return;
    if (employee.id === prevEmployeeId.current) return;
    prevEmployeeId.current = employee.id;

    let cancelled = false;

    async function autoFetch() {
      setLoading(true);
      setError(null);
      try {
        await onFetch(employee!.githubUsername);
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Failed to fetch activity.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    autoFetch();
    return () => { cancelled = true; };
  }, [employee, onFetch]);

  async function handleManualFetch() {
    if (!employee) return;
    setLoading(true);
    setError(null);
    try {
      await onFetch(employee.githubUsername);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to fetch activity.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card
      title="GitHub Activity"
      subtitle={
        employee
          ? `@${employee.githubUsername}'s contributions`
          : "Select an employee to check"
      }
      icon={
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M8 1C4.13 1 1 4.13 1 8c0 3.1 2 5.7 4.8 6.6.35.07.48-.15.48-.34v-1.2C4.2 13.5 3.8 12.2 3.8 12.2c-.32-.8-.78-1.02-.78-1.02-.64-.43.05-.42.05-.42.7.05 1.08.73 1.08.73.63 1.07 1.64.76 2.04.58.06-.45.24-.76.44-.94-1.55-.17-3.18-.78-3.18-3.45 0-.76.27-1.38.72-1.87-.07-.18-.31-.89.07-1.85 0 0 .59-.19 1.92.71a6.6 6.6 0 013.5 0c1.33-.9 1.92-.71 1.92-.71.38.96.14 1.67.07 1.85.45.49.72 1.11.72 1.87 0 2.68-1.63 3.28-3.18 3.45.25.22.47.64.47 1.29v1.92c0 .19.13.41.48.34A7.01 7.01 0 0015 8c0-3.87-3.13-7-7-7z"
            fill="currentColor"
          />
        </svg>
      }
    >
      {!employee && (
        <p className="text-sm text-text-tertiary">
          Select an employee from the roster to fetch their GitHub activity.
        </p>
      )}

      {employee && (
        <div className="space-y-3">
          {/* Loading state */}
          {loading && (
            <div className="flex items-center gap-2 text-xs text-text-secondary">
              <svg className="animate-spin h-3.5 w-3.5" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
              </svg>
              Fetching activity for @{employee.githubUsername}…
            </div>
          )}

          {/* Error */}
          {error && !loading && (
            <div className="rounded-lg bg-status-error/10 border border-status-error/20 p-3">
              <p className="text-xs text-status-error">{error}</p>
              <button
                type="button"
                onClick={handleManualFetch}
                className="mt-2 text-xs text-status-error/80 underline hover:text-status-error"
              >
                Retry
              </button>
            </div>
          )}

          {/* Activity data */}
          {activity && !loading && (
            <>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-text-tertiary">Total Events (month)</span>
                  <span className="text-text-primary font-mono">
                    {activity.totalEvents}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-text-tertiary">Push Events</span>
                  <span className="text-text-primary font-mono">
                    {activity.pushEvents}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-text-tertiary">Pull Requests</span>
                  <span className="text-text-primary font-mono">
                    {activity.prEvents}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-text-tertiary">Activity Score</span>
                  <Badge
                    variant={
                      activity.activityScore >= (employee?.minActivity ?? 0)
                        ? "success"
                        : "error"
                    }
                  >
                    {activity.activityScore}
                  </Badge>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-text-tertiary">Threshold Required</span>
                  <span className="text-text-secondary font-mono">
                    ≥ {employee.minActivity}
                  </span>
                </div>
                {activity.lastEventAt && (
                  <div className="flex justify-between text-xs">
                    <span className="text-text-tertiary">Last Active</span>
                    <span className="text-text-secondary">
                      {new Date(activity.lastEventAt).toLocaleDateString()}
                    </span>
                  </div>
                )}

                {/* Pass/Fail verdict */}
                <div className="mt-2 pt-2 border-t border-border">
                  {activity.activityScore >= employee.minActivity ? (
                    <div className="flex items-center gap-2 text-xs text-status-success">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M4.5 7l2 2 3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      Meets activity threshold — eligible for verification
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-xs text-status-error">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M5 5l4 4M9 5l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                      Below threshold — payment blocked
                    </div>
                  )}
                </div>
              </div>

              {/* Refresh button */}
              <button
                type="button"
                onClick={handleManualFetch}
                className="w-full text-xs text-text-tertiary hover:text-text-secondary border border-border rounded-lg px-3 py-2 hover:bg-bg-tertiary/50 transition-colors"
              >
                Refresh Activity
              </button>
            </>
          )}
        </div>
      )}
    </Card>
  );
}
