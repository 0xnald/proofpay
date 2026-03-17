// ---------------------------------------------------------------------------
// ProofPay – Rialo Client Adapter
// ---------------------------------------------------------------------------
//
// This file is the integration boundary for Rialo's reactive execution stack.
// It is structured so that real Rialo SDK methods, API endpoints, or WebSocket
// connections can be plugged in with minimal refactoring.
//
// Current state: No live Rialo credentials/SDK are configured.
// All exported functions clearly mark the insertion points with TODO comments.
// ---------------------------------------------------------------------------

import type { RialoAttestationMeta } from "./types";

// -------------------------------------------------------------------------
// Configuration
// -------------------------------------------------------------------------

/** TODO: Replace with real Rialo endpoint once credentials are available */
const RIALO_BASE_URL: string | null = null;
/** TODO: Replace with real Rialo API key / bearer token */
const RIALO_API_KEY: string | null = null;

/**
 * Returns true if the Rialo integration is fully configured and ready
 * to make real network calls.
 */
export function isRialoConfigured(): boolean {
  return Boolean(RIALO_BASE_URL && RIALO_API_KEY);
}

/**
 * Human-readable status string for UI display.
 */
export function rialoStatus(): string {
  if (isRialoConfigured()) {
    return "Rialo integration active.";
  }
  return "Rialo integration boundary is prepared; real endpoint details still required.";
}

// -------------------------------------------------------------------------
// Attestation API Stubs
// -------------------------------------------------------------------------

export interface RialoVerifyRequest {
  /** Unique subject identifier (e.g. employee wallet) */
  subject: string;
  /** Proof data payload (e.g. GitHub activity JSON) */
  proofData: unknown;
  /** Threshold rules */
  thresholdRules: {
    minScore: number;
    [key: string]: unknown;
  };
  /** Optional metadata for the oracle/web-call hook */
  meta?: Record<string, unknown>;
}

export interface RialoVerifyResponse {
  attested: boolean;
  attestationMeta: RialoAttestationMeta;
  error?: string;
}

/**
 * Submit a verification request to Rialo's reactive execution stack.
 *
 * TODO: Replace the body of this function with a real HTTP call / SDK
 *       invocation once Rialo docs and credentials are available.
 *
 * Expected integration pattern:
 *   1. POST to `${RIALO_BASE_URL}/verify` with `RialoVerifyRequest`
 *   2. Rialo returns an attestation result including an oracle hash
 *   3. Optionally subscribe to a reactive job for async attestation
 */
export async function submitVerification(
  _req: RialoVerifyRequest
): Promise<RialoVerifyResponse> {
  if (!isRialoConfigured()) {
    return {
      attested: false,
      attestationMeta: {},
      error:
        "Rialo endpoint is not configured. Falling back to local threshold verification.",
    };
  }

  // TODO: Implement real Rialo network call here.
  // Example (pseudocode):
  //
  // const res = await fetch(`${RIALO_BASE_URL}/verify`, {
  //   method: "POST",
  //   headers: {
  //     "Content-Type": "application/json",
  //     Authorization: `Bearer ${RIALO_API_KEY}`,
  //   },
  //   body: JSON.stringify(req),
  // });
  //
  // if (!res.ok) throw new Error(`Rialo API error: ${res.status}`);
  // return await res.json() as RialoVerifyResponse;

  throw new Error(
    "Rialo is configured but the network call is not yet implemented."
  );
}

// -------------------------------------------------------------------------
// Reactive Job Subscription Stub
// -------------------------------------------------------------------------

/**
 * Subscribe to a Rialo reactive job for async proof updates.
 *
 * TODO: Replace with real WebSocket / SSE / polling integration
 *       once Rialo reactive docs are available.
 */
export async function subscribeToJob(
  _jobId: string,
  _onUpdate: (status: string) => void
): Promise<void> {
  // TODO: Implement real reactive subscription.
  // Example (pseudocode):
  //
  // const ws = new WebSocket(`${RIALO_BASE_URL}/jobs/${jobId}/stream`);
  // ws.onmessage = (msg) => onUpdate(JSON.parse(msg.data).status);
  // ws.onerror = (err) => console.error("Rialo WS error", err);
}
