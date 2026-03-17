// ---------------------------------------------------------------------------
// ProofPay – Arc Network Utilities
// ---------------------------------------------------------------------------

import { defineChain } from "viem";
import {
  ARC_CHAIN_ID,
  ARC_RPC_URL,
  ARC_EXPLORER_URL,
  ARC_CURRENCY_SYMBOL,
  ARC_GAS_CONFIG,
} from "./arc-network";

/**
 * Custom Viem chain definition for Arc Testnet.
 * Network constants sourced from lib/arc-network.ts.
 */
export const arcTestnet = defineChain({
  id: ARC_CHAIN_ID,
  name: "Arc Testnet",
  nativeCurrency: {
    name: ARC_CURRENCY_SYMBOL,
    symbol: ARC_CURRENCY_SYMBOL,
    decimals: 18, // EVM native gas accounting; ERC-20 USDC uses 6 (see arc-network.ts)
  },
  rpcUrls: {
    default: { http: [ARC_RPC_URL] },
  },
  blockExplorers: {
    default: { name: "ArcScan", url: ARC_EXPLORER_URL },
  },
  testnet: true,
});

/** Return recommended gas params for Arc Testnet transactions */
export function getRecommendedGas() {
  return {
    maxFeePerGas: ARC_GAS_CONFIG.maxFeePerGas,
    maxPriorityFeePerGas: ARC_GAS_CONFIG.maxPriorityFeePerGas,
  };
}

/** Build an explorer link for a transaction hash */
export function txExplorerUrl(txHash: string): string {
  return `${ARC_EXPLORER_URL}/tx/${txHash}`;
}

/** Build an explorer link for an address */
export function addressExplorerUrl(address: string): string {
  return `${ARC_EXPLORER_URL}/address/${address}`;
}
