"use client";

import { useAccount, useReadContract } from "wagmi";
import { Card, Badge } from "./ui";
import { ERC20_ABI, rawToUsdc, rawToToken } from "@/lib/erc20";
import { ARC_USDC_ADDRESS } from "@/lib/config";
import { TOKEN_REGISTRY } from "@/lib/arc-network";
import { addressExplorerUrl } from "@/lib/arc";

export function FundingWalletCard() {
  const { address, isConnected, chain } = useAccount();

  const { data: balance, isLoading } = useReadContract({
    address: ARC_USDC_ADDRESS,
    abi: ERC20_ABI,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    query: { enabled: !!address },
  });

  const { data: eurcBalance, isLoading: eurcLoading } = useReadContract({
    address: TOKEN_REGISTRY.EURC.address,
    abi: ERC20_ABI,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    query: { enabled: !!address },
  });

  if (!isConnected || !address) {
    return (
      <Card
        title="Funding Wallet"
        subtitle="Connect your wallet to view balance"
        icon={
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect
              x="1"
              y="4"
              width="14"
              height="10"
              rx="2"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M4 4V3a2 2 0 012-2h4a2 2 0 012 2v1"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <circle cx="11" cy="9" r="1.5" fill="currentColor" />
          </svg>
        }
      >
        <p className="text-sm text-text-tertiary">No wallet connected.</p>
      </Card>
    );
  }

  const displayBalance =
    balance !== undefined ? rawToUsdc(balance as bigint) : "—";

  return (
    <Card
      title="Funding Wallet"
      subtitle="Employer wallet used for USDC payments"
      icon={
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <rect
            x="1"
            y="4"
            width="14"
            height="10"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M4 4V3a2 2 0 012-2h4a2 2 0 012 2v1"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="11" cy="9" r="1.5" fill="currentColor" />
        </svg>
      }
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs text-text-tertiary">Address</span>
          <a
            href={addressExplorerUrl(address)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-accent-cyan hover:underline"
          >
            {address.slice(0, 6)}…{address.slice(-4)}
          </a>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-text-tertiary">USDC Balance</span>
          <span className="font-mono text-sm font-semibold text-text-primary">
            {isLoading ? (
              <span className="animate-pulse">Loading...</span>
            ) : (
              `${Number(displayBalance).toLocaleString()} USDC`
            )}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-text-tertiary">EURC Balance</span>
          <span className="font-mono text-sm font-semibold text-text-primary">
            {eurcLoading ? (
              <span className="animate-pulse">Loading...</span>
            ) : eurcBalance !== undefined ? (
              `${Number(rawToToken(eurcBalance as bigint, TOKEN_REGISTRY.EURC.decimals)).toLocaleString()} EURC`
            ) : (
              "-- EURC"
            )}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-text-tertiary">Network</span>
          <Badge variant={chain?.id === 5042002 ? "lime" : "warning"}>
            {chain?.name ?? "Unknown"}
          </Badge>
        </div>
      </div>
    </Card>
  );
}
