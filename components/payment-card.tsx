"use client";

import { useState } from "react";
import {
  useAccount,
  useReadContract,
  useWriteContract,
  useWaitForTransactionReceipt,
} from "wagmi";
import { Card, Button, Badge } from "./ui";
import { ERC20_ABI, tokenToRaw, rawToToken } from "@/lib/erc20";
import { TOKEN_REGISTRY } from "@/lib/arc-network";
import { validateConfig } from "@/lib/config";
import { txExplorerUrl, getRecommendedGas } from "@/lib/arc";
import type {
  Employee,
  ProofVerificationResult,
  PaymentResult,
} from "@/lib/types";

interface Props {
  employee: Employee | null;
  proof: ProofVerificationResult | null;
  onPaymentComplete: (result: PaymentResult) => void;
}

export function PaymentCard({ employee, proof, onPaymentComplete }: Props) {
  const { address, isConnected } = useAccount();
  const [paymentState, setPaymentState] = useState<
    "idle" | "pending" | "confirmed" | "failed"
  >("idle");
  const [txHash, setTxHash] = useState<`0x${string}` | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Resolve asset — default to USDC for backward compat
  const asset = employee?.paymentAsset || "USDC";
  const tokenCfg = TOKEN_REGISTRY[asset];

  // Check employer balance for the chosen asset
  const { data: balance } = useReadContract({
    address: tokenCfg.address,
    abi: ERC20_ABI,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    query: { enabled: !!address },
  });

  const { writeContractAsync } = useWriteContract();

  useWaitForTransactionReceipt({
    hash: txHash ?? undefined,
    query: { enabled: !!txHash },
  });

  const configIssues = validateConfig();

  // "none" verification = always eligible; "github" = needs proof
  const verMode = employee?.verificationMode ?? "github";
  const eligible = verMode === "none" ? true : (proof?.eligible ?? false);

  const hasSufficientBalance =
    balance !== undefined && employee
      ? (balance as bigint) >= tokenToRaw(employee.salaryUsdc, tokenCfg.decimals)
      : false;

  const canPay =
    isConnected &&
    employee &&
    eligible &&
    hasSufficientBalance &&
    configIssues.length === 0 &&
    paymentState !== "pending";

  async function handlePay() {
    if (!employee || !address) return;

    setPaymentState("pending");
    setErrorMsg(null);
    setTxHash(null);

    try {
      const gas = getRecommendedGas();
      const amount = tokenToRaw(employee.salaryUsdc, tokenCfg.decimals);

      const hash = await writeContractAsync({
        address: tokenCfg.address,
        abi: ERC20_ABI,
        functionName: "transfer",
        args: [employee.walletAddress, amount],
        maxFeePerGas: gas.maxFeePerGas,
        maxPriorityFeePerGas: gas.maxPriorityFeePerGas,
      });

      setTxHash(hash);
      setPaymentState("confirmed");

      const result: PaymentResult = {
        status: "confirmed",
        txHash: hash,
        from: address,
        to: employee.walletAddress,
        amountUsdc: employee.salaryUsdc,
        timestamp: Date.now(),
      };
      onPaymentComplete(result);
    } catch (e) {
      const msg =
        e instanceof Error ? e.message : "Transaction failed unexpectedly.";
      setErrorMsg(msg);
      setPaymentState("failed");

      onPaymentComplete({
        status: "failed",
        txHash: null,
        from: address!,
        to: employee.walletAddress,
        amountUsdc: employee.salaryUsdc,
        timestamp: Date.now(),
        error: msg,
      });
    }
  }

  return (
    <Card
      title="Execute Payment"
      subtitle={`Send ${asset} on Arc from your connected wallet`}
      icon={
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M1 8h14M8 1v14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      }
    >
      <div className="space-y-3">
        {/* Config errors */}
        {configIssues.length > 0 && (
          <div className="rounded-lg bg-status-error/10 border border-status-error/20 p-3 space-y-1">
            <p className="text-xs font-semibold text-status-error">
              Configuration Error — Payment Blocked
            </p>
            {configIssues.map((issue, i) => (
              <p key={i} className="text-[11px] text-status-error/80">
                {issue}
              </p>
            ))}
          </div>
        )}

        {/* Pre-flight checks */}
        {employee && (
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-text-tertiary">Recipient</span>
              <span className="font-mono text-text-secondary">
                {employee.walletAddress.slice(0, 6)}...{employee.walletAddress.slice(-4)}
              </span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-text-tertiary">Amount</span>
              <span className="font-mono text-text-primary font-semibold">
                {employee.salaryUsdc.toLocaleString()} {asset}
              </span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-text-tertiary">Wallet Connected</span>
              <Badge variant={isConnected ? "success" : "error"}>
                {isConnected ? "Yes" : "No"}
              </Badge>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-text-tertiary">Verification</span>
              <Badge variant={eligible ? "success" : "error"}>
                {verMode === "none"
                  ? "Skipped (none)"
                  : eligible
                  ? "Eligible"
                  : "Not Eligible"}
              </Badge>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-text-tertiary">Sufficient Balance</span>
              <Badge variant={hasSufficientBalance ? "success" : "error"}>
                {hasSufficientBalance ? "Yes" : "Insufficient"}
              </Badge>
            </div>
            {balance !== undefined && (
              <div className="flex justify-between text-xs">
                <span className="text-text-tertiary">Your {asset} Balance</span>
                <span className="font-mono text-text-secondary">
                  {Number(rawToToken(balance as bigint, tokenCfg.decimals)).toLocaleString()} {asset}
                </span>
              </div>
            )}
            <div className="flex justify-between text-xs">
              <span className="text-text-tertiary">Gas</span>
              <span className="text-text-secondary text-[11px]">
                Recommended 2.5 gwei maxFee
              </span>
            </div>
          </div>
        )}

        {!employee && (
          <p className="text-sm text-text-tertiary">
            Select an employee and verify their work to enable payment.
          </p>
        )}

        {/* Pay button */}
        <Button
          variant="primary"
          size="lg"
          className="w-full"
          disabled={!canPay}
          loading={paymentState === "pending"}
          onClick={handlePay}
        >
          {paymentState === "pending"
            ? "Sending Transaction..."
            : paymentState === "confirmed"
            ? "Payment Sent"
            : `Pay ${employee?.salaryUsdc.toLocaleString() ?? "..."} ${asset}`}
        </Button>

        {/* Transaction result */}
        {paymentState === "confirmed" && txHash && (
          <div className="rounded-lg bg-status-success/10 border border-status-success/20 p-3 space-y-2">
            <p className="text-xs font-semibold text-status-success">
              Transaction Submitted
            </p>
            <div className="flex justify-between text-xs">
              <span className="text-text-tertiary">Tx Hash</span>
              <a
                href={txExplorerUrl(txHash)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-accent-cyan hover:underline"
              >
                {txHash.slice(0, 10)}...{txHash.slice(-6)}
              </a>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-text-tertiary">From</span>
              <span className="font-mono text-text-secondary">
                {address?.slice(0, 6)}...{address?.slice(-4)}
              </span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-text-tertiary">To</span>
              <span className="font-mono text-text-secondary">
                {employee?.walletAddress.slice(0, 6)}...{employee?.walletAddress.slice(-4)}
              </span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-text-tertiary">Amount</span>
              <span className="font-mono text-text-primary">
                {employee?.salaryUsdc.toLocaleString()} {asset}
              </span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-text-tertiary">Timestamp</span>
              <span className="text-text-secondary">
                {new Date().toLocaleString()}
              </span>
            </div>
          </div>
        )}

        {/* Error */}
        {paymentState === "failed" && errorMsg && (
          <div className="rounded-lg bg-status-error/10 border border-status-error/20 p-3">
            <p className="text-xs font-semibold text-status-error">
              Transaction Failed
            </p>
            <p className="text-[11px] text-status-error/80 mt-1 break-all">
              {errorMsg}
            </p>
            <Button
              variant="ghost"
              size="sm"
              className="mt-2"
              onClick={() => {
                setPaymentState("idle");
                setErrorMsg(null);
              }}
            >
              Try Again
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}
