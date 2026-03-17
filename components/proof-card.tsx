"use client";

import { useState } from "react";
import { Card, Button, Badge } from "./ui";
import { verifyWork } from "@/lib/proof-engine";
import { rialoStatus } from "@/lib/rialo-client";
import type {
  Employee,
  GitHubActivityResult,
  ProofVerificationResult,
} from "@/lib/types";

interface Props {
  employee: Employee | null;
  activity: GitHubActivityResult | null;
  proof: ProofVerificationResult | null;
  onProof: (result: ProofVerificationResult) => void;
}

export function ProofCard({ employee, activity, proof, onProof }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleVerify() {
    if (!employee || !activity) return;
    setLoading(true);
    setError(null);
    try {
      const result = await verifyWork({
        githubData: activity,
        threshold: employee.minActivity,
        employeeWallet: employee.walletAddress,
      });
      onProof(result);
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Verification failed unexpectedly."
      );
    } finally {
      setLoading(false);
    }
  }

  const rStatus = rialoStatus();

  return (
    <Card
      title="Proof Verification"
      subtitle="Verify eligibility before payment"
      icon={
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M8 1l6 3v4c0 3.3-2.6 5.6-6 7-3.4-1.4-6-3.7-6-7V4l6-3z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M5.5 8l2 2 3.5-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      }
    >
      <div className="space-y-3">
        {/* Rialo status banner */}
        <div className="rounded-lg bg-bg-primary border border-border p-3">
          <p className="text-[11px] text-text-tertiary leading-relaxed">
            {rStatus}
          </p>
        </div>

        {!employee || !activity ? (
          <p className="text-sm text-text-tertiary">
            Fetch GitHub activity for the selected employee first.
          </p>
        ) : (
          <>
            <Button
              variant="secondary"
              size="sm"
              loading={loading}
              onClick={handleVerify}
              className="w-full"
            >
              Run Verification
            </Button>

            {error && (
              <div className="rounded-lg bg-status-error/10 border border-status-error/20 p-3">
                <p className="text-xs text-status-error">{error}</p>
              </div>
            )}

            {proof && (
              <div className="space-y-2 pt-1">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-text-tertiary">Eligible</span>
                  <Badge variant={proof.eligible ? "success" : "error"}>
                    {proof.eligible ? "YES" : "NO"}
                  </Badge>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <span className="text-text-tertiary">Rialo Attested</span>
                  <Badge variant={proof.rialoAttested ? "success" : "warning"}>
                    {proof.rialoAttested ? "Yes" : "Pending Config"}
                  </Badge>
                </div>

                <div className="text-xs space-y-1">
                  <span className="text-text-tertiary">Sources</span>
                  <div className="flex gap-1.5 flex-wrap">
                    {proof.sources.github && (
                      <Badge variant="lime">GitHub</Badge>
                    )}
                    {proof.sources.localThreshold && (
                      <Badge variant="default">Local Threshold</Badge>
                    )}
                    {proof.sources.rialo && (
                      <Badge variant="lime">Rialo</Badge>
                    )}
                  </div>
                </div>

                <p className="text-[11px] text-text-tertiary pt-1 border-t border-border mt-2">
                  {proof.reason}
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </Card>
  );
}
