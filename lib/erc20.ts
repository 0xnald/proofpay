// ---------------------------------------------------------------------------
// ProofPay – ERC-20 Utilities
// ---------------------------------------------------------------------------

import { parseUnits, formatUnits } from "viem";
import { ARC_USDC_DECIMALS } from "./arc-network";

/**
 * Minimal ERC-20 ABI covering the methods ProofPay needs:
 *  - balanceOf(address)  → uint256
 *  - transfer(address, uint256) → bool
 *  - decimals() → uint8
 *  - symbol() → string
 */
export const ERC20_ABI = [
  {
    name: "balanceOf",
    type: "function",
    stateMutability: "view",
    inputs: [{ name: "account", type: "address" }],
    outputs: [{ name: "", type: "uint256" }],
  },
  {
    name: "transfer",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "to", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    outputs: [{ name: "", type: "bool" }],
  },
  {
    name: "decimals",
    type: "function",
    stateMutability: "view",
    inputs: [],
    outputs: [{ name: "", type: "uint8" }],
  },
  {
    name: "symbol",
    type: "function",
    stateMutability: "view",
    inputs: [],
    outputs: [{ name: "", type: "string" }],
  },
] as const;

/** Convert a human-readable USDC string (e.g. "3000") to on-chain bigint */
export function usdcToRaw(amount: number): bigint {
  return parseUnits(amount.toString(), ARC_USDC_DECIMALS);
}

/** Convert an on-chain bigint to a human-readable USDC string */
export function rawToUsdc(raw: bigint): string {
  return formatUnits(raw, ARC_USDC_DECIMALS);
}

/** Generic: convert human-readable amount to on-chain bigint for any asset */
export function tokenToRaw(amount: number, decimals: number = ARC_USDC_DECIMALS): bigint {
  return parseUnits(amount.toString(), decimals);
}

/** Generic: convert on-chain bigint to human-readable string for any asset */
export function rawToToken(raw: bigint, decimals: number = ARC_USDC_DECIMALS): string {
  return formatUnits(raw, decimals);
}
