// ---------------------------------------------------------------------------
// ProofPay – Arc Testnet Network Configuration
// ---------------------------------------------------------------------------
// Single source of truth for all Arc network details.
// Every other file that needs chain id, rpc, explorer, currency, or the
// USDC token address should import from here.
// ---------------------------------------------------------------------------

/** Arc Testnet chain identifier */
export const ARC_CHAIN_ID = 5042002;

/** Arc Testnet JSON-RPC endpoint */
export const ARC_RPC_URL = "https://rpc.testnet.arc.network";

/** Arc Testnet block explorer */
export const ARC_EXPLORER_URL = "https://testnet.arcscan.app";

/** Native currency symbol on Arc */
export const ARC_CURRENCY_SYMBOL = "USDC";

/** USDC ERC-20 contract address on Arc Testnet */
export const ARC_USDC_TOKEN_ADDRESS =
  "0x3600000000000000000000000000000000000000" as `0x${string}`;

/** USDC uses 6 decimals on Arc (standard USDC precision) */
export const ARC_USDC_DECIMALS = 6;

/** EURC ERC-20 contract address on Arc Testnet */
export const ARC_EURC_TOKEN_ADDRESS =
  "0x89B50855Aa3bE2F677cD6303Cec089B5F319D72a" as `0x${string}`;

/** EURC uses 6 decimals */
export const ARC_EURC_DECIMALS = 6;

/** Supported payment assets */
export type PaymentAsset = "USDC" | "EURC";

export interface TokenConfig {
  symbol: PaymentAsset;
  name: string;
  address: `0x${string}`;
  decimals: number;
}

export const TOKEN_REGISTRY: Record<PaymentAsset, TokenConfig> = {
  USDC: {
    symbol: "USDC",
    name: "USD Coin",
    address: ARC_USDC_TOKEN_ADDRESS,
    decimals: 6,
  },
  EURC: {
    symbol: "EURC",
    name: "Euro Coin",
    address: ARC_EURC_TOKEN_ADDRESS,
    decimals: 6,
  },
};

/**
 * Recommended gas parameters for Arc Testnet transactions (in wei).
 * Adjust if the network base fee changes.
 */
export const ARC_GAS_CONFIG = {
  maxFeePerGas: 2_500_000_000n, // 2.5 gwei
  maxPriorityFeePerGas: 1_500_000_000n, // 1.5 gwei
} as const;
