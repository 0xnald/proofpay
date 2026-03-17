"use client";

import Link from "next/link";

export default function DocsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-bg-primary">
      {/* ── Navbar ── */}
      <header className="sticky top-0 z-50 bg-bg-primary/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-8 h-16">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-accent-lime flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M9 1l7 4v4c0 4-3 7-7 8-4-1-7-4-7-8V5l7-4z" fill="#0A0A0F" />
                <path d="M6 9l2 2 4-4.5" stroke="#0A0A0F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="text-lg font-bold tracking-tight font-display">
              PROOF<span className="text-accent-lime">PAY</span>
            </span>
          </Link>

          <nav className="flex items-center gap-6 text-sm">
            <span className="text-accent-lime font-medium">Docs</span>
            <Link href="/dashboard" className="text-text-secondary hover:text-text-primary transition-colors">
              Dashboard
            </Link>
          </nav>
        </div>
      </header>

      {/* ── Content ── */}
      <main className="flex-1 max-w-3xl mx-auto w-full px-5 sm:px-8 py-12">
        <div className="space-y-12">

          {/* Title */}
          <div>
            <h1 className="text-3xl sm:text-4xl font-black font-display tracking-tight">
              Documentation
            </h1>
            <p className="mt-3 text-text-secondary leading-relaxed">
              Everything you need to know about ProofPay — onchain payroll with
              GitHub-verified proof of work on Arc Network.
            </p>
          </div>

          {/* Table of Contents */}
          <nav className="card">
            <h2 className="text-sm font-semibold text-text-primary mb-3">Contents</h2>
            <ol className="space-y-1.5 text-sm">
              {[
                ["overview", "Overview"],
                ["how-it-works", "How It Works"],
                ["getting-started", "Getting Started"],
                ["wallet-setup", "Wallet Setup"],
                ["arc-network", "Arc Network Configuration"],
                ["adding-employees", "Adding Employees"],
                ["github-verification", "GitHub Verification"],
                ["proof-engine", "Proof Engine"],
                ["executing-payments", "Executing Payments"],
                ["rialo-integration", "Rialo Integration"],
                ["architecture", "System Architecture"],
                ["env-variables", "Environment Variables"],
                ["troubleshooting", "Troubleshooting"],
              ].map(([id, label]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="text-text-tertiary hover:text-accent-lime transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* Sections */}
          <Section id="overview" title="Overview">
            <p>
              ProofPay is an onchain payroll application built on Arc Network.
              It enables employers to pay employees in USDC after verifying
              their work through real GitHub activity data. There is no
              sandbox mode — every transaction hits the real Arc Testnet blockchain.
            </p>
            <p>
              The employer connects an EVM-compatible wallet (MetaMask, Rainbow,
              Coinbase Wallet, etc.) which serves as both their identity and the
              funding source for all payments. No email/password login exists.
            </p>
          </Section>

          <Section id="how-it-works" title="How It Works">
            <p>The core flow follows six steps:</p>
            <ol className="list-decimal list-inside space-y-2 text-text-secondary">
              <li><span className="text-text-primary font-medium">Connect Wallet</span> — Employer connects an EVM wallet via RainbowKit. This wallet funds all payments.</li>
              <li><span className="text-text-primary font-medium">Add Employee</span> — Register employees with their name, wallet address, GitHub username, salary amount, and minimum activity threshold.</li>
              <li><span className="text-text-primary font-medium">Verify Activity</span> — ProofPay fetches real public activity from the GitHub API and computes a monthly activity score.</li>
              <li><span className="text-text-primary font-medium">Run Proof Verification</span> — The proof engine checks whether the employee meets the activity threshold. When Rialo is configured, attestation is included.</li>
              <li><span className="text-text-primary font-medium">Execute Payment</span> — If verified, the employer submits a real USDC ERC-20 transfer on Arc from their connected wallet.</li>
              <li><span className="text-text-primary font-medium">View Result</span> — Transaction hash, sender, recipient, amount, and timestamp are displayed with a link to ArcScan.</li>
            </ol>
          </Section>

          <Section id="getting-started" title="Getting Started">
            <p>To run ProofPay locally:</p>
            <CodeBlock>{`git clone <your-repo-url>
cd proofpay
npm install
cp .env.example .env.local
# Edit .env.local with your WalletConnect Project ID and GitHub token
npm run dev`}</CodeBlock>
            <p>
              Open <Mono>http://localhost:3000</Mono>. The landing page will show
              the hero with <strong>Launch App</strong> and <strong>Learn More</strong> buttons.
            </p>
          </Section>

          <Section id="wallet-setup" title="Wallet Setup">
            <p>
              ProofPay uses RainbowKit for wallet connections. You need a{" "}
              <strong>WalletConnect Project ID</strong>:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-text-secondary">
              <li>Go to <a href="https://cloud.walletconnect.com" target="_blank" rel="noopener noreferrer" className="text-accent-cyan hover:underline">cloud.walletconnect.com</a></li>
              <li>Create a new project</li>
              <li>Copy the Project ID</li>
              <li>Set <Mono>NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID</Mono> in your <Mono>.env.local</Mono></li>
            </ol>
            <p>
              RainbowKit will automatically prompt users to add Arc Testnet to their wallet.
              If it doesn&apos;t, add the network manually using the details in the Arc Network section below.
            </p>
          </Section>

          <Section id="arc-network" title="Arc Network Configuration">
            <p>ProofPay targets Arc Testnet with the following configuration:</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <tbody className="divide-y divide-border">
                  {[
                    ["Network Name", "Arc Testnet"],
                    ["Chain ID", "5042002"],
                    ["RPC URL", "https://rpc.testnet.arc.network"],
                    ["Block Explorer", "https://testnet.arcscan.app"],
                    ["Currency Symbol", "USDC"],
                    ["USDC Contract", "0x3600000000000000000000000000000000000000"],
                    ["USDC Decimals", "6"],
                  ].map(([k, v]) => (
                    <tr key={k}>
                      <td className="py-2 pr-4 text-text-tertiary font-medium">{k}</td>
                      <td className="py-2 font-mono text-xs text-text-primary break-all">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              All network constants are defined in <Mono>lib/arc-network.ts</Mono> — the single source of truth.
              Gas fees on Arc are paid in USDC. The recommended <Mono>maxFeePerGas</Mono> is 2.5 gwei.
            </p>
            <p>
              To obtain testnet USDC, visit{" "}
              <a href="https://faucet.circle.com" target="_blank" rel="noopener noreferrer" className="text-accent-cyan hover:underline">
                faucet.circle.com
              </a>.
            </p>
          </Section>

          <Section id="adding-employees" title="Adding Employees">
            <p>From the dashboard, click <strong>Add Employee</strong> and fill in:</p>
            <ul className="list-disc list-inside space-y-1.5 text-text-secondary">
              <li><span className="text-text-primary">Full Name</span> — display name for the employee</li>
              <li><span className="text-text-primary">Wallet Address</span> — a valid EVM address (0x…) where USDC will be sent</li>
              <li><span className="text-text-primary">GitHub Username</span> — their public GitHub username (without @)</li>
              <li><span className="text-text-primary">Monthly Salary</span> — amount in USDC (e.g. 3000)</li>
              <li><span className="text-text-primary">Min Activity Score</span> — minimum score required to unlock payment (default: 5)</li>
            </ul>
            <p>
              Employees are stored in localStorage for temporary persistence.
              Selecting an employee automatically fetches their GitHub activity.
            </p>
          </Section>

          <Section id="github-verification" title="GitHub Verification">
            <p>
              ProofPay uses the real GitHub REST API to fetch public events for each
              employee&apos;s GitHub username. The server-side API route (<Mono>/api/github</Mono>)
              proxies requests to protect your GitHub Personal Access Token.
            </p>
            <p>The activity score is computed from the current calendar month&apos;s events:</p>
            <ul className="list-disc list-inside space-y-1.5 text-text-secondary">
              <li>Each <span className="text-text-primary">PushEvent</span> = 1 point</li>
              <li>Each <span className="text-text-primary">PullRequestEvent</span> = 3 points</li>
              <li><span className="text-text-primary">Activity Score</span> = (push events × 1) + (PR events × 3)</li>
            </ul>
            <p>
              If the score meets or exceeds the employee&apos;s minimum threshold,
              they are eligible for payment. Activity is fetched automatically
              when you select an employee, and can be manually refreshed.
            </p>
            <p>
              Without a <Mono>GITHUB_TOKEN</Mono>, unauthenticated requests are limited to
              60/hour. With a token, this increases to 5,000/hour.
            </p>
          </Section>

          <Section id="proof-engine" title="Proof Engine">
            <p>
              The proof engine (<Mono>lib/proof-engine.ts</Mono>) orchestrates verification
              from multiple sources:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-text-secondary">
              <li><span className="text-text-primary">GitHub Activity Check</span> — compares the employee&apos;s activity score against their threshold</li>
              <li><span className="text-text-primary">Local Threshold Logic</span> — deterministic pass/fail based on the score</li>
              <li><span className="text-text-primary">Rialo Attestation</span> — when configured, the engine submits data to Rialo for external verification</li>
            </ol>
            <p>
              The engine returns a <Mono>ProofVerificationResult</Mono> containing eligibility status,
              reason, attestation details, and source flags. This result gates the payment button.
            </p>
          </Section>

          <Section id="executing-payments" title="Executing Payments">
            <p>
              Payments use the standard ERC-20 <Mono>transfer(address, uint256)</Mono> function.
              All transactions are signed client-side by the employer&apos;s connected wallet — there is
              no server-side signing or custodial wallet.
            </p>
            <p>Before payment, the app validates:</p>
            <ul className="list-disc list-inside space-y-1.5 text-text-secondary">
              <li>Employer wallet is connected</li>
              <li>Employee wallet address is valid</li>
              <li>Employee has passed proof verification</li>
              <li>Employer has sufficient USDC balance</li>
              <li>App configuration is complete (WalletConnect ID, Arc RPC, USDC contract)</li>
            </ul>
            <p>
              If any check fails, the Pay button is disabled with a clear explanation.
              If Arc configuration is missing, payment is hard-blocked with an error banner.
            </p>
            <p>
              USDC amounts use <strong>6 decimals</strong>. A salary of 3,000 USDC becomes
              <Mono>3000000000</Mono> in raw on-chain units. This is handled automatically by the
              <Mono>usdcToRaw()</Mono> helper.
            </p>
            <p>
              After submission, the app displays the real transaction hash with a link to ArcScan,
              sender address, recipient address, amount, and timestamp.
            </p>
          </Section>

          <Section id="rialo-integration" title="Rialo Integration">
            <p>
              The Rialo integration is implemented as an adapter boundary — not a fake SDK.
              Two files define the boundary:
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-text-secondary">
              <li><Mono>lib/rialo-client.ts</Mono> — network adapter with configuration, <Mono>submitVerification()</Mono>, and <Mono>subscribeToJob()</Mono></li>
              <li><Mono>lib/proof-engine.ts</Mono> — orchestrator that calls GitHub check, local threshold, then Rialo (when configured)</li>
            </ul>
            <p>
              <strong>Current state:</strong> Rialo credentials are not configured. The UI displays:
              <em> &quot;Rialo integration boundary is prepared; real endpoint details still required.&quot;</em>
            </p>
            <p>
              <strong>To activate Rialo:</strong> Open <Mono>lib/rialo-client.ts</Mono> and replace the two
              <Mono>null</Mono> constants at the top with your Rialo endpoint URL and API key.
              Then implement the body of <Mono>submitVerification()</Mono> following the TODO comments.
            </p>
            <p>
              Until Rialo is configured, the proof engine uses local threshold logic with real
              GitHub data. Verification results are never mislabeled as Rialo-attested.
            </p>
          </Section>

          <Section id="architecture" title="System Architecture">
            <p>ProofPay has six integration layers, visible in the collapsible System Architecture panel on the dashboard:</p>
            <div className="space-y-2">
              {[
                { name: "Wallet Connection", detail: "RainbowKit + wagmi + viem", live: true },
                { name: "Arc Testnet", detail: "Chain 5042002, real RPC and explorer", live: true },
                { name: "USDC ERC-20", detail: "Standard transfer interface, 6 decimals", live: true },
                { name: "GitHub API", detail: "Public events with server-side token proxy", live: true },
                { name: "Proof Engine", detail: "Local threshold + Rialo adapter boundary", live: true },
                { name: "Rialo Attestation", detail: "Awaiting real endpoint/credentials", live: false },
              ].map((layer) => (
                <div key={layer.name} className="flex items-center gap-3 rounded-lg bg-bg-tertiary border border-border px-3 py-2">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${layer.live ? "bg-status-success" : "bg-status-warning"}`} />
                  <span className="text-xs font-medium text-text-primary">{layer.name}</span>
                  <span className="text-[11px] text-text-tertiary ml-auto">{layer.detail}</span>
                </div>
              ))}
            </div>
          </Section>

          <Section id="env-variables" title="Environment Variables">
            <p>Create a <Mono>.env.local</Mono> from the provided <Mono>.env.example</Mono>:</p>
            <CodeBlock>{`# Required
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id

# Recommended (increases GitHub API rate limit)
GITHUB_TOKEN=ghp_your_token_here

# Pre-configured — override if needed
NEXT_PUBLIC_ARC_CHAIN_ID=5042002
NEXT_PUBLIC_ARC_RPC_URL=https://rpc.testnet.arc.network
NEXT_PUBLIC_ARC_EXPLORER_URL=https://testnet.arcscan.app
NEXT_PUBLIC_ARC_USDC_TOKEN_ADDRESS=0x3600000000000000000000000000000000000000`}</CodeBlock>
          </Section>

          <Section id="troubleshooting" title="Troubleshooting">
            <dl className="space-y-4">
              <div>
                <dt className="text-sm font-semibold text-text-primary">Add Employee button doesn&apos;t respond</dt>
                <dd className="text-sm text-text-secondary mt-1">
                  Ensure all required fields are filled. The wallet address must be a valid EVM address starting with 0x.
                  Salary must be greater than zero. Check the form for red error messages.
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-text-primary">GitHub activity returns zero events</dt>
                <dd className="text-sm text-text-secondary mt-1">
                  The API fetches public events for the current calendar month only. If the employee has no public activity
                  this month, the score will be 0. Private repository contributions are not visible through the public API.
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-text-primary">Payment button is disabled</dt>
                <dd className="text-sm text-text-secondary mt-1">
                  Check all pre-flight items: wallet connected, proof verified as eligible, sufficient USDC balance,
                  and no configuration errors. The payment card shows the status of each check.
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-text-primary">Transaction fails</dt>
                <dd className="text-sm text-text-secondary mt-1">
                  Ensure you have enough USDC on Arc Testnet to cover both the salary amount and gas fees.
                  Gas on Arc is paid in USDC. Check that your wallet is connected to chain ID 5042002.
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-text-primary">Wallet won&apos;t connect</dt>
                <dd className="text-sm text-text-secondary mt-1">
                  Verify <Mono>NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID</Mono> is set in <Mono>.env.local</Mono>.
                  Restart the dev server after changing environment variables.
                </dd>
              </div>
            </dl>
          </Section>

          {/* Back to app */}
          <div className="pt-8 border-t border-border flex gap-4">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 bg-accent-lime text-bg-primary font-bold text-sm px-6 py-2.5 rounded-lg hover:bg-accent-lime/90 transition-all"
            >
              Launch App
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 border border-border text-text-secondary font-medium text-sm px-6 py-2.5 rounded-lg hover:text-text-primary hover:border-text-tertiary transition-all"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-6 mt-8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-text-tertiary">
          <span>ProofPay v1.0 · Arc Testnet</span>
          <span>Built with Next.js 14, wagmi, viem, RainbowKit</span>
        </div>
      </footer>
    </div>
  );
}

// ── Reusable doc components ──

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 space-y-3">
      <h2 className="text-xl font-bold font-display text-text-primary">{title}</h2>
      <div className="space-y-3 text-sm text-text-secondary leading-relaxed">
        {children}
      </div>
    </section>
  );
}

function Mono({ children }: { children: React.ReactNode }) {
  return (
    <code className="text-xs font-mono bg-bg-tertiary text-accent-cyan px-1.5 py-0.5 rounded">
      {children}
    </code>
  );
}

function CodeBlock({ children }: { children: string }) {
  return (
    <pre className="bg-bg-tertiary border border-border rounded-lg p-4 overflow-x-auto">
      <code className="text-xs font-mono text-text-primary whitespace-pre">
        {children}
      </code>
    </pre>
  );
}
