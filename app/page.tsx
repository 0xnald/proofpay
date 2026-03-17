"use client";

import Link from "next/link";
import { ConnectWallet } from "@/components/connect-wallet";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-bg-primary relative overflow-hidden">
      {/* ── Grid background ── */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(200,255,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(200,255,0,0.03) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* ── Glow orbs ── */}
      <div className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-accent-lime/5 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-accent-cyan/5 blur-[100px]" />

      {/* ================================================================ */}
      {/* Navbar                                                           */}
      {/* ================================================================ */}
      <header className="relative z-20 border-b border-border/50">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-8 h-16">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-accent-lime flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M9 1l7 4v4c0 4-3 7-7 8-4-1-7-4-7-8V5l7-4z" fill="#0A0A0F" />
                <path d="M6 9l2 2 4-4.5" stroke="#0A0A0F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="text-lg font-bold tracking-tight font-display">
              PROOF<span className="text-accent-lime">PAY</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm text-text-secondary">
            <Link href="/docs" className="hover:text-text-primary transition-colors">
              Docs
            </Link>
            <Link href="/dashboard" className="hover:text-text-primary transition-colors">
              Dashboard
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-[10px] font-mono text-text-tertiary bg-bg-tertiary border border-border px-2.5 py-1 rounded-md">
              Arc Testnet
            </span>
            <ConnectWallet />
          </div>
        </div>

        {/* Announcement bar */}
        <div className="border-t border-border/50 bg-bg-secondary/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-2 text-center text-xs">
            <span className="font-semibold text-accent-lime">PROOFPAY — LIVE ON ARC TESTNET</span>
            <span className="text-text-tertiary"> — get USDC/EURC at </span>
            <a
              href="https://faucet.circle.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-cyan hover:underline font-medium"
            >
              faucet.circle.com
            </a>
          </div>
        </div>
      </header>

      {/* ================================================================ */}
      {/* Hero                                                             */}
      {/* ================================================================ */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-5 sm:px-8">
        <section className="text-center max-w-3xl mx-auto py-24 sm:py-32 animate-fade-in">
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-black font-display tracking-tight leading-[0.95]">
            <span className="text-text-primary">PROOF</span>
            <span className="text-accent-lime">PAY</span>
          </h1>

          <p className="mt-6 text-text-secondary text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Onchain payroll with GitHub-verified proof of work.
            Pay your team in USDC on Arc Network with real
            activity verification.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/dashboard"
              className="group inline-flex items-center gap-3 bg-accent-lime text-bg-primary font-bold text-sm px-8 py-3.5 rounded-lg hover:bg-accent-lime/90 active:scale-[0.98] transition-all"
            >
              LAUNCH APP
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="transition-transform group-hover:translate-x-0.5"
              >
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>

            <Link
              href="/docs"
              className="group inline-flex items-center gap-3 border border-border text-text-primary font-bold text-sm px-8 py-3.5 rounded-lg hover:border-text-tertiary hover:bg-bg-tertiary/50 active:scale-[0.98] transition-all"
            >
              LEARN MORE
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="transition-transform group-hover:translate-x-0.5"
              >
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </section>

        {/* ── Feature pills ── */}
        <section className="w-full max-w-4xl mx-auto pb-20 animate-slide-up">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                title: "Wallet-First Auth",
                desc: "No passwords. Your connected EVM wallet is your identity and funding source.",
                icon: (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <rect x="2" y="5" width="16" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M5 5V4a2.5 2.5 0 012.5-2.5h5A2.5 2.5 0 0115 4v1" stroke="currentColor" strokeWidth="1.5" />
                    <circle cx="13" cy="11" r="1.5" fill="currentColor" />
                  </svg>
                ),
              },
              {
                title: "GitHub Verification",
                desc: "Real GitHub API checks — push events, PRs, activity scores. No fake data.",
                icon: (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 1.5C5.3 1.5 1.5 5.3 1.5 10c0 3.8 2.5 7 5.9 8.1.43.08.6-.19.6-.42v-1.5c-2.4.52-2.9-1.16-2.9-1.16-.4-1-.96-1.27-.96-1.27-.78-.53.06-.52.06-.52.87.06 1.33.9 1.33.9.77 1.32 2.02.94 2.51.72.08-.56.3-.94.55-1.16-1.92-.22-3.94-.96-3.94-4.28 0-.95.34-1.72.9-2.33-.1-.22-.39-1.1.08-2.3 0 0 .73-.23 2.38.89a8.3 8.3 0 014.34 0c1.65-1.12 2.38-.89 2.38-.89.47 1.2.17 2.08.08 2.3.56.61.9 1.38.9 2.33 0 3.33-2.02 4.06-3.95 4.27.31.27.59.8.59 1.61v2.39c0 .23.16.5.6.42A8.5 8.5 0 0018.5 10c0-4.7-3.8-8.5-8.5-8.5z" fill="currentColor" />
                  </svg>
                ),
              },
              {
                title: "USDC on Arc",
                desc: "Real ERC-20 transfers. 6-decimal precision. Client-side signing via your wallet.",
                icon: (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M7 10h6M10 7v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                ),
              },
            ].map((f) => (
              <div
                key={f.title}
                className="bg-bg-secondary/80 backdrop-blur-sm border border-border rounded-xl p-5 hover:border-accent-lime/20 transition-colors"
              >
                <div className="w-9 h-9 rounded-lg bg-accent-lime/10 flex items-center justify-center text-accent-lime mb-3">
                  {f.icon}
                </div>
                <h3 className="text-sm font-semibold text-text-primary mb-1">
                  {f.title}
                </h3>
                <p className="text-xs text-text-tertiary leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* ================================================================ */}
      {/* Footer                                                           */}
      {/* ================================================================ */}
      <footer className="relative z-10 border-t border-border py-6">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-text-tertiary">
          <span>ProofPay v1.0 · Arc Testnet · Not financial advice.</span>
          <span>Built with Next.js 14, wagmi, viem, RainbowKit</span>
        </div>
      </footer>
    </div>
  );
}
