// ---------------------------------------------------------------------------
// ProofPay – Application Configuration
// ---------------------------------------------------------------------------
// Arc network constants are defined once in lib/arc-network.ts.
// This file re-exports them under the names the rest of the codebase uses,
// and adds app-level config (WalletConnect, validation).
// ---------------------------------------------------------------------------

export {
  ARC_CHAIN_ID,
  ARC_RPC_URL,
  ARC_EXPLORER_URL,
  ARC_USDC_TOKEN_ADDRESS as ARC_USDC_ADDRESS,
  ARC_USDC_DECIMALS as USDC_DECIMALS,
  ARC_GAS_CONFIG,
} from "./arc-network";

import {
  ARC_RPC_URL,
  ARC_USDC_TOKEN_ADDRESS,
} from "./arc-network";

export const WALLETCONNECT_PROJECT_ID =
  process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID ?? "";

/** Convenience aliases for gas fields used by existing imports */
export const RECOMMENDED_MAX_FEE_PER_GAS = 2_500_000_000n;
export const RECOMMENDED_MAX_PRIORITY_FEE = 1_500_000_000n;

/**
 * Validate that critical configuration is present.
 * Returns an array of missing/invalid items.
 */
export function validateConfig(): string[] {
  const issues: string[] = [];

  if (!WALLETCONNECT_PROJECT_ID) {
    issues.push(
      "NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID is not set. Obtain one at https://cloud.walletconnect.com"
    );
  }

  if (!ARC_RPC_URL) {
    issues.push("NEXT_PUBLIC_ARC_RPC_URL is missing.");
  }

  if (!ARC_USDC_TOKEN_ADDRESS || ARC_USDC_TOKEN_ADDRESS === "0x") {
    issues.push("NEXT_PUBLIC_ARC_USDC_TOKEN_ADDRESS is missing or invalid.");
  }

  return issues;
}
