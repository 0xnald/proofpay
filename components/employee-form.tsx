"use client";

import React, { useState } from "react";
import { isAddress } from "viem";
import { Card, Input } from "./ui";
import type { Employee, VerificationMode } from "@/lib/types";

interface Props {
  onAdd: (emp: Employee) => void;
}

export function EmployeeForm({ onAdd }: Props) {
  const [name, setName] = useState("");
  const [wallet, setWallet] = useState("");
  const [verificationMode, setVerificationMode] = useState<VerificationMode>("github");
  const [github, setGithub] = useState("");
  const [paymentAsset, setPaymentAsset] = useState<"USDC" | "EURC">("USDC");
  const [salary, setSalary] = useState("");
  const [minActivity, setMinActivity] = useState("5");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  function validate(): boolean {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Name is required.";
    if (!wallet.trim() || !isAddress(wallet.trim()))
      e.wallet = "Valid EVM address required.";
    if (verificationMode === "github" && !github.trim())
      e.github = "GitHub username required for GitHub verification.";
    if (!salary.trim() || Number(salary) <= 0)
      e.salary = "Salary must be > 0.";
    if (verificationMode === "github" && (!minActivity.trim() || Number(minActivity) < 0))
      e.minActivity = "Activity threshold must be >= 0.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function doSubmit() {
    if (submitting) return;
    if (!validate()) return;

    setSubmitting(true);

    const emp: Employee = {
      id: Math.random().toString(36).substring(2) + Date.now().toString(36),
      name: name.trim(),
      walletAddress: wallet.trim() as `0x${string}`,
      verificationMode,
      githubUsername: verificationMode === "github" ? github.trim().replace(/^@/, "") : "",
      paymentAsset,
      salaryUsdc: Number(salary),
      minActivity: verificationMode === "github" ? Number(minActivity) : 0,
      createdAt: Date.now(),
    };

    onAdd(emp);

    setName("");
    setWallet("");
    setGithub("");
    setSalary("");
    setMinActivity("5");
    setVerificationMode("github");
    setPaymentAsset("USDC");
    setErrors({});
    setSubmitting(false);
  }

  function handleFormSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    doSubmit();
  }

  const selectClass =
    "w-full rounded-lg bg-bg-primary border border-border px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-accent-lime/60 focus:ring-1 focus:ring-accent-lime/30 transition-colors appearance-none cursor-pointer";

  return (
    <Card
      title="Add Employee"
      subtitle="Register a new payee with their work profile"
      icon={
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="5" r="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M2 14c0-2.8 2.7-5 6-5s6 2.2 6 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      }
    >
      <form onSubmit={handleFormSubmit} className="space-y-3">
        <Input
          label="Full Name"
          placeholder="Jane Doe"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={errors.name}
        />

        <Input
          label="Employee Wallet Address"
          placeholder="0x..."
          value={wallet}
          onChange={(e) => setWallet(e.target.value)}
          error={errors.wallet}
          className="font-mono"
        />

        {/* Verification mode dropdown */}
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-text-secondary">Verification Method</span>
          <div className="relative">
            <select
              value={verificationMode}
              onChange={(e) => setVerificationMode(e.target.value as VerificationMode)}
              className={selectClass}
            >
              <option value="github">GitHub Activity Verification</option>
              <option value="none">No Verification</option>
            </select>
            <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M3 4.5l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </label>

        {/* GitHub fields — only when verification mode is "github" */}
        {verificationMode === "github" && (
          <>
            <Input
              label="GitHub Username"
              placeholder="janedoe"
              value={github}
              onChange={(e) => setGithub(e.target.value)}
              error={errors.github}
            />
            <Input
              label="Min Activity Score"
              type="number"
              placeholder="5"
              min={0}
              value={minActivity}
              onChange={(e) => setMinActivity(e.target.value)}
              error={errors.minActivity}
            />
          </>
        )}

        {verificationMode === "none" && (
          <div className="rounded-lg bg-status-warning/10 border border-status-warning/20 px-3 py-2">
            <p className="text-[11px] text-status-warning">
              No verification selected. This employee can be paid without activity checks.
            </p>
          </div>
        )}

        {/* Payment asset + salary */}
        <div className="grid grid-cols-5 gap-3">
          <label className="flex flex-col gap-1.5 col-span-2">
            <span className="text-xs font-medium text-text-secondary">Payment Asset</span>
            <div className="relative">
              <select
                value={paymentAsset}
                onChange={(e) => setPaymentAsset(e.target.value as "USDC" | "EURC")}
                className={selectClass}
              >
                <option value="USDC">USDC</option>
                <option value="EURC">EURC</option>
              </select>
              <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M3 4.5l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </label>
          <div className="col-span-3">
            <Input
              label={`Monthly Salary (${paymentAsset})`}
              type="number"
              placeholder="3000"
              min={0}
              step="0.01"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              error={errors.salary}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          onClick={(e) => {
            e.preventDefault();
            doSubmit();
          }}
          className="w-full mt-1 inline-flex items-center justify-center gap-2 font-semibold text-sm px-4 py-2.5 rounded-lg bg-accent-lime text-bg-primary hover:bg-accent-lime/90 active:scale-[0.98] transition-all disabled:opacity-40 disabled:pointer-events-none"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          Add Employee
        </button>
      </form>
    </Card>
  );
}
