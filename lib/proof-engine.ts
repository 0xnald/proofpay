// ---------------------------------------------------------------------------
// ProofPay – Proof-of-Work Verification Engine
// ---------------------------------------------------------------------------
//
// Orchestrates verification from multiple sources:
//   1. GitHub-derived work data (always available)
//   2. Local threshold check (always available)
//   3. Rialo attestation (when configured)
//
// The engine returns a ProofVerificationResult that gates salary payment.
// ---------------------------------------------------------------------------

import type {
  GitHubActivityResult,
  ProofVerificationResult,
  RialoAttestationMeta,
} from "./types";
import {
  isRialoConfigured,
  submitVerification,
  type RialoVerifyRequest,
} from "./rialo-client";

export interface VerifyInput {
  /** GitHub activity data already fetched */
  githubData: GitHubActivityResult;
  /** Minimum activity score required */
  threshold: number;
  /** Employee wallet (subject) */
  employeeWallet: string;
  /** Optional additional metadata */
  meta?: Record<string, unknown>;
}

/**
 * Run the full proof-of-work verification pipeline.
 */
export async function verifyWork(
  input: VerifyInput
): Promise<ProofVerificationResult> {
  const { githubData, threshold, employeeWallet, meta } = input;

  // ------------------------------------------------------------------
  // Step 1 – Local threshold check against GitHub-derived score
  // ------------------------------------------------------------------
  const localPass = githubData.activityScore >= threshold;

  // ------------------------------------------------------------------
  // Step 2 – Rialo attestation (if configured)
  // ------------------------------------------------------------------
  let rialoAttested = false;
  let rialoMeta: RialoAttestationMeta = {};

  if (isRialoConfigured()) {
    try {
      const req: RialoVerifyRequest = {
        subject: employeeWallet,
        proofData: {
          username: githubData.username,
          activityScore: githubData.activityScore,
          pushEvents: githubData.pushEvents,
          prEvents: githubData.prEvents,
          fetchedAt: githubData.fetchedAt,
        },
        thresholdRules: { minScore: threshold, ...meta },
      };

      const res = await submitVerification(req);
      rialoAttested = res.attested;
      rialoMeta = res.attestationMeta;
    } catch (err) {
      console.warn("[ProofEngine] Rialo attestation call failed:", err);
      // Rialo failure does not block; we fall through to local-only result.
    }
  }

  // ------------------------------------------------------------------
  // Step 3 – Compose verification result
  // ------------------------------------------------------------------
  const eligible = localPass; // extend with `&& rialoAttested` when Rialo is live

  let reason: string;
  if (eligible) {
    reason = `Activity score ${githubData.activityScore} meets threshold ${threshold}.`;
    if (rialoAttested) {
      reason += ` Rialo attestation confirmed (job ${rialoMeta.jobId ?? "n/a"}).`;
    }
  } else {
    reason = `Activity score ${githubData.activityScore} is below threshold ${threshold}. Payment blocked.`;
  }

  return {
    eligible,
    reason,
    rialoAttested,
    sources: {
      github: true,
      localThreshold: true,
      rialo: isRialoConfigured(),
    },
    timestamp: Date.now(),
  };
}
