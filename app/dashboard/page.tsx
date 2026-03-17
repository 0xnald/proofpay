"use client";

import { useState, useEffect, useCallback } from "react";
import { useAccount } from "wagmi";
import Link from "next/link";
import { ConnectWallet } from "@/components/connect-wallet";
import { FundingWalletCard } from "@/components/funding-wallet-card";
import { EmployeeForm } from "@/components/employee-form";
import { EmployeeTable } from "@/components/employee-table";
import { ActivityCard } from "@/components/activity-card";
import { ProofCard } from "@/components/proof-card";
import { PaymentCard } from "@/components/payment-card";
import { ArchitectureCard } from "@/components/architecture-card";
import type {
  Employee,
  GitHubActivityResult,
  ProofVerificationResult,
  PaymentResult,
  PaymentRecord,
} from "@/lib/types";

// ---------------------------------------------------------------------------
// LocalStorage helpers
// ---------------------------------------------------------------------------
const LS_KEY = "proofpay_employees";
const LS_PAYMENTS = "proofpay_payments";

function loadEmployees(): Employee[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(LS_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveEmployees(list: Employee[]) {
  localStorage.setItem(LS_KEY, JSON.stringify(list));
}

function loadPayments(): PaymentRecord[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(LS_PAYMENTS) || "[]");
  } catch {
    return [];
  }
}

function savePayment(record: PaymentRecord) {
  const all = loadPayments();
  all.unshift(record);
  localStorage.setItem(LS_PAYMENTS, JSON.stringify(all.slice(0, 100)));
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function DashboardPage() {
  const { isConnected } = useAccount();

  const [employees, setEmployees] = useState<Employee[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activity, setActivity] = useState<GitHubActivityResult | null>(null);
  const [proof, setProof] = useState<ProofVerificationResult | null>(null);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);

  // Hydrate from localStorage
  useEffect(() => {
    setEmployees(loadEmployees());
    setPayments(loadPayments());
  }, []);

  const selected = employees.find((e) => e.id === selectedId) ?? null;

  // Reset downstream state when employee changes
  const handleSelect = useCallback((id: string) => {
    setSelectedId(id);
    setActivity(null);
    setProof(null);
  }, []);

  // Add employee
  const handleAddEmployee = useCallback(
    (emp: Employee) => {
      const next = [...employees, emp];
      setEmployees(next);
      saveEmployees(next);
      setSelectedId(emp.id);
      setActivity(null);
      setProof(null);
      setShowAddForm(false);
    },
    [employees]
  );

  // Remove employee
  const handleRemoveEmployee = useCallback(
    (id: string) => {
      const next = employees.filter((e) => e.id !== id);
      setEmployees(next);
      saveEmployees(next);
      if (selectedId === id) {
        setSelectedId(null);
        setActivity(null);
        setProof(null);
      }
    },
    [employees, selectedId]
  );

  // Fetch GitHub activity via API route
  const handleFetchActivity = useCallback(async (username: string) => {
    const res = await fetch(
      `/api/github?username=${encodeURIComponent(username)}`
    );
    const data = await res.json();
    if (!res.ok) throw new Error(data.error ?? "Failed to fetch activity.");
    setActivity(data as GitHubActivityResult);
    setProof(null);
  }, []);

  // Handle payment completion
  const handlePaymentComplete = useCallback(
    (result: PaymentResult) => {
      if (selected) {
        const record: PaymentRecord = {
          ...result,
          employeeId: selected.id,
          employeeName: selected.name,
        };
        savePayment(record);
        setPayments((prev) => [record, ...prev]);
      }
    },
    [selected]
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* ================================================================ */}
      {/* Navbar                                                           */}
      {/* ================================================================ */}
      <header className="sticky top-0 z-50 bg-bg-primary/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 h-16">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-accent-lime flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M9 1l7 4v4c0 4-3 7-7 8-4-1-7-4-7-8V5l7-4z" fill="#0A0A0F" />
                  <path d="M6 9l2 2 4-4.5" stroke="#0A0A0F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="text-lg font-bold tracking-tight font-display">
                PROOF<span className="text-accent-lime">PAY</span>
              </span>
            </Link>
            <span className="hidden sm:inline text-[10px] font-mono text-text-tertiary bg-bg-tertiary px-2 py-0.5 rounded-md">
              Arc Testnet
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm text-text-secondary">
            <Link href="/docs" className="hover:text-text-primary transition-colors">
              Docs
            </Link>
            <span className="text-accent-lime font-medium">Dashboard</span>
          </nav>

          <ConnectWallet />
        </div>
      </header>

      {/* ================================================================ */}
      {/* Main content                                                     */}
      {/* ================================================================ */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Not connected state */}
        {!isConnected && (
          <section className="text-center py-20 animate-fade-in">
            <div className="w-16 h-16 rounded-2xl bg-accent-lime/10 flex items-center justify-center text-accent-lime mx-auto mb-6">
              <svg width="28" height="28" viewBox="0 0 20 20" fill="none">
                <rect x="2" y="5" width="16" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
                <path d="M5 5V4a2.5 2.5 0 012.5-2.5h5A2.5 2.5 0 0115 4v1" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="13" cy="11" r="1.5" fill="currentColor" />
              </svg>
            </div>
            <h2 className="text-xl font-bold font-display">Connect your wallet to continue</h2>
            <p className="mt-2 text-text-secondary text-sm max-w-md mx-auto">
              Your connected EVM wallet is your employer identity and the funding source for all USDC payments.
            </p>
            <div className="mt-6 flex justify-center">
              <ConnectWallet />
            </div>
          </section>
        )}

        {/* Connected dashboard */}
        {isConnected && (
          <>
            {/* Row 1 – Wallet status + Add employee toggle */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <FundingWalletCard />
              <div className="lg:col-span-2">
                {!showAddForm ? (
                  <div className="card flex flex-col items-center justify-center h-full min-h-[200px] gap-4">
                    <p className="text-sm text-text-tertiary">
                      {employees.length === 0
                        ? "No employees yet. Add your first payee to get started."
                        : `${employees.length} employee${employees.length !== 1 ? "s" : ""} registered.`}
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowAddForm(true)}
                      className="inline-flex items-center gap-2 bg-accent-lime text-bg-primary font-semibold text-sm px-5 py-2.5 rounded-lg hover:bg-accent-lime/90 active:scale-[0.98] transition-all"
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                      Add Employee
                    </button>
                  </div>
                ) : (
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="absolute top-4 right-4 z-10 text-text-tertiary hover:text-text-primary transition-colors"
                      aria-label="Close form"
                    >
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path d="M5 5l8 8M13 5l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </button>
                    <EmployeeForm onAdd={handleAddEmployee} />
                  </div>
                )}
              </div>
            </div>

            {/* Row 2 – Employee Table */}
            {employees.length > 0 && (
              <EmployeeTable
                employees={employees}
                selectedId={selectedId}
                onSelect={handleSelect}
                onRemove={handleRemoveEmployee}
              />
            )}

            {/* Row 3 – Activity / Proof / Payment */}
            {selected && (
              <div
                className={`grid grid-cols-1 gap-5 animate-slide-up ${
                  (selected.verificationMode ?? "github") === "github"
                    ? "md:grid-cols-3"
                    : "md:grid-cols-1 max-w-md"
                }`}
              >
                {(selected.verificationMode ?? "github") === "github" && (
                  <>
                    <ActivityCard
                      employee={selected}
                      activity={activity}
                      onFetch={handleFetchActivity}
                    />
                    <ProofCard
                      employee={selected}
                      activity={activity}
                      proof={proof}
                      onProof={setProof}
                    />
                  </>
                )}
                <PaymentCard
                  employee={selected}
                  proof={proof}
                  onPaymentComplete={handlePaymentComplete}
                />
              </div>
            )}

            {/* Row 4 – Recent Payments */}
            {payments.length > 0 && (
              <section className="card">
                <h3 className="text-sm font-semibold text-text-primary mb-3">
                  Recent Payments
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="text-left text-text-tertiary border-b border-border">
                        <th className="pb-2 pr-4">Employee</th>
                        <th className="pb-2 pr-4">Amount</th>
                        <th className="pb-2 pr-4">Tx Hash</th>
                        <th className="pb-2 pr-4">Status</th>
                        <th className="pb-2">Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {payments.slice(0, 10).map((p, i) => (
                        <tr key={i} className="text-text-secondary">
                          <td className="py-2 pr-4 font-medium text-text-primary">
                            {p.employeeName}
                          </td>
                          <td className="py-2 pr-4 font-mono">
                            {p.amountUsdc.toLocaleString()} USDC
                          </td>
                          <td className="py-2 pr-4 font-mono">
                            {p.txHash ? (
                              <a
                                href={`https://testnet.arcscan.app/tx/${p.txHash}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-accent-cyan hover:underline"
                              >
                                {p.txHash.slice(0, 8)}…
                              </a>
                            ) : (
                              "—"
                            )}
                          </td>
                          <td className="py-2 pr-4">
                            {p.status === "confirmed" && (
                              <span className="text-status-success">Confirmed</span>
                            )}
                            {p.status === "pending" && (
                              <span className="text-status-pending">Pending</span>
                            )}
                            {p.status === "failed" && (
                              <span className="text-status-error">Failed</span>
                            )}
                          </td>
                          <td className="py-2 text-text-tertiary">
                            {new Date(p.timestamp).toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Row 5 – Collapsible Architecture */}
            <ArchitectureCard />
          </>
        )}
      </main>

      {/* ================================================================ */}
      {/* Footer                                                           */}
      {/* ================================================================ */}
      <footer className="border-t border-border py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-text-tertiary">
          <span>ProofPay v1.0 · Arc Testnet · Not financial advice.</span>
          <span>Built with Next.js 14, wagmi, viem, RainbowKit</span>
        </div>
      </footer>
    </div>
  );
}
