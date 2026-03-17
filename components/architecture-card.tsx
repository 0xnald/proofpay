"use client";

import { useState } from "react";
import { Badge } from "./ui";
import { isRialoConfigured, rialoStatus } from "@/lib/rialo-client";
import {
  ARC_CHAIN_ID,
  ARC_RPC_URL,
  ARC_USDC_ADDRESS,
  ARC_EXPLORER_URL,
} from "@/lib/config";
import { ARC_EURC_TOKEN_ADDRESS } from "@/lib/arc-network";

export function ArchitectureCard() {
  const [expanded, setExpanded] = useState(false);
  const rialoReady = isRialoConfigured();

  const layers = [
    {
      name: "Wallet Connection",
      status: "active" as const,
      detail: "RainbowKit + wagmi + viem",
    },
    {
      name: "Arc Testnet",
      status: "active" as const,
      detail: `Chain ${ARC_CHAIN_ID} · ${ARC_RPC_URL}`,
    },
    {
      name: "USDC ERC-20",
      status: "active" as const,
      detail: `${ARC_USDC_ADDRESS.slice(0, 10)}... 6 decimals`,
    },
    {
      name: "EURC ERC-20",
      status: "active" as const,
      detail: `${ARC_EURC_TOKEN_ADDRESS.slice(0, 10)}... 6 decimals`,
    },
    {
      name: "GitHub API",
      status: "active" as const,
      detail: "Public events + server-side token relay",
    },
    {
      name: "Proof Engine",
      status: "active" as const,
      detail: "Local threshold + Rialo adapter boundary",
    },
    {
      name: "Rialo Attestation",
      status: (rialoReady ? "active" : "pending") as "active" | "pending",
      detail: rialoReady ? "Live endpoint configured" : rialoStatus(),
    },
  ];

  const activeCount = layers.filter((l) => l.status === "active").length;

  return (
    <div className="card p-0 overflow-hidden">
      {/* Collapsed header — always visible, click to toggle */}
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-bg-tertiary/30 transition-colors text-left"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-accent-lime/10 flex items-center justify-center text-accent-lime flex-shrink-0">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="1" y="1" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
              <rect x="9" y="1" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
              <rect x="5" y="9" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
              <path d="M4 7v2.5a1 1 0 001 1h.5M12 7v2.5a1 1 0 01-1 1h-.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-text-primary">
              System Architecture
            </h3>
            <p className="text-xs text-text-tertiary mt-0.5">
              {activeCount}/{layers.length} layers active · Click to {expanded ? "collapse" : "expand"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5">
            {layers.map((l) => (
              <div
                key={l.name}
                className={`w-2 h-2 rounded-full ${
                  l.status === "active" ? "bg-status-success" : "bg-status-warning"
                }`}
                title={l.name}
              />
            ))}
          </div>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className={`text-text-tertiary transition-transform duration-200 ${
              expanded ? "rotate-180" : ""
            }`}
          >
            <path
              d="M4 6l4 4 4-4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </button>

      {/* Expanded content */}
      {expanded && (
        <div className="border-t border-border px-5 pb-5 pt-4 space-y-2.5 animate-fade-in">
          {layers.map((layer) => (
            <div
              key={layer.name}
              className="flex items-center gap-3 rounded-lg bg-bg-primary border border-border px-3 py-2.5"
            >
              <div
                className={`w-2 h-2 rounded-full flex-shrink-0 ${
                  layer.status === "active"
                    ? "bg-status-success animate-pulse-slow"
                    : "bg-status-warning"
                }`}
              />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-text-primary">
                  {layer.name}
                </p>
                <p className="text-[11px] text-text-tertiary truncate">
                  {layer.detail}
                </p>
              </div>
              <Badge variant={layer.status === "active" ? "success" : "warning"}>
                {layer.status === "active" ? "Live" : "Awaiting Config"}
              </Badge>
            </div>
          ))}

          <div className="pt-3 border-t border-border">
            <p className="text-[11px] text-text-tertiary leading-relaxed">
              Explorer:{" "}
              <a
                href={ARC_EXPLORER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-cyan hover:underline"
              >
                {ARC_EXPLORER_URL}
              </a>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
