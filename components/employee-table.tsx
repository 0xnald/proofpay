"use client";

import { Badge, Button } from "./ui";
import type { Employee } from "@/lib/types";

interface Props {
  employees: Employee[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onRemove: (id: string) => void;
}

export function EmployeeTable({
  employees,
  selectedId,
  onSelect,
  onRemove,
}: Props) {
  if (employees.length === 0) {
    return (
      <div className="card text-center py-10">
        <p className="text-sm text-text-tertiary">
          No employees added yet. Use the form to register your first payee.
        </p>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden p-0">
      <div className="px-5 pt-5 pb-3 border-b border-border">
        <h3 className="text-sm font-semibold text-text-primary">
          Employee Roster
        </h3>
        <p className="text-xs text-text-tertiary mt-0.5">
          {employees.length} employee{employees.length !== 1 && "s"} registered
        </p>
      </div>

      <div className="divide-y divide-border">
        {employees.map((emp) => {
          const active = emp.id === selectedId;
          return (
            <div
              key={emp.id}
              className={`flex items-center gap-4 px-5 py-3 cursor-pointer transition-colors hover:bg-bg-tertiary/50 ${
                active ? "bg-bg-tertiary/70 border-l-2 border-l-accent-lime" : ""
              }`}
              onClick={() => onSelect(emp.id)}
            >
              {/* Avatar placeholder */}
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent-lime/10 flex items-center justify-center text-accent-lime text-xs font-bold">
                {emp.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .toUpperCase()
                  .slice(0, 2)}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-text-primary truncate">
                  {emp.name}
                </p>
                <p className="text-xs text-text-tertiary font-mono truncate">
                  {emp.walletAddress.slice(0, 6)}…
                  {emp.walletAddress.slice(-4)}
                </p>
              </div>

              <div className="hidden sm:flex flex-col items-end gap-1">
                <span className="text-xs font-mono text-text-secondary">
                  {emp.salaryUsdc.toLocaleString()} {emp.paymentAsset || "USDC"}
                </span>
                <div className="flex gap-1">
                  {(emp.verificationMode ?? "github") === "github" ? (
                    <Badge variant="default">@{emp.githubUsername}</Badge>
                  ) : (
                    <Badge variant="warning">No Verification</Badge>
                  )}
                </div>
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove(emp.id);
                }}
                className="text-text-tertiary hover:text-status-error flex-shrink-0"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M3 3l8 8M11 3l-8 8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
