// ---------------------------------------------------------------------------
// ProofPay – Shared Types
// ---------------------------------------------------------------------------

/** Verification method for an employee */
export type VerificationMode = "github" | "none";

/** Persisted employee record */
export interface Employee {
  id: string;
  name: string;
  walletAddress: `0x${string}`;
  githubUsername: string;
  /** Monthly salary in chosen asset (human-readable, e.g. 3000) */
  salaryUsdc: number;
  /** Minimum activity score required to unlock payment */
  minActivity: number;
  createdAt: number;
  /** Verification method — defaults to "github" if missing (backward compat) */
  verificationMode?: VerificationMode;
  /** Payment asset — defaults to "USDC" if missing (backward compat) */
  paymentAsset?: "USDC" | "EURC";
}

/** Result from the GitHub activity check */
export interface GitHubActivityResult {
  username: string;
  totalEvents: number;
  pushEvents: number;
  prEvents: number;
  /** ISO timestamp of most recent event */
  lastEventAt: string | null;
  /** Simple composite score */
  activityScore: number;
  /** Human-readable summary */
  summary: string;
  fetchedAt: number;
}

/** Proof verification result from the proof engine */
export interface ProofVerificationResult {
  eligible: boolean;
  /** Human-readable reason */
  reason: string;
  /** Whether Rialo attestation was used */
  rialoAttested: boolean;
  /** Source metadata */
  sources: {
    github: boolean;
    localThreshold: boolean;
    rialo: boolean;
  };
  timestamp: number;
}

/** Rialo attestation metadata (placeholder shape) */
export interface RialoAttestationMeta {
  jobId?: string;
  oracleHash?: string;
  attestedAt?: number;
}

/** Payment execution result */
export interface PaymentResult {
  status: "pending" | "confirmed" | "failed";
  txHash: `0x${string}` | null;
  from: `0x${string}`;
  to: `0x${string}`;
  amountUsdc: number;
  timestamp: number;
  error?: string;
}

/** Payment history entry */
export interface PaymentRecord extends PaymentResult {
  employeeId: string;
  employeeName: string;
}
